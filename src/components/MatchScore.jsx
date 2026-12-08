export default function MatchScore({ score, similarityLabel, isIllustrative = true }) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-border-hairline pb-3">
      <div className="flex items-baseline gap-2.5">
        <span className="font-mono text-2xl font-semibold text-emerald-accent tabular-nums">
          {score}%
        </span>
        <span className="text-sm font-semibold text-ink">{similarityLabel}</span>
      </div>

      <div className="flex items-center gap-2 text-xs text-ink-muted">
        <span className="font-mono tabular-nums">{score}/100</span>
        {isIllustrative && (
          <>
            <span aria-hidden="true">·</span>
            <span>Illustrative sample score</span>
          </>
        )}
      </div>
    </div>
  );
}
