import { Loader2 } from 'lucide-react';
import { MATCH_WEIGHTS } from '../lib/matchingConfig';

export default function MatchingLoader({ statusLabel = 'Searching active campus reports' }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="mx-auto max-w-xl rounded-xl border border-border-hairline bg-surface px-6 py-10 text-center space-y-6"
    >
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-soft text-emerald-accent">
        <Loader2 className="h-6 w-6 animate-spin" aria-hidden="true" />
      </div>

      <div className="space-y-2">
        <h2 className="font-display text-2xl font-semibold text-ink">
          Matching in progress
        </h2>
        <p className="text-sm text-ink-muted">{statusLabel}</p>
      </div>

      <div className="grid grid-cols-2 gap-3 border-t border-border-hairline pt-5 text-left sm:grid-cols-4">
        {MATCH_WEIGHTS.map((factor) => (
          <div key={factor.key} className="space-y-0.5">
            <p className="font-mono text-xs font-medium text-emerald-accent tabular-nums">
              {factor.weightPercent}%
            </p>
            <p className="text-xs text-ink-muted">{factor.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
