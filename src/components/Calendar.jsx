import { useCalendar } from '../hooks/useCalendar';
import Header from './Header';
import HeroImage from './HeroImage';
import CalendarGrid from './CalendarGrid';
import NotesPanel from './NotesPanel';

export default function Calendar() {
  const {
    currentMonth,
    currentYear,
    calendarDays,
    navigateMonth,
    goToToday,
    handleDayClick,
    selectionStart,
    selectionEnd,
    isInRange,
    isRangeStart,
    isRangeEnd,
    notes,
    setNotes,
    rangeNotes,
    setRangeNotes,
    monthName,
    monthTheme,
    daysOfWeek,
    isFlipping,
    setCurrentYear,
    today,
    addEvent,
    customEvents,
  } = useCalendar();

  return (
    <div className="min-h-screen flex flex-col items-center justify-start px-2 py-6 sm:px-4 sm:py-8 relative z-0">
      
      {/* Wall Hook & String (Wall calendar touch) */}
      <div className="flex flex-col items-center mb-[-16px] z-10 drop-shadow-lg">
        {/* Nail */}
        <div className="w-4 h-4 rounded-full bg-slate-300 border-2 border-slate-500 shadow-[inset_0_-2px_4px_rgba(0,0,0,0.3),_0_2px_4px_rgba(0,0,0,0.5)] z-20" />
        {/* String */}
        <svg width="240" height="40" viewBox="0 0 240 40" className="opacity-70 -mt-2">
          <path d="M 0,40 Q 120,-15 240,40" fill="none" stroke="#475569" strokeWidth="2.5" />
        </svg>
      </div>

      <div className="w-full w-[96%] max-w-[1300px]">
        {/* Calendar card - wall calendar design */}
        <div className="bg-white rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.15)] overflow-hidden border-2 border-surface-200">
          
          {/* Spiral binding header (Static) */}
          <div className="relative z-20 bg-white drop-shadow-sm">
            <Header
              monthName={monthName}
              currentYear={currentYear}
              setCurrentYear={setCurrentYear}
              navigateMonth={navigateMonth}
              monthTheme={monthTheme}
              isFlipping={isFlipping}
            />
          </div>

          {/* Flippy Page wrapper (3D transition) */}
          <div 
            className="relative z-10 bg-white"
            style={{ 
              transformOrigin: 'top center',
              transform: isFlipping ? 'perspective(1500px) rotateX(90deg)' : 'perspective(1500px) rotateX(0deg)',
              opacity: isFlipping ? 0 : 1,
              transition: 'transform 0.6s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.5s ease-out'
            }}
          >
            {/* Hero gradient section */}
            <HeroImage
              monthName={monthName}
              currentYear={currentYear}
              monthTheme={monthTheme}
              isFlipping={false} // Transition handled by wrapper now
            />

            {/* Calendar body - Grid + Notes side by side on desktop */}
            <div className="flex flex-col lg:flex-row">
              {/* Calendar grid */}
              <div className="flex-1 min-w-0 border-r border-surface-100">
                <CalendarGrid
                  calendarDays={calendarDays}
                  daysOfWeek={daysOfWeek}
                  handleDayClick={handleDayClick}
                  isRangeStart={isRangeStart}
                  isRangeEnd={isRangeEnd}
                  isInRange={isInRange}
                  isFlipping={false} // Transition handled by wrapper now
                />
              </div>

              {/* Notes panel */}
            <div className="lg:w-72 xl:w-80 border-t lg:border-t-0 lg:border-l border-surface-100 bg-white">
              <NotesPanel
                notes={notes}
                setNotes={setNotes}
                rangeNotes={rangeNotes}
                setRangeNotes={setRangeNotes}
                selectionStart={selectionStart}
                selectionEnd={selectionEnd}
                monthName={monthName}
                currentYear={currentYear}
                addEvent={addEvent}
                customEvents={customEvents}
              />
            </div>
          </div>

          </div> {/* End flippy wrapper */}

          {/* Footer - Outside flippy wrapper for stability */}
          <div className="px-6 py-4 bg-surface-100/50 border-t border-surface-200 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-6 text-sm font-bold text-surface-700">
              <div className="flex items-center gap-2">
                <span className="w-3.5 h-3.5 rounded-full bg-accent-600/30 ring-2 ring-accent-500/40" />
                <span>Today</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3.5 h-3.5 rounded-full bg-gradient-to-br from-primary-600 to-primary-700 shadow-md" />
                <span>Selected</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3.5 h-3.5 rounded bg-primary-100 border-2 border-primary-300" />
                <span>Range</span>
              </div>
            </div>

            <button
              id="go-to-today-btn"
              onClick={goToToday}
              className="text-sm font-bold text-primary-700 bg-white border border-primary-200 hover:bg-primary-50 px-5 py-2 rounded-xl shadow-sm transition-all duration-300 hover:shadow-md active:scale-95 z-30"
            >
              Go to Today
            </button>
          </div> {/* End Footer */}
        </div> {/* End Calendar Card */}

        {/* Usage hint */}
        <p className="text-center text-sm font-semibold text-primary-800/60 mt-6 animate-slide-up" style={{ animationDelay: '600ms' }}>
          Click a date to start selection • Click another to set range • Third click resets
        </p>
      </div>
    </div>
  );
}
