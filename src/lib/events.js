// Event dates follow the program's local calendar, including daylight saving time.
export function pacificToday(now = new Date()) {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Los_Angeles', year: 'numeric', month: '2-digit', day: '2-digit',
  }).format(now);
}

export function isUpcoming(date, today = pacificToday()) {
  return date >= today;
}
