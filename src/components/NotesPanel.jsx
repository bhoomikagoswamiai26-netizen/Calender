import { useState, useRef, useEffect } from 'react';

export default function NotesPanel({
  notes,
  setNotes,
  rangeNotes,
  setRangeNotes,
  selectionStart,
  selectionEnd,
  monthName,
  currentYear,
  addEvent,
  customEvents,
}) {
  const [activeTab, setActiveTab] = useState('monthly');
  const [isSaving, setIsSaving] = useState(false);
  const textareaRef = useRef(null);
  const saveTimeoutRef = useRef(null);

  const hasSelection = selectionStart && selectionEnd;

  // Auto-switch to range tab when range is selected
  useEffect(() => {
    if (hasSelection) {
      setActiveTab('range');
    }
  }, [hasSelection]);

  const isSingleDay = selectionStart && selectionEnd && selectionStart === selectionEnd;
  const currentEvent = isSingleDay ? (customEvents[selectionStart] || '') : '';

  const handleEventChange = (value) => {
    addEvent(selectionStart, value);
    setIsSaving(true);
    if (saveTimeoutRef.current) clearTimeout(saveTimeoutRef.current);
    saveTimeoutRef.current = setTimeout(() => setIsSaving(false), 1000);
  };

  const handleNotesChange = (value, type) => {
    if (type === 'monthly') {
      setNotes(value);
    } else {
      setRangeNotes(value);
    }

    // Visual save indicator
    setIsSaving(true);
    if (saveTimeoutRef.current) clearTimeout(saveTimeoutRef.current);
    saveTimeoutRef.current = setTimeout(() => setIsSaving(false), 1000);
  };

  const formatSelectionLabel = () => {
    if (!selectionStart || !selectionEnd) return '';
    const start = new Date(selectionStart);
    const end = new Date(selectionEnd);
    const startStr = start.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    const endStr = end.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    if (selectionStart === selectionEnd) return startStr;
    return `${startStr} — ${endStr}`;
  };

  return (
    <div className="flex flex-col h-full">
      {/* Notes header */}
      <div className="flex items-center justify-between px-5 py-3 border-b border-surface-100">
        <div className="flex items-center gap-2">
          <svg className="w-5 h-5 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
          </svg>
          <h3 className="text-base font-bold text-surface-800 tracking-tight">Notes</h3>
        </div>

        {/* Save status */}
        <div className={`flex items-center gap-1.5 text-sm transition-all duration-300 ${isSaving ? 'opacity-100' : 'opacity-0'}`}>
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-emerald-600 font-semibold tracking-wide">Saving...</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 px-4 py-2 bg-surface-50/50">
        <button
          id="notes-tab-monthly"
          onClick={() => setActiveTab('monthly')}
          className={`flex-1 text-sm font-bold py-3 rounded-xl transition-all duration-300 ${activeTab === 'monthly'
              ? 'bg-white text-primary-600 shadow-md ring-1 ring-surface-100'
              : 'text-surface-400 hover:text-surface-600 hover:bg-white/50'
            }`}
        >
          📅 {monthName}
        </button>
        <button
          id="notes-tab-range"
          onClick={() => setActiveTab('range')}
          disabled={!hasSelection}
          className={`flex-1 text-sm font-bold py-3 rounded-xl transition-all duration-300 ${activeTab === 'range'
              ? 'bg-white text-primary-600 shadow-md ring-1 ring-surface-100'
              : hasSelection
                ? 'text-surface-400 hover:text-surface-600 hover:bg-white/50'
                : 'text-surface-300 cursor-not-allowed'
            }`}
        >
          📌 Selection
        </button>
      </div>

      {/* Notes content */}
      <div className="flex-1 px-4 py-3 overflow-hidden">
        {activeTab === 'monthly' ? (
          <div className="flex flex-col h-full animate-fade-in">
            <label className="text-sm text-surface-500 font-bold mb-2.5 flex items-center gap-1.5 px-1">
              <span>Monthly notes for</span>
              <span className="text-primary-600 bg-primary-50 px-2 py-0.5 rounded-md">{monthName} {currentYear}</span>
            </label>
            <textarea
              id="monthly-notes-input"
              ref={textareaRef}
              value={notes}
              onChange={(e) => handleNotesChange(e.target.value, 'monthly')}
              placeholder={`What's planned for ${monthName}?\nGoals, reminders, events...`}
              className="flex-1 w-full bg-surface-50/50 border-2 border-surface-100 rounded-2xl px-5 py-4 text-base text-surface-800 placeholder-surface-300 resize-none focus:outline-none focus:ring-4 focus:ring-primary-500/10 focus:border-primary-400 transition-all duration-300 leading-9 font-medium"
              style={{ minHeight: '160px' }}
            />
          </div>
        ) : (
          <div className="flex flex-col h-full animate-fade-in">
            {hasSelection ? (
              <>
                {isSingleDay && (
                  <div className="mb-4 p-4 bg-primary-50/50 rounded-2xl border-2 border-primary-100 animate-slide-up">
                    <label className="text-sm font-bold text-primary-700 mb-2 block flex items-center gap-2">
                      <span className="text-lg">✨</span> Special Event
                    </label>
                    <input
                      type="text"
                      value={currentEvent}
                      onChange={(e) => handleEventChange(e.target.value)}
                      placeholder="e.g. Friend's Birthday 🎂"
                      className="w-full bg-white border-2 border-primary-200 rounded-xl px-4 py-2.5 text-base font-bold text-primary-900 placeholder-primary-300 focus:outline-none focus:ring-4 focus:ring-primary-500/10 focus:border-primary-400 transition-all duration-300"
                    />
                  </div>
                )}

                <label className="text-sm text-surface-500 font-bold mb-3 flex items-center gap-1.5 px-1">
                  <span>{isSingleDay ? 'Notes for this Date' : 'Notes for this Range'}</span>
                  <span className="text-primary-600 bg-primary-50 px-2 py-0.5 rounded-md">{formatSelectionLabel()}</span>
                </label>
                <textarea
                  id="range-notes-input"
                  value={rangeNotes}
                  onChange={(e) => handleNotesChange(e.target.value, 'range')}
                  placeholder={isSingleDay ? "What's happening on this day?" : "Notes for these dates..."}
                  className="flex-1 w-full bg-surface-50/50 border-2 border-surface-100 rounded-2xl px-5 py-4 text-base text-surface-800 placeholder-surface-300 resize-none focus:outline-none focus:ring-4 focus:ring-primary-500/10 focus:border-primary-400 transition-all duration-300 leading-9 font-medium"
                  style={{ minHeight: '160px' }}
                />
              </>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center text-center py-8">
                <div className="w-16 h-16 rounded-3xl bg-surface-100 flex items-center justify-center mb-4">
                  <svg className="w-8 h-8 text-surface-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <p className="text-base font-bold text-surface-500">No date range selected</p>
                <p className="text-sm text-surface-400 mt-2 max-w-[200px] leading-relaxed">Click dates on calendar to select a range</p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Notes footer with stats */}
      <div className="px-4 py-3 border-t border-surface-100 bg-surface-50/30">
        <div className="flex items-center justify-between text-xs text-surface-300">
          <span>
            {activeTab === 'monthly'
              ? `${notes.length} characters`
              : hasSelection
                ? `${rangeNotes.length} characters`
                : '—'}
          </span>
          <span className="flex items-center gap-1">
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4" />
            </svg>
            Saved locally
          </span>
        </div>
      </div>
    </div>
  );
}
