import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ImageOff } from 'lucide-react';

export default function ItemCard({ item }) {
  const [imageFailed, setImageFailed] = useState(false);
  const isInactive = item.lifecycleState !== 'Active';

  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-border-hairline bg-surface transition-colors hover:border-ink-muted/40">
      <div className="aspect-4/3 w-full overflow-hidden border-b border-border-hairline bg-stone-panel">
        {item.imageUrl && !imageFailed ? (
          <img
            src={item.imageUrl}
            alt={item.title}
            referrerPolicy="no-referrer"
            onError={() => setImageFailed(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 text-ink-muted">
            <ImageOff className="h-5 w-5" aria-hidden="true" />
            <span className="text-xs">No image available</span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between p-5 space-y-4">
        <div className="space-y-2">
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
            {isInactive && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-medium text-ink">
                  {item.lifecycleState}
                </span>
              </>
            )}
          </div>

          <h2 className="font-sans text-base font-semibold text-ink">
            {item.title}
          </h2>

          <p className="line-clamp-2 text-sm text-ink-muted">
            {item.description}
          </p>
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-border-hairline pt-3.5 text-xs text-ink-muted">
          <span className="truncate">{item.location}</span>
          <Link
            to={`/items/${item.id}`}
            className="inline-flex items-center gap-1 font-semibold text-emerald-accent hover:underline whitespace-nowrap shrink-0"
          >
            <span>Details</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
