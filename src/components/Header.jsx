import { useMemo, useState } from 'react';

export default function Header({ monthName, currentYear, setCurrentYear, navigateMonth, monthTheme, isFlipping }) {
  const [isYearPickerOpen, setIsYearPickerOpen] = useState(false);
  const spiralDots = useMemo(() => Array.from({ length: 15 }), []);

  const years = useMemo(() => {
    const startYear = 2020;
    return Array.from({ length: 12 }, (_, i) => startYear + i);
  }, []);

  return (
    <header className="relative">
      {/* Spiral binding */}
      <div className="flex justify-center items-center gap-3 py-3 bg-gradient-to-r from-surface-200 via-surface-100 to-surface-200 rounded-t-2xl">
        {spiralDots.map((_, i) => (
          <div key={i} className="spiral-dot" />
        ))}
      </div>

      {/* Navigation bar */}
      <div className="flex items-center justify-between px-6 py-4 bg-white/80 backdrop-blur-sm border-b border-surface-200/50">
        <button
          id="prev-month-btn"
          onClick={() => navigateMonth('prev')}
          className="group flex items-center gap-2 px-4 py-2.5 rounded-xl bg-surface-50 hover:bg-primary-50 border border-surface-200 hover:border-primary-300 transition-all duration-300 hover:shadow-md hover:shadow-primary-100/50 active:scale-95"
          aria-label="Previous month"
        >
          <svg
            className="w-4 h-4 text-surface-500 group-hover:text-primary-600 transition-colors duration-300 group-hover:-translate-x-0.5 transform"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
          </svg>
          <span className="text-sm font-medium text-surface-600 group-hover:text-primary-600 hidden sm:inline transition-colors duration-300">
            Prev
          </span>
        </button>

        <div className={`text-center relative transition-all duration-300 ${isFlipping ? 'opacity-0 -translate-y-2' : 'opacity-100 translate-y-0'}`}>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-display font-bold tracking-tight text-surface-800">
            {monthName}
          </h1>

          <button
            onClick={() => setIsYearPickerOpen(!isYearPickerOpen)}
            className="group flex items-center gap-1.5 mx-auto mt-0.5 px-2 py-0.5 rounded-full hover:bg-primary-50 transition-all duration-200"
          >
            <span className="text-sm sm:text-base font-medium text-surface-400 group-hover:text-primary-500 tracking-widest uppercase transition-colors">
              {currentYear}
            </span>
            <svg
              className={`w-3 h-3 text-surface-300 group-hover:text-primary-400 transition-transform duration-300 ${isYearPickerOpen ? 'rotate-180' : ''}`}
              fill="none" stroke="currentColor" viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          {/* Custom Year Picker Popover */}
          {isYearPickerOpen && (
            <>
              <div
                className="fixed inset-0 z-30"
                onClick={() => setIsYearPickerOpen(false)}
              />
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-48 bg-white rounded-2xl shadow-xl border border-surface-100 p-2 z-40 animate-slide-up origin-top">
                <div className="grid grid-cols-3 gap-1">
                  {years.map((year) => (
                    <button
                      key={year}
                      onClick={() => {
                        setCurrentYear(year);
                        setIsYearPickerOpen(false);
                      }}
                      className={`py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${year === currentYear
                          ? 'bg-primary-500 text-white shadow-lg shadow-primary-200'
                          : 'text-surface-600 hover:bg-primary-50 hover:text-primary-600'
                        }`}
                    >
                      {year}
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>

        <button
          id="next-month-btn"
          onClick={() => navigateMonth('next')}
          className="group flex items-center gap-2 px-4 py-2.5 rounded-xl bg-surface-50 hover:bg-primary-50 border border-surface-200 hover:border-primary-300 transition-all duration-300 hover:shadow-md hover:shadow-primary-100/50 active:scale-95"
          aria-label="Next month"
        >
          <span className="text-sm font-medium text-surface-600 group-hover:text-primary-600 hidden sm:inline transition-colors duration-300">
            Next
          </span>
          <svg
            className="w-4 h-4 text-surface-500 group-hover:text-primary-600 transition-colors duration-300 group-hover:translate-x-0.5 transform"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </header>
  );
}
