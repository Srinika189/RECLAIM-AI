import { MATCH_WEIGHTS } from '../lib/matchingConfig';

export default function MatchBreakdown({ breakdown }) {
  if (!breakdown) return null;

  return (
    <div className="space-y-2.5">
      <p className="text-xs font-semibold text-ink">Score breakdown</p>
      <div className="space-y-2">
        {MATCH_WEIGHTS.map((criterion) => {
          const earned = breakdown[criterion.key] ?? 0;
          const fillPercent = Math.min(
            100,
            Math.max(0, Math.round((earned / criterion.max) * 100))
          );

          return (
            <div key={criterion.key} className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="text-ink-muted">
                  {criterion.label} ({criterion.weightPercent}%)
                </span>
                <span className="font-mono font-medium text-ink tabular-nums">
                  {earned}/{criterion.max}
                </span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-stone-panel">
                <div
                  className="h-full rounded-full bg-emerald-accent transition-all duration-200"
                  style={{ width: `${fillPercent}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
