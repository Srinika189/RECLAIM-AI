import { useState } from 'react';
import { ShieldCheck, X } from 'lucide-react';

export default function ClaimDialog({
  match,
  targetItem,
  onClose,
  onConfirmClaim,
}) {
  const [verificationNote, setVerificationNote] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  if (!match || !targetItem) return null;

  async function handleSubmit(event) {
    event.preventDefault();
    if (!verificationNote.trim()) {
      setError('Please enter a brief ownership detail for campus admin review.');
      return;
    }

    setSubmitting(true);
    setError('');
    try {
      await onConfirmClaim(match.id, verificationNote.trim());
      onClose();
    } catch (err) {
      setError(err?.message || 'Unable to submit claim right now.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="claim-dialog-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 p-4 backdrop-blur-xs"
    >
      <div className="w-full max-w-lg rounded-xl border border-border-hairline bg-surface p-6 space-y-5 shadow-lg">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-accent">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              <span>Ownership Verification</span>
            </div>
            <h2
              id="claim-dialog-title"
              className="font-display text-xl font-semibold text-ink"
            >
              Submit claim for {targetItem.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close claim dialog"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border-hairline text-ink-muted hover:bg-stone-panel hover:text-ink"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <p className="text-sm text-ink-muted">
          Match <span className="font-mono text-ink">{match.id}</span> scored{' '}
          <span className="font-mono font-medium text-ink tabular-nums">
            {match.score}/100
          </span>
          . Describe a specific private detail (contents, engraving, sticker, or
          wear mark) so campus lost-and-found staff can verify your claim.
        </p>

        {error && (
          <p className="rounded-lg border border-red-300 bg-red-50 px-3 py-2 text-xs text-red-900">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label
              htmlFor="claim-verification-note"
              className="block text-sm font-medium text-ink"
            >
              Ownership verification detail
            </label>
            <textarea
              id="claim-verification-note"
              rows={3}
              required
              value={verificationNote}
              onChange={(e) => setVerificationNote(e.target.value)}
              placeholder="e.g., Contains a campus transit card and a small sticker inside the inner pocket."
              className="w-full rounded-lg border border-border-hairline bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/70"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-border-hairline px-4 py-2 text-xs font-medium text-ink hover:bg-stone-panel"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={submitting}
              className="rounded-lg bg-emerald-accent px-4 py-2 text-xs font-medium text-white hover:bg-emerald-hover disabled:opacity-60"
            >
              {submitting ? 'Submitting...' : 'Submit for Admin Review'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
