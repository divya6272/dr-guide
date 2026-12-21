/**
 * session.js — works out the next weekly session in Indian Standard Time,
 * so the page always shows a real date instead of just "every Sunday".
 */

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

function istParts(date) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric', month: 'numeric', day: 'numeric',
    hour: 'numeric', minute: 'numeric', weekday: 'short', hourCycle: 'h23',
  }).formatToParts(date);
  const get = (type) => parts.find((p) => p.type === type).value;
  return {
    year: Number(get('year')),
    month: Number(get('month')),
    day: Number(get('day')),
    hour: Number(get('hour')),
    minute: Number(get('minute')),
    weekday: WEEKDAYS.indexOf(get('weekday')),
  };
}

/**
 * @param {Date} now
 * @param {{weekday:number,startHour:number,startMinute:number,durationMin:number}} session
 * @returns {{year:number,month:number,day:number,isToday:boolean,isLive:boolean}}
 *   `month` is 1-12. The date is the session day in IST.
 */
export function nextSession(now, { weekday, startHour, startMinute = 0, durationMin }) {
  const t = istParts(now);
  const nowMin = t.hour * 60 + t.minute;
  const startMin = startHour * 60 + startMinute;
  const endMin = startMin + durationMin;

  let ahead = (weekday - t.weekday + 7) % 7;
  if (ahead === 0 && nowMin >= endMin) ahead = 7;

  const d = new Date(Date.UTC(t.year, t.month - 1, t.day + ahead));
  return {
    year: d.getUTCFullYear(),
    month: d.getUTCMonth() + 1,
    day: d.getUTCDate(),
    isToday: ahead === 0,
    isLive: ahead === 0 && nowMin >= startMin && nowMin < endMin,
  };
}
