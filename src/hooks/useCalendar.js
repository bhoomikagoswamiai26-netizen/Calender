import { useState, useEffect, useMemo, useCallback } from 'react';

const DAYS_OF_WEEK = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

const MONTH_THEMES = [
  { gradient: 'from-[#BDD8E9] to-[#7BBDE8]', accent: '#4E8EA2' },    // Jan
  { gradient: 'from-[#7BBDE8] to-[#6EA2B3]', accent: '#0A4174' },    // Feb
  { gradient: 'from-[#6EA2B3] to-[#4E8EA2]', accent: '#001D39' },    // Mar
  { gradient: 'from-[#4E8EA2] to-[#49769F]', accent: '#BDD8E9' },    // Apr
  { gradient: 'from-[#49769F] to-[#0A4174]', accent: '#7BBDE8' },    // May
  { gradient: 'from-[#0A4174] to-[#001D39]', accent: '#6EA2B3' },    // Jun
  { gradient: 'from-[#001D39] to-[#49769F]', accent: '#BDD8E9' },    // Jul
  { gradient: 'from-[#49769F] to-[#6EA2B3]', accent: '#001D39' },    // Aug
  { gradient: 'from-[#6EA2B3] to-[#BDD8E9]', accent: '#0A4174' },    // Sep
  { gradient: 'from-[#7BBDE8] to-[#4E8EA2]', accent: '#001D39' },    // Oct
  { gradient: 'from-[#BDD8E9] to-[#49769F]', accent: '#0A4174' },    // Nov
  { gradient: 'from-[#4E8EA2] to-[#0A4174]', accent: '#7BBDE8' },    // Dec
];

// Common holidays (US-centric, can be expanded)
const HOLIDAYS = {
  '1-1': '🎆 New Year',
  '2-14': '💕 Valentine\'s',
  '3-17': '☘️ St. Patrick\'s',
  '7-4': '🇺🇸 Independence',
  '10-31': '🎃 Halloween',
  '12-25': '🎄 Christmas',
  '12-31': '🎊 New Year\'s Eve',
};

function getStorageKey(month, year) {
  return `wall-calendar-notes-${year}-${month}`;
}

function getRangeStorageKey(month, year) {
  return `wall-calendar-range-notes-${year}-${month}`;
}

export function useCalendar() {
  const today = useMemo(() => new Date(), []);
  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [currentYear, setCurrentYear] = useState(today.getFullYear());
  const [selectionStart, setSelectionStart] = useState(null);
  const [selectionEnd, setSelectionEnd] = useState(null);
  const [clickCount, setClickCount] = useState(0);
  const [notes, setNotes] = useState('');
  const [rangeNotes, setRangeNotes] = useState('');
  const [isFlipping, setIsFlipping] = useState(false);
  const [customEvents, setCustomEvents] = useState({});

  // Load custom events
  useEffect(() => {
    const savedEvents = localStorage.getItem('wall-calendar-custom-events');
    if (savedEvents) {
      try {
        setCustomEvents(JSON.parse(savedEvents));
      } catch (e) {
        console.error('Error loading events', e);
      }
    }
  }, []);

  // Save custom events
  useEffect(() => {
    localStorage.setItem('wall-calendar-custom-events', JSON.stringify(customEvents));
  }, [customEvents]);

  const addEvent = useCallback((dateStr, eventText) => {
    setCustomEvents(prev => {
      const newEvents = { ...prev };
      if (eventText) {
        newEvents[dateStr] = eventText;
      } else {
        delete newEvents[dateStr];
      }
      return newEvents;
    });
  }, []);

  // Load notes from localStorage
  useEffect(() => {
    const savedNotes = localStorage.getItem(getStorageKey(currentMonth, currentYear));
    setNotes(savedNotes || '');
  }, [currentMonth, currentYear]);

  // Load range notes
  useEffect(() => {
    if (selectionStart && selectionEnd) {
      const key = `range-${selectionStart}-${selectionEnd}`;
      const savedRangeNotes = localStorage.getItem(key);
      setRangeNotes(savedRangeNotes || '');
    } else {
      setRangeNotes('');
    }
  }, [selectionStart, selectionEnd]);

  // Save notes to localStorage
  useEffect(() => {
    const key = getStorageKey(currentMonth, currentYear);
    if (notes) {
      localStorage.setItem(key, notes);
    } else {
      localStorage.removeItem(key);
    }
  }, [notes, currentMonth, currentYear]);

  // Save range notes
  useEffect(() => {
    if (selectionStart && selectionEnd && rangeNotes) {
      const key = `range-${selectionStart}-${selectionEnd}`;
      localStorage.setItem(key, rangeNotes);
    }
  }, [rangeNotes, selectionStart, selectionEnd]);

  // Generate calendar days
  const calendarDays = useMemo(() => {
    const firstDay = new Date(currentYear, currentMonth, 1);
    const lastDay = new Date(currentYear, currentMonth + 1, 0);
    const daysInMonth = lastDay.getDate();

    // Monday=0, Sunday=6
    let startDayOfWeek = firstDay.getDay() - 1;
    if (startDayOfWeek < 0) startDayOfWeek = 6;

    const days = [];

    // Previous month filler days
    const prevMonthLastDay = new Date(currentYear, currentMonth, 0).getDate();
    for (let i = startDayOfWeek - 1; i >= 0; i--) {
      days.push({
        day: prevMonthLastDay - i,
        isCurrentMonth: false,
        isPrevMonth: true,
        isNextMonth: false,
        date: new Date(currentYear, currentMonth - 1, prevMonthLastDay - i),
        dateStr: formatDate(new Date(currentYear, currentMonth - 1, prevMonthLastDay - i)),
      });
    }

    // Current month days
    for (let d = 1; d <= daysInMonth; d++) {
      const date = new Date(currentYear, currentMonth, d);
      const monthKey = `${currentMonth + 1}-${d}`;
      days.push({
        day: d,
        isCurrentMonth: true,
        isPrevMonth: false,
        isNextMonth: false,
        isToday:
          d === today.getDate() &&
          currentMonth === today.getMonth() &&
          currentYear === today.getFullYear(),
        date,
        dateStr: formatDate(date),
        holiday: HOLIDAYS[monthKey] || null,
        customEvent: customEvents[formatDate(date)] || null,
      });
    }

    // Next month filler days
    const remaining = 42 - days.length; // 6 rows * 7 cols
    for (let d = 1; d <= remaining; d++) {
      days.push({
        day: d,
        isCurrentMonth: false,
        isPrevMonth: false,
        isNextMonth: true,
        date: new Date(currentYear, currentMonth + 1, d),
        dateStr: formatDate(new Date(currentYear, currentMonth + 1, d)),
      });
    }

    return days;
  }, [currentMonth, currentYear]);

  const navigateMonth = useCallback((direction) => {
    setIsFlipping(true);
    setSelectionStart(null);
    setSelectionEnd(null);
    setClickCount(0);

    setTimeout(() => {
      if (direction === 'next') {
        if (currentMonth === 11) {
          setCurrentMonth(0);
          setCurrentYear((y) => y + 1);
        } else {
          setCurrentMonth((m) => m + 1);
        }
      } else {
        if (currentMonth === 0) {
          setCurrentMonth(11);
          setCurrentYear((y) => y - 1);
        } else {
          setCurrentMonth((m) => m - 1);
        }
      }
      setTimeout(() => setIsFlipping(false), 50);
    }, 500);
  }, [currentMonth]);

  const handleDayClick = useCallback((dateStr) => {
    if (clickCount === 0) {
      setSelectionStart(dateStr);
      setSelectionEnd(null);
      setClickCount(1);
    } else if (clickCount === 1) {
      // If same date, set both start and end to same
      if (dateStr === selectionStart) {
        setSelectionEnd(dateStr);
        setClickCount(2);
      } else {
        // Ensure start is before end
        const startDate = new Date(selectionStart);
        const endDate = new Date(dateStr);
        if (endDate < startDate) {
          setSelectionStart(dateStr);
          setSelectionEnd(selectionStart);
        } else {
          setSelectionEnd(dateStr);
        }
        setClickCount(2);
      }
    } else {
      // Third click resets
      setSelectionStart(dateStr);
      setSelectionEnd(null);
      setClickCount(1);
    }
  }, [clickCount, selectionStart]);

  const isInRange = useCallback((dateStr) => {
    if (!selectionStart || !selectionEnd) return false;
    const date = new Date(dateStr);
    const start = new Date(selectionStart);
    const end = new Date(selectionEnd);
    return date >= start && date <= end;
  }, [selectionStart, selectionEnd]);

  const isRangeStart = useCallback((dateStr) => {
    return dateStr === selectionStart;
  }, [selectionStart]);

  const isRangeEnd = useCallback((dateStr) => {
    return dateStr === selectionEnd;
  }, [selectionEnd]);

  const goToToday = useCallback(() => {
    // Reset selection always
    setSelectionStart(null);
    setSelectionEnd(null);
    setClickCount(0);

    const targetMonth = today.getMonth();
    const targetYear = today.getFullYear();

    if (currentMonth !== targetMonth || currentYear !== targetYear) {
      setIsFlipping(true);
      setTimeout(() => {
        setCurrentMonth(targetMonth);
        setCurrentYear(targetYear);
        setTimeout(() => setIsFlipping(false), 100);
      }, 350);
    }
  }, [currentMonth, currentYear, today]);

  return {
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
    monthName: MONTH_NAMES[currentMonth],
    monthTheme: MONTH_THEMES[currentMonth],
    daysOfWeek: DAYS_OF_WEEK,
    isFlipping,
    setCurrentYear,
    today,
    customEvents,
    addEvent,
  };
}

function formatDate(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

export { MONTH_NAMES, DAYS_OF_WEEK, MONTH_THEMES, HOLIDAYS };
