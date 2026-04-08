export default function HeroImage({ monthName, currentYear, monthTheme, isFlipping }) {
  return (
    <div className={`relative overflow-hidden transition-all duration-500 ${isFlipping ? 'opacity-0 scale-[0.98]' : 'opacity-100 scale-100'}`}>
      {/* Container */}
      <div className={`relative h-48 sm:h-56 md:h-64 lg:h-72 xl:h-80 overflow-hidden bg-gradient-to-tr ${monthTheme.gradient}`}>
        {/* Subtle text readability gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent" />

        {/* Month + Year overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-white/70 text-sm sm:text-base font-medium tracking-widest uppercase mb-1">
                {currentYear}
              </p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white drop-shadow-lg">
                {monthName}
              </h2>
            </div>

            {/* Decorative calendar icon */}
            <div className="hidden sm:flex flex-col items-center bg-white/15 backdrop-blur-md rounded-xl px-4 py-3 border border-white/20">
              <span className="text-xs font-bold text-white/80 uppercase tracking-wider">
                {monthName.substring(0, 3)}
              </span>
              <span className="text-2xl font-bold text-white leading-none mt-1">
                {new Date().getMonth() === new Date(currentYear, getMonthIndex(monthName)).getMonth()
                  ? new Date().getDate()
                  : '—'}
              </span>
            </div>
          </div>
        </div>

        {/* Decorative wave divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1200 40" className="w-full h-6 sm:h-8" preserveAspectRatio="none">
            <path
              d="M0,20 Q150,0 300,20 T600,20 T900,20 T1200,20 L1200,40 L0,40 Z"
              fill="white"
              opacity="0.95"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}

function getMonthIndex(monthName) {
  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
  return months.indexOf(monthName);
}
