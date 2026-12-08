import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PlusCircle, Search } from 'lucide-react';
import { useApp } from '../context/AppContext';
import ItemCard from '../components/ItemCard';

const STATUS_FILTERS = ['Active', 'Found', 'Lost', 'Recovered'];

export default function BrowsePage() {
  const { items, activeItems } = useApp();
  const [statusFilter, setStatusFilter] = useState('Active');

  const filteredItems = items.filter((item) => {
    if (statusFilter === 'Active') return item.lifecycleState === 'Active';
    if (statusFilter === 'Recovered') return item.lifecycleState !== 'Active';
    return item.lifecycleState === 'Active' && item.status === statusFilter;
  });

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 border-b border-border-hairline pb-6 sm:flex-row sm:items-end">
        <div className="space-y-2">
          <h1 className="font-display text-3xl font-semibold tracking-tight text-ink">
            Browse Campus Items
          </h1>
          <p className="text-sm text-ink-muted">
            Showing{' '}
            <span className="font-mono font-medium text-ink tabular-nums">
              {activeItems.length}
            </span>{' '}
            active campus reports eligible for automatic matching. Recovered or
            inactive items are excluded from match suggestions.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filter items by status"
          className="inline-flex items-center gap-1 rounded-lg border border-border-hairline bg-stone-panel p-1 self-start"
        >
          {STATUS_FILTERS.map((filter) => {
            const active = statusFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setStatusFilter(filter)}
                className={`rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-surface text-ink shadow-xs'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>
      </div>

      {filteredItems.length === 0 ? (
        <div className="rounded-xl border border-border-hairline bg-surface px-6 py-12 text-center">
          <Search
            className="mx-auto h-6 w-6 text-ink-muted"
            aria-hidden="true"
          />
          <p className="mt-3 text-sm font-medium text-ink">
            No {statusFilter.toLowerCase()} items found right now.
          </p>
          <Link
            to="/report"
            className="mt-4 inline-flex items-center gap-2 rounded-lg bg-emerald-accent px-4 py-2 text-xs font-medium text-white hover:bg-emerald-hover"
          >
            <PlusCircle className="h-4 w-4" aria-hidden="true" />
            <span>Submit a Report</span>
          </Link>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}
