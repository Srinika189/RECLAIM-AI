import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bell,
  Compass,
  Layers,
  UserCheck,
  UserX,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { MATCH_WEIGHTS } from '../lib/matchingConfig';

export default function HomePage() {
  const {
    user,
    isAuthenticated,
    activeItems,
    userMatches,
    unreadNotificationCount,
    matchThreshold,
    loginDemoUser,
    logout,
  } = useApp();

  return (
    <div className="space-y-12">
      <section className="max-w-3xl space-y-6 pt-2">
        <p className="text-xs font-medium tracking-wide text-emerald-accent">
          Campus Lost &amp; Found Matching
        </p>

        <h1 className="font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
          Reunite campus belongings with automatic bidirectional matching.
        </h1>

        <p className="max-w-2xl text-base text-ink-muted sm:text-lg">
          Report a lost or found item once. ReClaim AI compares active campus
          reports across visual features, descriptions, campus location, and
          time to surface high-confidence matches and alert owners quickly.
        </p>

        <div className="flex flex-wrap items-center gap-4 pt-2">
          <Link
            to="/report"
            className="inline-flex items-center gap-2 rounded-lg bg-emerald-accent px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-emerald-hover whitespace-nowrap shrink-0"
          >
            <span>Report Lost or Found</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>

          <Link
            to="/browse"
            className="inline-flex items-center gap-2 rounded-lg border border-border-hairline bg-surface px-5 py-2.5 text-sm font-medium text-ink transition-colors duration-150 hover:bg-stone-panel whitespace-nowrap shrink-0"
          >
            <Compass className="h-4 w-4" aria-hidden="true" />
            <span>Browse Active Items</span>
          </Link>
        </div>
      </section>

      <section
        aria-label="Matching criteria overview"
        className="rounded-xl border border-border-hairline bg-surface p-6 space-y-4"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-border-hairline pb-4">
          <h2 className="font-display text-xl font-semibold text-ink">
            Weighted Matching Criteria
          </h2>
          <span className="font-mono text-xs text-ink-muted tabular-nums">
            Potential match threshold: {matchThreshold}/100
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {MATCH_WEIGHTS.map((factor) => (
            <div
              key={factor.key}
              className="rounded-lg bg-stone-panel/60 p-4 space-y-1"
            >
              <p className="font-mono text-lg font-semibold text-emerald-accent tabular-nums">
                {factor.weightPercent}%
              </p>
              <p className="text-sm font-medium text-ink">{factor.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section
        aria-label="Workspace overview"
        className="grid gap-6 border-t border-border-hairline pt-8 md:grid-cols-3"
      >
        <div className="flex flex-col justify-between rounded-xl border border-border-hairline bg-surface p-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm font-semibold text-ink">
              {isAuthenticated ? (
                <UserCheck className="h-4 w-4 text-emerald-accent" aria-hidden="true" />
              ) : (
                <UserX className="h-4 w-4 text-ink-muted" aria-hidden="true" />
              )}
              <span>Student Session</span>
            </div>

            {isAuthenticated ? (
              <p className="text-sm text-ink-muted">
                Signed in as <strong className="font-medium text-ink">{user.name}</strong>
                {' · '}
                <span className="font-mono text-xs tabular-nums">{user.campusId}</span>
              </p>
            ) : (
              <p className="text-sm text-ink-muted">
                Sign in with the demo profile to inspect your personal matches
                and claim status.
              </p>
            )}
          </div>

          <div className="pt-5">
            {isAuthenticated ? (
              <button
                type="button"
                onClick={logout}
                className="rounded-lg border border-border-hairline px-3.5 py-2 text-xs font-medium text-ink transition-colors hover:bg-stone-panel whitespace-nowrap shrink-0"
              >
                Sign Out Demo User
              </button>
            ) : (
              <button
                type="button"
                onClick={loginDemoUser}
                className="rounded-lg bg-emerald-soft px-3.5 py-2 text-xs font-semibold text-emerald-accent transition-colors hover:bg-emerald-accent hover:text-white whitespace-nowrap shrink-0"
              >
                Sign In Demo User
              </button>
            )}
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-xl border border-border-hairline bg-surface p-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm font-semibold text-ink">
              <Layers className="h-4 w-4 text-emerald-accent" aria-hidden="true" />
              <span>Active Matches</span>
            </div>

            <p className="text-sm text-ink-muted">
              <span className="font-mono font-medium text-ink tabular-nums">
                {userMatches.length}
              </span>{' '}
              potential matches linked to your account across{' '}
              <span className="font-mono font-medium text-ink tabular-nums">
                {activeItems.length}
              </span>{' '}
              active reports.
            </p>
          </div>

          <div className="pt-5">
            <Link
              to="/my-matches"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-accent hover:underline"
            >
              <span>Open My Matches</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-xl border border-border-hairline bg-surface p-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm font-semibold text-ink">
              <Bell className="h-4 w-4 text-emerald-accent" aria-hidden="true" />
              <span>Match Notifications</span>
            </div>

            <p className="text-sm text-ink-muted">
              You have{' '}
              <span className="font-mono font-medium text-ink tabular-nums">
                {unreadNotificationCount}
              </span>{' '}
              unread match alerts waiting for review.
            </p>
          </div>

          <div className="pt-5">
            <Link
              to="/notifications"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-accent hover:underline"
            >
              <span>Open Notifications</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
