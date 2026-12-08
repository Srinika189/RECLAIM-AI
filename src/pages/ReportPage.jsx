import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertCircle, ImagePlus, RotateCcw, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import MatchingLoader from '../components/MatchingLoader';
import { CAMPUS_LOCATIONS, ITEM_CATEGORIES } from '../lib/matchingConfig';
import { REPORT_SCENARIO_PRESETS } from '../lib/sampleMatchingData';

function getCurrentDateTimeLocal() {
  const now = new Date();
  now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
  return now.toISOString().slice(0, 16);
}

export default function ReportPage() {
  const {
    user,
    isAuthenticated,
    loginDemoUser,
    matchingStatus,
    matchingError,
    submitReportWithMatching,
    resetMatchingState,
  } = useApp();
  const navigate = useNavigate();

  const [status, setStatus] = useState('Lost');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState(ITEM_CATEGORIES[0]);
  const [location, setLocation] = useState(CAMPUS_LOCATIONS[0]);
  const [dateTime, setDateTime] = useState(getCurrentDateTimeLocal);
  const [imageUrl, setImageUrl] = useState('');
  const [imageFileName, setImageFileName] = useState('');
  const [simulateFailure, setSimulateFailure] = useState(false);

  function handleApplyPreset(preset) {
    setStatus(preset.data.status);
    setTitle(preset.data.title);
    setDescription(preset.data.description);
    setCategory(preset.data.category);
    setLocation(preset.data.location);
    setDateTime(preset.data.dateTime);
    setImageUrl(preset.data.imageUrl);
    setImageFileName(preset.data.imageUrl ? 'Sample campus photo' : '');
    resetMatchingState();
  }

  function handleImageUpload(event) {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImageUrl(reader.result);
        setImageFileName(file.name);
      }
    };
    reader.readAsDataURL(file);
  }

  function handleClearImage() {
    setImageUrl('');
    setImageFileName('');
  }

  async function runSubmission() {
    if (!title.trim() || !description.trim() || !location.trim()) {
      return;
    }

    try {
      await submitReportWithMatching(
        {
          status,
          title: title.trim(),
          description: description.trim(),
          category,
          location: location.trim(),
          reportedAt: dateTime,
          imageUrl: imageUrl || null,
        },
        { simulateFailure }
      );
      navigate('/matching-results');
    } catch {
      // Error state is stored in AppContext and shown inline below.
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    runSubmission();
  }

  if (matchingStatus === 'loading') {
    return (
      <div className="py-10">
        <MatchingLoader
          statusLabel={
            status === 'Lost'
              ? 'Comparing your lost report against active found campus items...'
              : 'Comparing your found report against active lost campus items...'
          }
        />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <div className="space-y-2 border-b border-border-hairline pb-6">
        <h1 className="font-display text-3xl font-semibold tracking-tight text-ink">
          Report a Campus Item
        </h1>
        <p className="text-sm text-ink-muted">
          Submit a lost or found report to automatically search active campus
          counterpart listings using illustrative sample matching.
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-border-hairline bg-stone-panel/60 px-5 py-4">
        <div className="text-sm text-ink-muted">
          {isAuthenticated ? (
            <span>
              Reporting as <strong className="font-medium text-ink">{user.name}</strong>
              {' · '}
              <span>{user.email}</span>
            </span>
          ) : (
            <span>Sign in with the demo profile to link matches to your account.</span>
          )}
        </div>

        {!isAuthenticated && (
          <button
            type="button"
            onClick={loginDemoUser}
            className="rounded-lg bg-emerald-soft px-3.5 py-2 text-xs font-semibold text-emerald-accent transition-colors hover:bg-emerald-accent hover:text-white whitespace-nowrap shrink-0"
          >
            Sign In Demo User
          </button>
        )}
      </div>

      <section
        aria-label="Demonstration scenario presets"
        className="rounded-xl border border-border-hairline bg-surface p-5 space-y-3"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <p className="text-xs font-semibold text-ink">
            Quick-fill demo scenarios (illustrative data)
          </p>
          <span className="text-xs text-ink-muted">
            Autofill form fields to test bidirectional matching
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          {REPORT_SCENARIO_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => handleApplyPreset(preset)}
              className="rounded-lg border border-border-hairline bg-paper px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:border-emerald-accent hover:bg-emerald-soft"
            >
              {preset.label}
            </button>
          ))}
        </div>
      </section>

      {matchingStatus === 'error' && matchingError && (
        <div
          role="alert"
          className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-red-300 bg-red-50 px-5 py-4 text-sm text-red-900"
        >
          <div className="flex items-start gap-2.5">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <div>
              <p className="font-semibold">Matching service failed</p>
              <p className="text-xs text-red-800">{matchingError}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setSimulateFailure(false);
              runSubmission();
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-red-300 bg-white px-3.5 py-2 text-xs font-semibold text-red-900 hover:bg-red-100 whitespace-nowrap shrink-0"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Retry Matching</span>
          </button>
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="space-y-6 rounded-xl border border-border-hairline bg-surface p-6"
      >
        <div className="space-y-2">
          <span className="block text-sm font-medium text-ink">Report Type</span>
          <div
            role="radiogroup"
            aria-label="Report type"
            className="inline-flex rounded-lg border border-border-hairline bg-stone-panel p-1"
          >
            {['Lost', 'Found'].map((typeOption) => {
              const active = status === typeOption;
              return (
                <button
                  key={typeOption}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => setStatus(typeOption)}
                  className={`rounded-md px-5 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-surface text-ink shadow-xs'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {typeOption} Item
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label htmlFor="item-title" className="block text-sm font-medium text-ink">
              Item Name
            </label>
            <input
              id="item-title"
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Black Leather Wallet"
              className="w-full rounded-lg border border-border-hairline bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/70"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="item-category" className="block text-sm font-medium text-ink">
              Category
            </label>
            <select
              id="item-category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full rounded-lg border border-border-hairline bg-paper px-3.5 py-2.5 text-sm text-ink"
            >
              {ITEM_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="item-description" className="block text-sm font-medium text-ink">
            Description
          </label>
          <textarea
            id="item-description"
            required
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe color, material, visible markings, or contents without sharing sensitive ID numbers."
            className="w-full rounded-lg border border-border-hairline bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/70"
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label htmlFor="item-location" className="block text-sm font-medium text-ink">
              Campus Location
            </label>
            <input
              id="item-location"
              type="text"
              list="campus-location-options"
              required
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="e.g., Main Library — 1st Floor Entrance"
              className="w-full rounded-lg border border-border-hairline bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/70"
            />
            <datalist id="campus-location-options">
              {CAMPUS_LOCATIONS.map((loc) => (
                <option key={loc} value={loc} />
              ))}
            </datalist>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="item-datetime" className="block text-sm font-medium text-ink">
              Date &amp; Time
            </label>
            <input
              id="item-datetime"
              type="datetime-local"
              required
              value={dateTime}
              onChange={(e) => setDateTime(e.target.value)}
              className="w-full rounded-lg border border-border-hairline bg-paper px-3.5 py-2.5 text-sm font-mono text-ink"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label htmlFor="item-image" className="block text-sm font-medium text-ink">
            Item Photo (optional)
          </label>

          {imageUrl ? (
            <div className="flex flex-col gap-4 rounded-xl border border-border-hairline bg-paper p-4 sm:flex-row sm:items-center">
              <div className="aspect-4/3 w-40 overflow-hidden rounded-lg border border-border-hairline bg-stone-panel shrink-0">
                <img
                  src={imageUrl}
                  alt="Uploaded item preview"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex flex-1 flex-col items-start gap-2">
                <p className="text-sm font-medium text-ink">
                  {imageFileName || 'Item image attached'}
                </p>
                <p className="text-xs text-ink-muted">
                  Ready to pass to future Gemini Vision attribute extraction.
                </p>
                <button
                  type="button"
                  onClick={handleClearImage}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border-hairline bg-surface px-3 py-1.5 text-xs font-medium text-ink hover:bg-stone-panel"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Remove photo</span>
                </button>
              </div>
            </div>
          ) : (
            <label
              htmlFor="item-image"
              className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-border-hairline bg-paper px-6 py-8 text-center transition-colors hover:border-emerald-accent"
            >
              <ImagePlus className="h-6 w-6 text-emerald-accent" aria-hidden="true" />
              <span className="text-sm font-medium text-ink">
                Click to upload an item image
              </span>
              <span className="text-xs text-ink-muted">
                PNG or JPG · Used for visual similarity matching (40% weight)
              </span>
              <input
                id="item-image"
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="sr-only"
              />
            </label>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border-hairline pt-5">
          <label className="inline-flex items-center gap-2 text-xs text-ink-muted cursor-pointer">
            <input
              type="checkbox"
              checked={simulateFailure}
              onChange={(e) => setSimulateFailure(e.target.checked)}
              className="h-4 w-4 accent-emerald-accent rounded"
            />
            <span>Simulate matching service failure (test error recovery)</span>
          </label>

          <button
            type="submit"
            className="rounded-lg bg-emerald-accent px-6 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-emerald-hover whitespace-nowrap shrink-0"
          >
            Submit &amp; Find Matches
          </button>
        </div>
      </form>
    </div>
  );
}
