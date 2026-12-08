import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, ImageOff, ShieldCheck } from 'lucide-react';
import MatchScore from './MatchScore';
import MatchBreakdown from './MatchBreakdown';
import MatchReason from './MatchReason';

function PreviewThumbnail({ src, alt, label }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="space-y-1.5">
      <p className="text-xs font-medium text-ink-muted">{label}</p>
      <div className="aspect-4/3 w-full overflow-hidden rounded-lg border border-border-hairline bg-stone-panel">
        {src && !failed ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 px-3 text-center text-ink-muted">
            <ImageOff className="h-5 w-5" aria-hidden="true" />
            <span className="text-xs">No photo uploaded</span>
          </div>
        )}
      </div>
    </div>
  );
}

export default function MatchCard({
  match,
  lostItem,
  foundItem,
  primaryItem,
  onClaim,
  isClaiming = false,
}) {
  const displayItem = primaryItem || foundItem;
  const isClaimed =
    match.status === 'Already Claimed' ||
    match.status === 'Claim Submitted' ||
    match.status === 'Under Admin Review';

  if (!displayItem) return null;

  return (
    <article className="rounded-xl border border-border-hairline bg-surface p-6 space-y-5">
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-5">
          {lostItem && foundItem ? (
            <div className="grid grid-cols-2 gap-3">
              <PreviewThumbnail
                src={lostItem.imageUrl}
                alt={lostItem.title}
                label="Lost item"
              />
              <PreviewThumbnail
                src={foundItem.imageUrl}
                alt={foundItem.title}
                label="Found item"
              />
            </div>
          ) : (
            <PreviewThumbnail
              src={displayItem.imageUrl}
              alt={displayItem.title}
              label={`${displayItem.status} item`}
            />
          )}

          <div className="space-y-1">
            <h3 className="font-sans text-lg font-semibold text-ink">
              {displayItem.title}
            </h3>
            <div className="flex flex-wrap items-center gap-2 text-xs text-ink-muted">
              <span className="font-medium text-ink">{displayItem.status}</span>
              <span aria-hidden="true">·</span>
              <span>{displayItem.category}</span>
              <span aria-hidden="true">·</span>
              <span>{displayItem.location}</span>
              <span aria-hidden="true">·</span>
              <span>{displayItem.reportedLabel || displayItem.reportedAt}</span>
            </div>
            <p className="pt-1 text-sm text-ink-muted">
              {displayItem.description}
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-between space-y-5 lg:col-span-7 lg:border-l lg:border-border-hairline lg:pl-6">
          <div className="space-y-5">
            <MatchScore
              score={match.score}
              similarityLabel={match.similarityLabel}
              isIllustrative={match.isIllustrativeSample}
            />

            <div className="grid gap-5 sm:grid-cols-2">
              <MatchBreakdown breakdown={match.breakdown} />
              <MatchReason reasons={match.reasons} />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border-hairline pt-4">
            <div className="flex items-center gap-2 text-xs font-medium text-ink-muted">
              {isClaimed ? (
                <>
                  <CheckCircle2
                    className="h-4 w-4 text-emerald-accent"
                    aria-hidden="true"
                  />
                  <span className="text-ink">Status: {match.status}</span>
                </>
              ) : (
                <>
                  <ShieldCheck
                    className="h-4 w-4 text-emerald-accent"
                    aria-hidden="true"
                  />
                  <span>Ready for ownership verification</span>
                </>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                to={`/items/${displayItem.id}?matchId=${match.id}`}
                className="inline-flex items-center gap-1.5 rounded-lg border border-border-hairline bg-surface px-4 py-2 text-xs font-medium text-ink transition-colors hover:bg-stone-panel whitespace-nowrap shrink-0"
              >
                <span>View Details</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>

              <button
                type="button"
                disabled={isClaimed || isClaiming}
                onClick={() => onClaim && onClaim(match)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  isClaimed
                    ? 'cursor-not-allowed bg-stone-panel text-ink-muted'
                    : 'bg-emerald-accent text-white hover:bg-emerald-hover'
                }`}
              >
                <span>
                  {isClaiming
                    ? 'Submitting Claim...'
                    : isClaimed
                      ? match.status
                      : 'Submit Claim'}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
