import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="border-t border-border-hairline bg-stone-panel/60">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 py-8 text-sm text-ink-muted sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <p className="font-display text-base font-semibold text-ink">ReClaim AI</p>
          <p className="mt-1 text-xs text-ink-muted">
            Campus Lost &amp; Found Matching · Illustrative Frontend Prototype
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs font-medium">
          <Link to="/" className="hover:text-ink transition-colors">
            Home
          </Link>
          <Link to="/browse" className="hover:text-ink transition-colors">
            Browse
          </Link>
          <Link to="/my-matches" className="hover:text-ink transition-colors">
            My Matches
          </Link>
          <Link to="/notifications" className="hover:text-ink transition-colors">
            Notifications
          </Link>
          <Link to="/report" className="hover:text-ink transition-colors">
            Report Item
          </Link>
        </div>
      </div>
    </footer>
  );
}
