import { useNavigate } from 'react-router-dom';
import { ArrowRight, Bell, CheckCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function NotificationsPage() {
  const {
    notifications,
    unreadNotificationCount,
    getMatchById,
    markNotificationRead,
    markAllNotificationsRead,
  } = useApp();
  const navigate = useNavigate();

  function handleOpenMatch(notification) {
    markNotificationRead(notification.id);
    const match = getMatchById(notification.matchId);
    if (match) {
      navigate(`/items/${match.foundItemId}?matchId=${match.id}`);
      return;
    }
    navigate('/my-matches');
  }

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border-hairline pb-6">
        <div className="space-y-2">
          <h1 className="font-display text-3xl font-semibold tracking-tight text-ink">
            Notifications
          </h1>
          <p className="text-sm text-ink-muted">
            Alerts appear automatically when lost or found reports exceed the
            matching threshold.
          </p>
        </div>

        {unreadNotificationCount > 0 && (
          <button
            type="button"
            onClick={markAllNotificationsRead}
            className="inline-flex items-center gap-1.5 rounded-lg border border-border-hairline bg-surface px-3.5 py-2 text-xs font-medium text-ink transition-colors hover:bg-stone-panel whitespace-nowrap shrink-0"
          >
            <CheckCheck className="h-3.5 w-3.5 text-emerald-accent" aria-hidden="true" />
            <span>Mark all read</span>
          </button>
        )}
      </div>

      {notifications.length === 0 ? (
        <div className="rounded-xl border border-border-hairline bg-surface px-6 py-12 text-center space-y-3">
          <Bell className="mx-auto h-6 w-6 text-ink-muted" aria-hidden="true" />
          <p className="text-sm font-medium text-ink">No notifications yet.</p>
          <p className="text-xs text-ink-muted">
            Submit a report or check My Matches to trigger sample match alerts.
          </p>
        </div>
      ) : (
        <div className="divide-y divide-border-hairline rounded-xl border border-border-hairline bg-surface">
          {notifications.map((item) => (
            <div
              key={item.id}
              className={`flex flex-col justify-between gap-4 px-6 py-5 sm:flex-row sm:items-center ${
                item.read ? 'bg-surface' : 'bg-emerald-soft/45'
              }`}
            >
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2 text-xs text-ink-muted">
                  <span
                    className={`font-semibold ${
                      item.read ? 'text-ink-muted' : 'text-emerald-accent'
                    }`}
                  >
                    {item.read ? 'Read' : 'Unread alert'}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">
                    Score {item.score}/100
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{item.createdAt}</span>
                </div>

                <h2 className="font-sans text-base font-semibold text-ink">
                  {item.title}
                </h2>
                <p className="text-sm text-ink-muted">{item.message}</p>
              </div>

              <button
                type="button"
                onClick={() => handleOpenMatch(item)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-accent px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-emerald-hover whitespace-nowrap shrink-0 self-start sm:self-center"
              >
                <span>Open Match</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
