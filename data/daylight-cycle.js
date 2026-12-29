// User-requested Leonida daylight model.
// IMPORTANT: 23 December = 12h light / 12h dark is a working hypothesis,
// not a value verified from Rockstar's scripts. The 13.5h summer peak and
// 11.99h pre-anchor minimum are adjustable simulation parameters.
const DAY_MS = 86_400_000;

function utcDate(value) {
  const date = value instanceof Date ? value : new Date(`${value}T00:00:00.000Z`);
  if (Number.isNaN(date.getTime())) throw new TypeError("A valid date is required.");
  return new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));
}

function daysBetween(start, end) {
  return Math.round((end.getTime() - start.getTime()) / DAY_MS);
}

function interpolate(start, end, progress) {
  return start + (end - start) * Math.max(0, Math.min(1, progress));
}

export function getDaylightProfile(value, options = {}) {
  const date = utcDate(value);
  const peakDaylightHours = options.peakDaylightHours ?? 13.5;
  const preAnchorMinimumHours = options.preAnchorMinimumHours ?? 11.99;

  if (!(peakDaylightHours > 12 && peakDaylightHours < 24)) {
    throw new RangeError("peakDaylightHours must be greater than 12 and less than 24.");
  }
  if (!(preAnchorMinimumHours > 0 && preAnchorMinimumHours < 12)) {
    throw new RangeError("preAnchorMinimumHours must be greater than 0 and less than 12.");
  }

  const year = date.getUTCFullYear();
  const thisYearAnchor = new Date(Date.UTC(year, 11, 23));
  const isAnchorOrLaterInDecember = date.getTime() >= thisYearAnchor.getTime();
  const cycleYear = isAnchorOrLaterInDecember ? year : year - 1;
  const anchor = new Date(Date.UTC(cycleYear, 11, 23));
  const summerPeak = new Date(Date.UTC(cycleYear + 1, 5, 21));
  const preAnchorMinimum = new Date(Date.UTC(cycleYear + 1, 11, 22));

  let daylightHours;
  let trend;
  if (date.getTime() === anchor.getTime()) {
    daylightHours = 12;
    trend = "equal";
  } else if (date.getTime() < summerPeak.getTime()) {
    const span = daysBetween(anchor, summerPeak);
    const elapsed = daysBetween(anchor, date);
    daylightHours = interpolate(12, peakDaylightHours, elapsed / span);
    trend = "lengthening";
  } else if (date.getTime() === summerPeak.getTime()) {
    daylightHours = peakDaylightHours;
    trend = "peak";
  } else {
    const span = daysBetween(summerPeak, preAnchorMinimum);
    const elapsed = daysBetween(summerPeak, date);
    daylightHours = interpolate(peakDaylightHours, preAnchorMinimumHours, elapsed / span);
    trend = "shortening";
  }

  const darknessHours = 24 - daylightHours;
  return Object.freeze({
    date: date.toISOString().slice(0, 10),
    daylightHours,
    darknessHours,
    isEqualDayNight: Math.abs(daylightHours - 12) < 1e-9,
    trend,
    status: "USER_DEFINED_HYPOTHESIS",
    assumptions: Object.freeze({ equalDayNightDate: "12-23", peakDate: "06-21", peakDaylightHours, preAnchorMinimumHours })
  });
}

export function formatHoursMinutes(hours) {
  const totalMinutes = Math.round(hours * 60);
  const wholeHours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return `${wholeHours} h ${String(minutes).padStart(2, "0")} min`;
}
