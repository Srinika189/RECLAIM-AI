import { Check } from 'lucide-react';

export default function MatchReason({ reasons = [] }) {
  if (!reasons.length) return null;

  return (
    <div className="space-y-2">
      <p className="text-xs font-semibold text-ink">Match reasons</p>
      <ul className="space-y-1.5">
        {reasons.map((reason, index) => (
          <li
            key={`${reason}-${index}`}
            className="flex items-start gap-2 text-xs text-ink-muted"
          >
            <Check
              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-accent"
              aria-hidden="true"
            />
            <span>{reason}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
