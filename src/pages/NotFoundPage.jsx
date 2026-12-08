import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <div className="mx-auto max-w-lg py-16 text-center space-y-5">
      <p className="font-mono text-xs text-ink-muted tabular-nums">404</p>
      <h1 className="font-display text-3xl font-semibold text-ink">
        Page not found
      </h1>
      <p className="text-sm text-ink-muted">
        The campus page you requested does not exist in this starter router yet.
      </p>
      <div className="pt-2">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-lg bg-emerald-accent px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-emerald-hover"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Return Home</span>
        </Link>
      </div>
    </div>
  );
}
