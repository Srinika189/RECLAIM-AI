import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Info } from 'lucide-react';
import { useApp } from '../context/AppContext';
import MatchCard from '../components/MatchCard';
import NoMatchesFound from '../components/NoMatchesFound';
import ClaimDialog from '../components/ClaimDialog';

export default function MatchingResultsPage() {
  const {
    latestReportResult,
    getItemById,
    claimMatch,
    matchThreshold,
  } = useApp();

  const [claimingMatch, setClaimingMatch] = useState(null);
  const [claimBanner, setClaimBanner] = useState('');

  if (!latestReportResult) {
    return (
      <div className="mx-auto max-w-xl py-12 text-center space-y-5">
        <h1 className="font-display text-3xl font-semibold text-ink">
          No active matching session
        </h1>
        <p className="text-sm text-ink-muted">
          Submit a lost or found campus report first to view automatic matching
          results, or inspect your saved matches.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Link
            to="/report"
            className="rounded-lg bg-emerald-accent px-5 py-2.5 text-sm font-medium text-white hover:bg-emerald-hover"
          >
            Report an Item
          </Link>
          <Link
            to="/my-matches"
            className="rounded-lg border border-border-hairline bg-surface px-5 py-2.5 text-sm font-medium text-ink hover:bg-stone-panel"
          >
            Open My Matches
          </Link>
        </div>
      </div>
    );
  }

  const { submittedItem, matches, thresholdUsed } = latestReportResult;

  const visibleMatches = matches.filter((match) => {
    const counterpartId =
      submittedItem.status === 'Lost' ? match.foundItemId : match.lostItemId;
    const counterpart = getItemById(counterpartId);
    return counterpart && counterpart.lifecycleState === 'Active';
  });

  async function handleConfirmClaim(matchId, note) {
    await claimMatch(matchId, note);
    setClaimBanner(
      `Claim submitted for match ${matchId}. Status moved to Under Admin Review.`
    );
  }

  const dialogTargetItem = claimingMatch
    ? getItemById(
        submittedItem.status === 'Lost'
          ? claimingMatch.foundItemId
          : claimingMatch.lostItemId
      )
    : null;

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border-hairline pb-6">
        <div className="space-y-2">
          <Link
            to="/report"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted hover:text-ink"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Submit another report</span>
          </Link>

          <h1 className="font-display text-3xl font-semibold tracking-tight text-ink">
            Matching Results
          </h1>

          <p className="text-sm text-ink-muted">
            Evaluated{' '}
            <span className="font-medium text-ink">
              {submittedItem.status}: {submittedItem.title}
            </span>{' '}
            against active{' '}
            {submittedItem.status === 'Lost' ? 'found' : 'lost'} campus reports
            (threshold{' '}
            <span className="font-mono tabular-nums">
              {thresholdUsed ?? matchThreshold}/100
            </span>
            ).
          </p>
        </div>

        <Link
          to="/my-matches"
          className="rounded-lg border border-border-hairline bg-surface px-4 py-2 text-xs font-medium text-ink hover:bg-stone-panel whitespace-nowrap shrink-0"
        >
          View All My Matches
        </Link>
      </div>

      <div className="flex items-start gap-3 rounded-xl border border-border-hairline bg-stone-panel/70 px-5 py-4 text-xs text-ink-muted">
        <Info
          className="mt-0.5 h-4 w-4 shrink-0 text-emerald-accent"
          aria-hidden="true"
        />
        <p>
          <strong className="font-semibold text-ink">
            Illustrative Sample Results:
          </strong>{' '}
          The similarity scores and feature breakdowns below demonstrate how
          ReClaim AI will display backend Express + Gemini Vision results. Sample
          scores are not live AI calculations.
        </p>
      </div>

      {claimBanner && (
        <div
          role="status"
          className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-accent/30 bg-emerald-soft px-5 py-4 text-sm text-ink"
        >
          <div className="flex items-center gap-2.5">
            <CheckCircle2
              className="h-4 w-4 text-emerald-accent shrink-0"
              aria-hidden="true"
            />
            <span>{claimBanner}</span>
          </div>
          <Link
            to="/my-matches"
            className="text-xs font-semibold text-emerald-accent hover:underline"
          >
            Track in My Matches
          </Link>
        </div>
      )}

      {visibleMatches.length === 0 ? (
        <NoMatchesFound
          submittedStatus={submittedItem.status}
          threshold={thresholdUsed ?? matchThreshold}
        />
      ) : (
        <div className="space-y-6">
          <p className="text-sm font-medium text-ink">
            Found{' '}
            <span className="font-mono font-semibold text-emerald-accent tabular-nums">
              {visibleMatches.length}
            </span>{' '}
            potential {visibleMatches.length === 1 ? 'match' : 'matches'}
          </p>

          {visibleMatches.map((match) => {
            const lostItem = getItemById(match.lostItemId);
            const foundItem = getItemById(match.foundItemId);
            const counterpart =
              submittedItem.status === 'Lost' ? foundItem : lostItem;

            return (
              <MatchCard
                key={match.id}
                match={match}
                lostItem={lostItem}
                foundItem={foundItem}
                primaryItem={counterpart}
                onClaim={(selectedMatch) => setClaimingMatch(selectedMatch)}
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
