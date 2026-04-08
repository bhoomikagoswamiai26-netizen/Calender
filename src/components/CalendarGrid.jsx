import DayCell from './DayCell';

export default function CalendarGrid({
  calendarDays,
  daysOfWeek,
  handleDayClick,
  isRangeStart,
  isRangeEnd,
  isInRange,
  isFlipping,
}) {
  return (
    <div className={`px-3 sm:px-5 md:px-6 py-4 transition-all duration-300 ${isFlipping ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'}`}>
      {/* Day of week headers */}
      <div className="grid grid-cols-7 gap-1 mb-2">
        {daysOfWeek.map((day, idx) => (
          <div
            key={day}
            className={`text-center text-sm sm:text-base font-bold tracking-widest uppercase py-3 ${
              idx >= 5 ? 'text-accent-700' : 'text-surface-700'
            }`}
          >
            {day}
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <div className="grid grid-cols-7 gap-1">
        {calendarDays.map((dayData, index) => (
          <DayCell
            key={dayData.dateStr}
            dayData={dayData}
            onClick={handleDayClick}
            isStart={isRangeStart(dayData.dateStr)}
            isEnd={isRangeEnd(dayData.dateStr)}
            isInRange={isInRange(dayData.dateStr)}
            animationDelay={index * 15}
          />
        ))}
      </div>

      {/* Selection info bar */}
      <SelectionInfo
        calendarDays={calendarDays}
        isRangeStart={isRangeStart}
        isRangeEnd={isRangeEnd}
        isInRange={isInRange}
      />
    </div>
  );
}

function SelectionInfo({ calendarDays, isRangeStart, isRangeEnd, isInRange }) {
  const startDay = calendarDays.find((d) => isRangeStart(d.dateStr));
  const endDay = calendarDays.find((d) => isRangeEnd(d.dateStr));
  const rangeCount = calendarDays.filter((d) => isInRange(d.dateStr)).length;

  if (!startDay) return null;

  const isRange = endDay && startDay.dateStr !== endDay.dateStr;

  return (
    <div className="mt-8 px-1 group animate-slide-up">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-5 bg-primary-50/50 rounded-2xl border-2 border-primary-100/50 shadow-sm transition-all duration-300 hover:shadow-md hover:bg-primary-50/80">
        {!isRange ? (
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center shadow-sm border border-primary-100">
              <span className="text-2xl">📅</span>
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] uppercase tracking-wider text-surface-400 font-bold">Selected Date</span>
              <span className="text-base font-bold text-surface-800 tracking-tight">
                {formatDisplayDate(startDay.date)}
              </span>
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-4 flex-1">
            <div className="flex flex-col">
              <span className="text-[10px] uppercase tracking-wider text-surface-400 font-bold">Start</span>
              <span className="text-sm font-bold text-surface-800">{formatDisplayDate(startDay.date)}</span>
            </div>

            <div className="text-surface-300 select-none px-2 text-xl">→</div>

            <div className="flex flex-col">
              <span className="text-[10px] uppercase tracking-wider text-surface-400 font-bold">End</span>
              <span className="text-sm font-bold text-surface-800">
                {formatDisplayDate(endDay.date)}
              </span>
            </div>
          </div>
        )}

        {isRange && (
          <div className="flex items-center gap-3 px-5 py-2.5 bg-white rounded-xl border-2 border-primary-200 shadow-sm">
            <span className="text-primary-600 font-black text-xl">{rangeCount}</span>
            <span className="text-xs font-bold text-surface-500 uppercase tracking-wide">Days</span>
          </div>
        )}
      </div>
    </div>
  );
}

function formatDisplayDate(date) {
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}
