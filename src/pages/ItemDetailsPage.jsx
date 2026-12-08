import { useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  ImageOff,
  ShieldCheck,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import MatchScore from '../components/MatchScore';
import MatchBreakdown from '../components/MatchBreakdown';
import MatchReason from '../components/MatchReason';
import ClaimDialog from '../components/ClaimDialog';

const ATTRIBUTE_LABELS = [
  { key: 'itemType', label: 'Item type' },
  { key: 'color', label: 'Color' },
  { key: 'brand', label: 'Brand' },
  { key: 'shape', label: 'Shape' },
  { key: 'material', label: 'Material' },
  { key: 'distinctiveFeatures', label: 'Distinctive features' },
];

export default function ItemDetailsPage() {
  const { itemId } = useParams();
  const [searchParams] = useSearchParams();
  const requestedMatchId = searchParams.get('matchId');

  const { getItemById, getMatchById, getMatchesForItem, claimMatch } = useApp();

  const [imageFailed, setImageFailed] = useState(false);
  const [claimingMatch, setClaimingMatch] = useState(null);
  const [claimNotice, setClaimNotice] = useState('');

  const item = getItemById(itemId);

  if (!item) {
    return (
      <div className="mx-auto max-w-lg py-16 text-center space-y-4">
        <h1 className="font-display text-3xl font-semibold text-ink">
          Item not found
        </h1>
        <p className="text-sm text-ink-muted">
          The requested campus item could not be found.
        </p>
        <Link
          to="/browse"
          className="inline-flex items-center gap-2 rounded-lg bg-emerald-accent px-4 py-2.5 text-sm font-medium text-white hover:bg-emerald-hover"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Browse</span>
        </Link>
      </div>
    );
  }

  const itemMatches = getMatchesForItem(item.id);
  const activeMatch =
    (requestedMatchId ? getMatchById(requestedMatchId) : null) ||
    itemMatches[0] ||
    null;

  const isInactive = item.lifecycleState !== 'Active';
  const matchClaimed =
    activeMatch &&
    (activeMatch.status === 'Already Claimed' ||
      activeMatch.status === 'Claim Submitted' ||
      activeMatch.status === 'Under Admin Review');

  async function handleConfirmClaim(matchId, note) {
    await claimMatch(matchId, note);
    setClaimNotice(
      `Claim submitted for match ${matchId}. Campus staff will verify ownership.`
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          to="/browse"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted hover:text-ink"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Browse</span>
        </Link>

        <span className="font-mono text-xs text-ink-muted tabular-nums">
          {item.id}
        </span>
      </div>

      {claimNotice && (
        <div
          role="status"
          className="flex items-center gap-2.5 rounded-xl border border-emerald-accent/30 bg-emerald-soft px-5 py-4 text-sm text-ink"
        >
          <CheckCircle2
            className="h-4 w-4 text-emerald-accent shrink-0"
            aria-hidden="true"
          />
          <span>{claimNotice}</span>
        </div>
      )}

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5 space-y-4">
          <div className="aspect-4/3 w-full overflow-hidden rounded-xl border border-border-hairline bg-stone-panel">
            {item.imageUrl && !imageFailed ? (
              <img
                src={item.imageUrl}
                alt={item.title}
                referrerPolicy="no-referrer"
                onError={() => setImageFailed(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-ink-muted">
                <ImageOff className="h-6 w-6" aria-hidden="true" />
                <span className="text-xs">No item photo available</span>
              </div>
            )}
          </div>

          <div className="rounded-xl border border-border-hairline bg-surface p-5 space-y-3">
            <div className="flex items-baseline justify-between gap-2">
              <h2 className="font-sans text-sm font-semibold text-ink">
                Visual Attribute Slots
              </h2>
              <span className="text-xs text-ink-muted">
                Future Gemini Vision fields
              </span>
            </div>
            <p className="text-xs text-ink-muted">
              Unidentified attributes remain unavailable and are never treated
              as mismatches.
            </p>
            <dl className="divide-y divide-border-hairline text-xs">
              {ATTRIBUTE_LABELS.map((attr) => {
                const value = item.extractedAttributes?.[attr.key];
                return (
                  <div
                    key={attr.key}
                    className="flex items-baseline justify-between gap-4 py-2"
                  >
                    <dt className="text-ink-muted">{attr.label}</dt>
                    <dd
                      className={
                        value
                          ? 'font-medium text-ink text-right'
                          : 'italic text-ink-muted text-right'
                      }
                    >
                      {value || 'Not identified'}
                    </dd>
                  </div>
                );
              })}
            </dl>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-6">
          <section className="rounded-xl border border-border-hairline bg-surface p-6 space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs text-ink-muted">
              <span
                className={`font-semibold ${
                  item.status === 'Found'
                    ? 'text-emerald-accent'
                    : 'text-amber-700'
                }`}
              >
                {item.status}
              </span>
              <span aria-hidden="true">·</span>
              <span>{item.category}</span>
              <span aria-hidden="true">·</span>
              <span>{item.lifecycleState}</span>
            </div>

            <h1 className="font-display text-3xl font-semibold tracking-tight text-ink">
              {item.title}
            </h1>

            <p className="text-base text-ink-muted">{item.description}</p>

            <dl className="grid gap-4 border-t border-border-hairline pt-4 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-xs text-ink-muted">Campus Location</dt>
                <dd className="mt-0.5 font-medium text-ink">{item.location}</dd>
              </div>
              <div>
                <dt className="text-xs text-ink-muted">Reported Date &amp; Time</dt>
                <dd className="mt-0.5 font-mono text-xs font-medium text-ink tabular-nums">
                  {item.reportedAt} ({item.reportedLabel || 'Logged'})
                </dd>
              </div>
            </dl>
          </section>

          {activeMatch && !isInactive ? (
            <section className="rounded-xl border border-border-hairline bg-surface p-6 space-y-5">
              <div className="flex items-center justify-between gap-4">
                <h2 className="font-display text-xl font-semibold text-ink">
                  Match Evaluation
                </h2>
                <span className="font-mono text-xs text-ink-muted tabular-nums">
                  {activeMatch.id}
                </span>
              </div>

              <MatchScore
                score={activeMatch.score}
                similarityLabel={activeMatch.similarityLabel}
                isIllustrative={activeMatch.isIllustrativeSample}
              />

              <div className="grid gap-6 sm:grid-cols-2">
                <MatchBreakdown breakdown={activeMatch.breakdown} />
                <MatchReason reasons={activeMatch.reasons} />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border-hairline pt-4">
                <div className="flex items-center gap-2 text-xs text-ink-muted">
                  <ShieldCheck
                    className="h-4 w-4 text-emerald-accent"
                    aria-hidden="true"
                  />
                  <span>
                    {matchClaimed
                      ? `Claim status: ${activeMatch.status}`
                      : 'Submit an ownership claim to begin admin verification.'}
                  </span>
                </div>

                <button
                  type="button"
                  disabled={matchClaimed}
                  onClick={() => setClaimingMatch(activeMatch)}
                  className={`rounded-lg px-5 py-2.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    matchClaimed
                      ? 'cursor-not-allowed bg-stone-panel text-ink-muted'
                      : 'bg-emerald-accent text-white hover:bg-emerald-hover'
                  }`}
                >
                  {matchClaimed ? activeMatch.status : 'Submit Claim'}
                </button>
              </div>
            </section>
          ) : (
            <section className="rounded-xl border border-border-hairline bg-surface p-6 space-y-2">
              <h2 className="font-display text-lg font-semibold text-ink">
                {isInactive ? 'Item Closed' : 'No Active Match Linked'}
              </h2>
              <p className="text-sm text-ink-muted">
                {isInactive
                  ? 'This item has already been recovered or marked inactive and cannot be claimed.'
                  : 'No active match above the threshold is currently linked to this report. Submit a counterpart report if you believe this item belongs to you.'}
              </p>
              {!isInactive && (
                <div className="pt-2">
                  <Link
                    to="/report"
                    className="inline-flex items-center rounded-lg bg-emerald-accent px-4 py-2 text-xs font-medium text-white hover:bg-emerald-hover"
                  >
                    Report Counterpart Item
                  </Link>
                </div>
              )}
            </section>
          )}
        </div>
      </div>

      <ClaimDialog
        match={claimingMatch}
        targetItem={item}
        onClose={() => setClaimingMatch(null)}
        onConfirmClaim={handleConfirmClaim}
      />
    </div>
  );
}
