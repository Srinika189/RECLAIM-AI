import { Link } from 'react-router-dom';
import { Compass, SearchX } from 'lucide-react';

export default function NoMatchesFound({
  submittedStatus = 'Lost',
  threshold = 75,
}) {
  const counterpartLabel = submittedStatus === 'Lost' ? 'found' : 'lost';

  return (
    <div className="rounded-xl border border-border-hairline bg-surface px-6 py-12 text-center space-y-4">
      <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-stone-panel text-ink-muted">
        <SearchX className="h-5 w-5" aria-hidden="true" />
      </div>

      <div className="mx-auto max-w-md space-y-1.5">
        <h2 className="font-display text-xl font-semibold text-ink">
          No potential matches found yet
        </h2>
        <p className="text-sm text-ink-muted">
          No active {counterpartLabel} reports currently scored{' '}
          <span className="font-mono tabular-nums">{threshold}/100</span> or
          above. Your report stays active and you will be notified as soon as a
          matching item is logged.
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        <Link
          to="/browse"
          className="inline-flex items-center gap-2 rounded-lg bg-emerald-accent px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-emerald-hover"
        >
          <Compass className="h-4 w-4" aria-hidden="true" />
          <span>Browse All Active Items</span>
        </Link>

        <Link
          to="/my-matches"
          className="inline-flex items-center gap-2 rounded-lg border border-border-hairline bg-surface px-4 py-2 text-xs font-medium text-ink transition-colors hover:bg-stone-panel"
        >
          <span>View My Matches</span>
        </Link>
      </div>
    </div>
  );
}
