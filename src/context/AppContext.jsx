import { createContext, useContext, useMemo, useState } from 'react';
import { MATCH_SCORE_THRESHOLD } from '../lib/matchingConfig';
import {
  DEMO_USER,
  INITIAL_ITEMS,
  INITIAL_MATCHES,
  INITIAL_NOTIFICATIONS,
} from '../lib/sampleMatchingData';
import {
  submitMatchClaim,
  submitReportAndFetchMatches,
} from '../lib/matchingApi';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [user, setUser] = useState(DEMO_USER);
  const [items, setItems] = useState(INITIAL_ITEMS);
  const [matches, setMatches] = useState(INITIAL_MATCHES);
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const [matchThreshold, setMatchThreshold] = useState(MATCH_SCORE_THRESHOLD);

  const [matchingStatus, setMatchingStatus] = useState('idle');
  const [matchingError, setMatchingError] = useState('');
  const [latestReportResult, setLatestReportResult] = useState(null);

  function loginDemoUser() {
    setUser(DEMO_USER);
  }

  function logout() {
    setUser(null);
  }

  function getItemById(itemId) {
    return items.find((item) => item.id === itemId) || null;
  }

  function getMatchById(matchId) {
    return matches.find((match) => match.id === matchId) || null;
  }

  function getMatchesForItem(itemId) {
    return matches.filter((match) => {
      if (match.lostItemId !== itemId && match.foundItemId !== itemId) {
        return false;
      }
      const lostItem = getItemById(match.lostItemId);
      const foundItem = getItemById(match.foundItemId);
      if (!lostItem || !foundItem) return false;
      if (
        lostItem.lifecycleState !== 'Active' ||
        foundItem.lifecycleState !== 'Active'
      ) {
        return false;
      }
      return match.score >= matchThreshold;
    });
  }

  async function submitReportWithMatching(reportInput, options = {}) {
    setMatchingStatus('loading');
    setMatchingError('');

    const reportPayload = {
      ...reportInput,
      reporterId: user ? user.id : 'usr-guest',
    };

    try {
      const result = await submitReportAndFetchMatches({
        reportPayload,
        existingItems: items,
        simulateFailure: Boolean(options.simulateFailure),
        threshold: matchThreshold,
      });

      const enrichedMatches = result.matches.map((match) => ({
        ...match,
        ownerUserId: user ? user.id : 'usr-guest',
      }));

      setItems((prev) => [result.item, ...prev]);

      if (enrichedMatches.length > 0) {
        setMatches((prev) => [...enrichedMatches, ...prev]);

        const topMatch = enrichedMatches[0];
        const newNotification = {
          id: `N-${Date.now().toString().slice(-4)}`,
          matchId: topMatch.id,
          title: `Potential match found for ${result.item.title}`,
          message: `${enrichedMatches.length} active counterpart ${
            enrichedMatches.length === 1 ? 'report' : 'reports'
          } scored ${topMatch.score}/100 or higher (illustrative sample).`,
          score: topMatch.score,
          createdAt: 'Just now',
          read: false,
        };
        setNotifications((prev) => [newNotification, ...prev]);
      }

      const summary = {
        submittedItem: result.item,
        matches: enrichedMatches,
        thresholdUsed: result.thresholdUsed,
        isIllustrativeSample: result.isIllustrativeSample,
      };

      setLatestReportResult(summary);
      setMatchingStatus('success');
      return summary;
    } catch (error) {
      const message =
        error?.message || 'Matching service failed. Please try again.';
      setMatchingError(message);
      setMatchingStatus('error');
      throw error;
    }
  }

  function resetMatchingState() {
    setMatchingStatus('idle');
    setMatchingError('');
  }

  async function claimMatch(matchId, verificationNote) {
    const target = getMatchById(matchId);
    if (!target) {
      throw new Error('Match record not found.');
    }
    if (
      target.status === 'Already Claimed' ||
      target.status === 'Claim Submitted' ||
      target.status === 'Under Admin Review'
    ) {
      throw new Error('This match already has an active claim.');
    }

    const response = await submitMatchClaim(matchId, {
      verificationNote,
      claimantId: user ? user.id : 'usr-guest',
    });

    setMatches((prev) =>
      prev.map((match) =>
        match.id === matchId
          ? {
              ...match,
              status: response.status,
              claimNote: verificationNote,
            }
          : match
      )
    );

    if (latestReportResult) {
      setLatestReportResult((prev) =>
        prev
          ? {
              ...prev,
              matches: prev.matches.map((match) =>
                match.id === matchId
                  ? {
                      ...match,
                      status: response.status,
                      claimNote: verificationNote,
                    }
                  : match
              ),
            }
          : null
      );
    }

    setNotifications((prev) => [
      {
        id: `N-${Date.now().toString().slice(-4)}`,
        matchId,
        title: `Claim submitted for review (${matchId})`,
        message:
          'Your ownership verification note is queued for campus desk admin review.',
        score: target.score,
        createdAt: 'Just now',
        read: false,
      },
      ...prev,
    ]);

    return response;
  }

  function markNotificationRead(notificationId) {
    setNotifications((prev) =>
      prev.map((item) =>
        item.id === notificationId ? { ...item, read: true } : item
      )
    );
  }

  function markAllNotificationsRead() {
    setNotifications((prev) => prev.map((item) => ({ ...item, read: true })));
  }

  const unreadNotificationCount = useMemo(
    () => notifications.filter((n) => !n.read).length,
    [notifications]
  );

  const activeItems = useMemo(
    () => items.filter((item) => item.lifecycleState === 'Active'),
    [items]
  );

  const userMatches = useMemo(() => {
    if (!user) return [];
    return matches.filter((match) => {
      if (match.score < matchThreshold) return false;
      const lostItem = items.find((i) => i.id === match.lostItemId);
      const foundItem = items.find((i) => i.id === match.foundItemId);
      if (
        !lostItem ||
        !foundItem ||
        lostItem.lifecycleState !== 'Active' ||
        foundItem.lifecycleState !== 'Active'
      ) {
        return false;
      }
      return (
        match.ownerUserId === user.id ||
        lostItem.reporterId === user.id ||
        foundItem.reporterId === user.id
      );
    });
  }, [user, matches, items, matchThreshold]);

  const value = {
    user,
    isAuthenticated: Boolean(user),
    items,
    activeItems,
    matches,
    userMatches,
    notifications,
    unreadNotificationCount,
    matchThreshold,
    setMatchThreshold,
    matchingStatus,
    matchingError,
    latestReportResult,
    loginDemoUser,
    logout,
    getItemById,
    getMatchById,
    getMatchesForItem,
    submitReportWithMatching,
    resetMatchingState,
    claimMatch,
    markNotificationRead,
    markAllNotificationsRead,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used inside an AppProvider.');
  }
  return context;
}
