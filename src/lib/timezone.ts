export const DEFAULT_TIMEZONE = 'Asia/Kolkata';
export const TIMEZONE_STORAGE_KEY = 'knotfolio_tz';

export interface TimeZoneOption {
  iana: string;
  label: string;
  keywords: string;
}

const CURATED_ALIASES: TimeZoneOption[] = [
  { iana: 'Asia/Kolkata', label: 'India · Kolkata', keywords: 'india ist delhi mumbai bangalore bengaluru chennai hyderabad pune jaipur kolkata' },
  { iana: 'America/New_York', label: 'US East · New York', keywords: 'usa us america est edt new york boston washington miami atlanta' },
  { iana: 'America/Chicago', label: 'US Central · Chicago', keywords: 'usa us america cst cdt chicago dallas houston austin' },
  { iana: 'America/Los_Angeles', label: 'US West · Los Angeles', keywords: 'usa us america pst pdt california san francisco bay area silicon valley seattle los angeles' },
  { iana: 'Europe/London', label: 'UK · London', keywords: 'uk united kingdom britain england gmt bst london manchester' },
  { iana: 'Europe/Berlin', label: 'Germany · Berlin', keywords: 'germany cet cest berlin munich frankfurt europe' },
  { iana: 'Europe/Paris', label: 'France · Paris', keywords: 'france cet cest paris europe' },
  { iana: 'Asia/Dubai', label: 'UAE · Dubai', keywords: 'uae dubai abu dhabi gulf gst' },
  { iana: 'Asia/Singapore', label: 'Singapore', keywords: 'singapore sgt' },
  { iana: 'Asia/Tokyo', label: 'Japan · Tokyo', keywords: 'japan jst tokyo osaka kyoto' },
  { iana: 'Asia/Seoul', label: 'South Korea · Seoul', keywords: 'korea south korea kst seoul' },
  { iana: 'Asia/Shanghai', label: 'China · Shanghai', keywords: 'china beijing shanghai shenzhen cst' },
  { iana: 'Australia/Sydney', label: 'Australia · Sydney', keywords: 'australia sydney melbourne aest aedt' },
  { iana: 'America/Toronto', label: 'Canada · Toronto', keywords: 'canada toronto montreal ottawa est' },
  { iana: 'America/Vancouver', label: 'Canada · Vancouver', keywords: 'canada vancouver pst' },
  { iana: 'America/Sao_Paulo', label: 'Brazil · Sao Paulo', keywords: 'brazil sao paulo rio brt' },
  { iana: 'Asia/Kathmandu', label: 'Nepal · Kathmandu', keywords: 'nepal kathmandu npt' },
  { iana: 'Asia/Karachi', label: 'Pakistan · Karachi', keywords: 'pakistan karachi lahore islamabad pkt' },
  { iana: 'Asia/Colombo', label: 'Sri Lanka · Colombo', keywords: 'sri lanka colombo' },
  { iana: 'Pacific/Auckland', label: 'New Zealand · Auckland', keywords: 'new zealand auckland nzst' },
];

export function isValidTimeZone(tz: string): boolean {
  try {
    Intl.DateTimeFormat(undefined, { timeZone: tz });
    return true;
  } catch {
    return false;
  }
}

/**
 * Matches HeroIndiaSunLayer's solar window (05:30 -> 19:00 local time in the selected timezone).
 */
export function isNightInTimeZone(
  timeZone: string = DEFAULT_TIMEZONE,
  now: Date = new Date()
): boolean {
  const safeTz = isValidTimeZone(timeZone) ? timeZone : DEFAULT_TIMEZONE;
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: safeTz,
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(now);

  const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? '10') % 24;
  const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? '0');
  const h = hour + minute / 60;
  return h < 5.5 || h >= 19.0;
}

export function formatTimeZoneSummary(
  timeZone: string = DEFAULT_TIMEZONE,
  now: Date = new Date()
): string {
  const safeTz = isValidTimeZone(timeZone) ? timeZone : DEFAULT_TIMEZONE;
  if (safeTz === 'Asia/Kolkata') {
    return 'IST · Asia/Kolkata (UTC+05:30)';
  }

  let shortName = '';
  let offset = '';
  try {
    const shortParts = new Intl.DateTimeFormat('en-US', {
      timeZone: safeTz,
      timeZoneName: 'short',
    }).formatToParts(now);
    shortName = shortParts.find((p) => p.type === 'timeZoneName')?.value ?? '';

    const offsetParts = new Intl.DateTimeFormat('en-US', {
      timeZone: safeTz,
      timeZoneName: 'shortOffset',
    }).formatToParts(now);
    offset = (offsetParts.find((p) => p.type === 'timeZoneName')?.value ?? '').replace('GMT', 'UTC');
  } catch {
    // Fallback to IANA name only
  }

  const city = safeTz.replace(/_/g, ' ');
  if (shortName && offset && shortName !== offset && !shortName.startsWith('GMT')) {
    return `${shortName} · ${city} (${offset})`;
  }
  return offset ? `${city} (${offset})` : city;
}

let cachedAllZones: TimeZoneOption[] | null = null;

function getAllTimeZoneOptions(): TimeZoneOption[] {
  if (cachedAllZones) return cachedAllZones;

  const curatedByIana = new Map<string, TimeZoneOption>();
  for (const item of CURATED_ALIASES) {
    curatedByIana.set(item.iana, item);
  }

  let supported: string[] = [];
  try {
    const intlWithZones = Intl as typeof Intl & {
      supportedValuesOf?: (key: string) => string[];
    };
    if (typeof intlWithZones.supportedValuesOf === 'function') {
      supported = intlWithZones.supportedValuesOf('timeZone');
    }
  } catch {
    supported = [];
  }

  const list: TimeZoneOption[] = [...CURATED_ALIASES];
  for (const iana of supported) {
    if (curatedByIana.has(iana)) continue;
    const readable = iana.replace(/_/g, ' ');
    const parts = readable.split('/');
    const city = parts[parts.length - 1] ?? readable;
    const region = parts[0] ?? '';
    list.push({
      iana,
      label: `${city} · ${region}`,
      keywords: `${readable.toLowerCase()} ${city.toLowerCase()} ${region.toLowerCase()}`,
    });
  }

  cachedAllZones = list;
  return list;
}

export function searchTimeZones(query: string, limit = 3): TimeZoneOption[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];

  const all = getAllTimeZoneOptions();
  const startsWithMatches: TimeZoneOption[] = [];
  const includesMatches: TimeZoneOption[] = [];

  for (const opt of all) {
    const labelLow = opt.label.toLowerCase();
    const ianaLow = opt.iana.toLowerCase();
    if (labelLow.startsWith(q) || opt.keywords.startsWith(q)) {
      startsWithMatches.push(opt);
    } else if (labelLow.includes(q) || ianaLow.includes(q) || opt.keywords.includes(q)) {
      includesMatches.push(opt);
    }
    if (startsWithMatches.length >= limit) break;
  }

  return [...startsWithMatches, ...includesMatches].slice(0, limit);
}

// Lightweight client-side store so Hero, BrandMark, RightDotRail, and CursorTrail stay in sync
const listeners = new Set<() => void>();
let currentTimeZone = DEFAULT_TIMEZONE;
let initialized = false;

export function syncHeroModeAttribute(tz: string): void {
  if (typeof document === 'undefined') return;
  document.documentElement.dataset.heroMode = isNightInTimeZone(tz) ? 'night' : 'day';
}

export function getActiveTimeZone(): string {
  if (typeof window !== 'undefined' && !initialized) {
    initialized = true;
    try {
      const saved = window.localStorage.getItem(TIMEZONE_STORAGE_KEY);
      if (saved && isValidTimeZone(saved)) {
        currentTimeZone = saved;
      }
    } catch {
      // Ignore storage access errors in private browsing
    }
  }
  return currentTimeZone;
}

export function setActiveTimeZone(nextTz: string): void {
  const safeTz = isValidTimeZone(nextTz) ? nextTz : DEFAULT_TIMEZONE;
  currentTimeZone = safeTz;
  initialized = true;
  if (typeof window !== 'undefined') {
    try {
      if (safeTz === DEFAULT_TIMEZONE) {
        window.localStorage.removeItem(TIMEZONE_STORAGE_KEY);
      } else {
        window.localStorage.setItem(TIMEZONE_STORAGE_KEY, safeTz);
      }
    } catch {
      // Ignore storage errors
    }
  }
  syncHeroModeAttribute(safeTz);
  listeners.forEach((cb) => cb());
}

export function subscribeTimeZone(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
