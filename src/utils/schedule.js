const WEEKDAYS_SHORT = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
const MONTHS_SHORT = [
  'Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun',
  'Jul', 'Ago', 'Set', 'Oct', 'Nov', 'Dic',
];

/**
 * Devuelve los próximos `count` días hábiles (lunes a viernes) a partir de mañana.
 */
export function getUpcomingBusinessDays(count = 6) {
  const days = [];
  const cursor = new Date();
  cursor.setHours(0, 0, 0, 0);
  cursor.setDate(cursor.getDate() + 1);

  while (days.length < count) {
    const dayOfWeek = cursor.getDay();
    if (dayOfWeek !== 0 && dayOfWeek !== 6) {
      const year = cursor.getFullYear();
      const month = String(cursor.getMonth() + 1).padStart(2, '0');
      const day = String(cursor.getDate()).padStart(2, '0');
      const iso = `${year}-${month}-${day}`;

      days.push({
        iso,
        weekday: WEEKDAYS_SHORT[dayOfWeek],
        dayNumber: cursor.getDate(),
        month: MONTHS_SHORT[cursor.getMonth()],
        label: `${WEEKDAYS_SHORT[dayOfWeek]} ${cursor.getDate()} ${MONTHS_SHORT[cursor.getMonth()]}`,
      });
    }
    cursor.setDate(cursor.getDate() + 1);
  }

  return days;
}

export const TIME_SLOTS = {
  morning: [
    { label: '09:30 AM', time24: '09:30' },
    { label: '11:00 AM', time24: '11:00' },
  ],
  afternoon: [
    { label: '03:00 PM', time24: '15:00' },
    { label: '04:30 PM', time24: '16:30' },
  ],
};
