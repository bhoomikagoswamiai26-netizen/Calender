import { useMemo } from 'react';

export default function DayCell({
  dayData,
  onClick,
  isStart,
  isEnd,
  isInRange,
  animationDelay,
}) {
  const { day, isCurrentMonth, isToday, holiday, dateStr, customEvent, isHidden } = dayData;

  if (isHidden) {
    return <div className="aspect-square w-full" />;
  }

  const cellClasses = useMemo(() => {
    const base = [
      'relative group flex flex-col items-center justify-center',
      'h-10 sm:h-12 md:h-14 aspect-square mx-auto rounded-xl',
      'transition-all duration-300 ease-out cursor-pointer',
      'day-cell',
    ];

    if (!isCurrentMonth) {
      base.push('text-surface-400 hover:text-surface-500 hover:bg-surface-50');
    } else if (isStart || isEnd) {
      base.push(
        'bg-gradient-to-br from-primary-500 to-primary-600',
        'text-white font-bold shadow-lg shadow-primary-200/50',
        'ring-2 ring-primary-300 ring-offset-2 ring-offset-white',
        'hover:shadow-xl hover:shadow-primary-300/60 hover:scale-105',
        'range-glow'
      );
    } else if (isInRange) {
      base.push(
        'bg-primary-50 text-primary-700 font-semibold',
        'hover:bg-primary-100'
      );
    } else if (isToday) {
      base.push(
        'bg-accent-500/10 text-accent-600 font-bold',
        'ring-2 ring-accent-400/40 ring-offset-1 ring-offset-white',
        'hover:bg-accent-500/20 hover:ring-accent-400/60'
      );
    } else {
      base.push(
        'text-surface-700 hover:bg-primary-50 hover:text-primary-600',
        'hover:shadow-sm hover:scale-[1.02]'
      );
      if (customEvent) {
        base.push('ring-2 ring-yellow-400/50 bg-yellow-50/30');
      }
    }

    return base.join(' ');
  }, [isCurrentMonth, isStart, isEnd, isInRange, isToday]);

  // Range connector bars
  const showLeftConnector = isInRange && !isStart;
  const showRightConnector = isInRange && !isEnd;

  return (
    <div className="relative">
      {/* Range background connectors */}
      {showLeftConnector && (
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1/2 h-8 bg-primary-50 -z-10" />
      )}
      {showRightConnector && (
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1/2 h-8 bg-primary-50 -z-10" />
      )}
      {isStart && isInRange && !isEnd && (
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1/2 h-8 bg-primary-50 -z-10 rounded-l-xl" />
      )}
      {isEnd && isInRange && !isStart && (
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1/2 h-8 bg-primary-50 -z-10 rounded-r-xl" />
      )}

      <button
        id={`day-${dateStr}`}
        className={cellClasses}
        style={{ animationDelay: `${animationDelay}ms` }}
        onClick={() => onClick(dateStr)}
        aria-label={`${day} ${isToday ? '(Today)' : ''}`}
      >
        <span className="text-base sm:text-lg font-bold leading-none z-10">{day}</span>

        {/* Today dot indicator */}
        {isToday && !isStart && !isEnd && (
          <span className="absolute bottom-1 w-1 h-1 rounded-full bg-accent-500" />
        )}

        {/* Holiday indicator */}
        {holiday && (
          <div
            className="absolute -top-2.5 -right-2 flex items-center justify-center w-7 h-7 rounded-full bg-white shadow-md border border-surface-200 group-hover:scale-125 transition-all duration-300 z-20"
            title={holiday}
          >
            <span className="text-sm sm:text-base leading-none drop-shadow-sm">
              {holiday.split(' ')[0]}
            </span>
          </div>
        )}

        {/* Custom Event indicator */}
        {customEvent && (
          <div
            className="absolute -top-1.5 -left-1.5 flex items-center justify-center w-6 h-6 rounded-lg bg-gradient-to-br from-yellow-300 to-yellow-500 shadow-sm border border-yellow-200 animate-bounce-slow z-20"
            title={`Event: ${customEvent}`}
          >
            <span className="text-[12px] leading-none drop-shadow-sm">⭐</span>
          </div>
        )}

        {/* Hover tooltip for selection */}
        <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 px-2 py-1 bg-surface-800 text-white text-[10px] rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-20 shadow-lg">
          {customEvent ? `⭐ ${customEvent}` : isStart ? 'Start' : isEnd ? 'End' : isToday ? 'Today' : 'Click to select'}
        </div>
      </button>
    </div>
  );
}
