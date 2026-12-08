import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Layers, UserCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';
import MatchCard from '../components/MatchCard';
import ClaimDialog from '../components/ClaimDialog';

const STATUS_TABS = [
  'All',
  'Potential Match',
  'Under Admin Review',
  'Already Claimed',
];

export default function MyMatchesPage() {
  const {
    user,
    isAuthenticated,
    loginDemoUser,
    userMatches,
    getItemById,
    claimMatch,
  } = useApp();

  const [statusTab, setStatusTab] = useState('All');
  const [claimingMatch, setClaimingMatch] = useState(null);
  const [claimMessage, setClaimMessage] = useState('');

  if (!isAuthenticated) {
    return (
      <div className="mx-auto max-w-lg rounded-xl border border-border-hairline bg-surface px-6 py-12 text-center space-y-4">
        <UserCheck
          className="mx-auto h-7 w-7 text-emerald-accent"
          aria-hidden="true"
        />
        <h1 className="font-display text-2xl font-semibold text-ink">
          Sign in to view your matches
        </h1>
        <p className="text-sm text-ink-muted">
          Use the demo campus student profile to review your potential matches
          and claim updates.
        </p>
        <button
          type="button"
          onClick={loginDemoUser}
          className="rounded-lg bg-emerald-accent px-5 py-2.5 text-sm font-medium text-white hover:bg-emerald-hover"
        >
          Sign In Demo User
        </button>
      </div>
    );
  }

  const filteredMatches =
    statusTab === 'All'
      ? userMatches
      : userMatches.filter((m) => m.status === statusTab);

  async function handleConfirmClaim(matchId, note) {
    await claimMatch(matchId, note);
    setClaimMessage(
      `Claim submitted for match ${matchId}. Campus staff will review your verification note.`
    );
  }

  const dialogTargetItem = claimingMatch
    ? getItemById(claimingMatch.foundItemId) ||
      getItemById(claimingMatch.lostItemId)
    : null;

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 border-b border-border-hairline pb-6 lg:flex-row lg:items-end">
        <div className="space-y-2">
          <h1 className="font-display text-3xl font-semibold tracking-tight text-ink">
            My Matches
          </h1>
          <p className="text-sm text-ink-muted">
            Potential matches linked to{' '}
            <span className="font-medium text-ink">{user.name}</span> (
            <span className="font-mono text-xs tabular-nums">{user.campusId}</span>
            ). Only active items scoring above threshold are shown.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filter matches by status"
          className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-border-hairline bg-stone-panel p-1 self-start"
        >
          {STATUS_TABS.map((tab) => {
            const active = statusTab === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setStatusTab(tab)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-surface text-ink shadow-xs'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>
      </div>

      {claimMessage && (
        <div
          role="status"
          className="flex items-center gap-2.5 rounded-xl border border-emerald-accent/30 bg-emerald-soft px-5 py-4 text-sm text-ink"
        >
          <CheckCircle2
            className="h-4 w-4 text-emerald-accent shrink-0"
            aria-hidden="true"
          />
          <span>{claimMessage}</span>
        </div>
      )}

      {filteredMatches.length === 0 ? (
        <div className="rounded-xl border border-border-hairline bg-surface px-6 py-12 text-center space-y-4">
          <Layers className="mx-auto h-6 w-6 text-ink-muted" aria-hidden="true" />
          <p className="text-sm font-medium text-ink">
            No matches in "{statusTab}" right now.
          </p>
          <Link
            to="/report"
            className="inline-flex items-center rounded-lg bg-emerald-accent px-4 py-2 text-xs font-medium text-white hover:bg-emerald-hover"
          >
            Submit a New Report
          </Link>
        </div>
      ) : (
        <div className="space-y-6">
          {filteredMatches.map((match) => {
            const lostItem = getItemById(match.lostItemId);
            const foundItem = getItemById(match.foundItemId);
            const primaryItem =
              lostItem?.reporterId === user.id ? foundItem : lostItem;

            return (
              <MatchCard
                key={match.id}
                match={match}
                lostItem={lostItem}
                foundItem={foundItem}
                primaryItem={primaryItem}
                onClaim={(selected) => setClaimingMatch(selected)}
              />
            );
          })}
        </div>
      )}

      <ClaimDialog
        match={claimingMatch}
        targetItem={dialogTargetItem}
        onClose={() => setClaimingMatch(null)}
        onConfirmClaim={handleConfirmClaim}
      />
    </div>
  );
}
