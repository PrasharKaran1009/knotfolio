export const DEFAULT_TIMEZONE = 'Asia/Kolkata';

export interface TimeZoneOption {
  iana: string;
  label: string;
  offset: string;
  keywords: string;
}

/**
 * Country & common city/region aliases layered on top of browser-native
 * `Intl.supportedValuesOf('timeZone')` (~400+ official IANA zones) so visitors can
 * search by country name (e.g. "Italy", "Thailand", "Egypt"), city, or IANA ID.
 */
const COUNTRY_ALIASES: Record<string, { country: string; extra?: string }> = {
  // Asia
  'Asia/Kolkata': { country: 'India', extra: 'ist delhi mumbai bangalore bengaluru chennai hyderabad pune jaipur' },
  'Asia/Tokyo': { country: 'Japan', extra: 'jst osaka kyoto' },
  'Asia/Seoul': { country: 'South Korea', extra: 'kst korea busan' },
  'Asia/Shanghai': { country: 'China', extra: 'beijing shenzhen guangzhou' },
  'Asia/Hong_Kong': { country: 'Hong Kong', extra: 'hkt' },
  'Asia/Taipei': { country: 'Taiwan', extra: 'taiwan' },
  'Asia/Singapore': { country: 'Singapore', extra: 'sgt' },
  'Asia/Dubai': { country: 'UAE', extra: 'united arab emirates abu dhabi gulf gst' },
  'Asia/Riyadh': { country: 'Saudi Arabia', extra: 'ksa jeddah mecca' },
  'Asia/Qatar': { country: 'Qatar', extra: 'doha' },
  'Asia/Kuwait': { country: 'Kuwait' },
  'Asia/Jerusalem': { country: 'Israel', extra: 'tel aviv' },
  'Asia/Bangkok': { country: 'Thailand', extra: 'phuket chiang mai' },
  'Asia/Jakarta': { country: 'Indonesia', extra: 'bali surabaya' },
  'Asia/Makassar': { country: 'Indonesia', extra: 'bali' },
  'Asia/Manila': { country: 'Philippines', extra: 'cebu' },
  'Asia/Kuala_Lumpur': { country: 'Malaysia', extra: 'kl penang' },
  'Asia/Ho_Chi_Minh': { country: 'Vietnam', extra: 'saigon hanoi' },
  'Asia/Dhaka': { country: 'Bangladesh', extra: 'bst' },
  'Asia/Kathmandu': { country: 'Nepal', extra: 'npt' },
  'Asia/Karachi': { country: 'Pakistan', extra: 'lahore islamabad pkt' },
  'Asia/Colombo': { country: 'Sri Lanka' },
  'Asia/Tashkent': { country: 'Uzbekistan' },
  'Asia/Almaty': { country: 'Kazakhstan' },
  'Asia/Tehran': { country: 'Iran' },
  'Asia/Baghdad': { country: 'Iraq' },
  'Asia/Kabul': { country: 'Afghanistan' },
  // Europe
  'Europe/London': { country: 'UK', extra: 'united kingdom britain england scotland gmt bst manchester' },
  'Europe/Dublin': { country: 'Ireland' },
  'Europe/Paris': { country: 'France', extra: 'lyon marseille cet cest' },
  'Europe/Berlin': { country: 'Germany', extra: 'munich frankfurt hamburg cet cest' },
  'Europe/Rome': { country: 'Italy', extra: 'milan venice florence' },
  'Europe/Madrid': { country: 'Spain', extra: 'barcelona valencia' },
  'Europe/Lisbon': { country: 'Portugal', extra: 'porto' },
  'Europe/Amsterdam': { country: 'Netherlands', extra: 'holland rotterdam' },
  'Europe/Brussels': { country: 'Belgium' },
  'Europe/Zurich': { country: 'Switzerland', extra: 'geneva' },
  'Europe/Vienna': { country: 'Austria' },
  'Europe/Stockholm': { country: 'Sweden' },
  'Europe/Oslo': { country: 'Norway' },
  'Europe/Copenhagen': { country: 'Denmark' },
  'Europe/Helsinki': { country: 'Finland' },
  'Europe/Warsaw': { country: 'Poland' },
  'Europe/Prague': { country: 'Czechia', extra: 'czech republic' },
  'Europe/Athens': { country: 'Greece' },
  'Europe/Istanbul': { country: 'Turkey', extra: 'ankara' },
  'Europe/Moscow': { country: 'Russia', extra: 'saint petersburg msk' },
  'Europe/Kyiv': { country: 'Ukraine', extra: 'kiev' },
  // Americas
  'America/New_York': { country: 'USA', extra: 'us america east est edt boston washington miami atlanta ny nyc' },
  'America/Chicago': { country: 'USA', extra: 'us america central cst cdt dallas houston austin' },
  'America/Denver': { country: 'USA', extra: 'us america mountain mst mdt colorado utah' },
  'America/Phoenix': { country: 'USA', extra: 'us america arizona mst' },
  'America/Los_Angeles': { country: 'USA', extra: 'us america west pst pdt california san francisco bay area silicon valley seattle la' },
  'America/Anchorage': { country: 'USA', extra: 'us america alaska akst' },
  'Pacific/Honolulu': { country: 'USA', extra: 'us america hawaii hst' },
  'America/Toronto': { country: 'Canada', extra: 'montreal ottawa est' },
  'America/Vancouver': { country: 'Canada', extra: 'pst' },
  'America/Halifax': { country: 'Canada', extra: 'atlantic ast' },
  'America/Edmonton': { country: 'Canada', extra: 'calgary' },
  'America/Mexico_City': { country: 'Mexico', extra: 'guadalajara monterrey' },
  'America/Sao_Paulo': { country: 'Brazil', extra: 'rio de janeiro brt' },
  'America/Argentina/Buenos_Aires': { country: 'Argentina', extra: 'buenos aires' },
  'America/Bogota': { country: 'Colombia' },
  'America/Lima': { country: 'Peru' },
  'America/Santiago': { country: 'Chile' },
  // Africa
  'Africa/Cairo': { country: 'Egypt', extra: 'alexandria' },
  'Africa/Johannesburg': { country: 'South Africa', extra: 'cape town sast' },
  'Africa/Nairobi': { country: 'Kenya', extra: 'eat' },
  'Africa/Lagos': { country: 'Nigeria', extra: 'wat' },
  'Africa/Casablanca': { country: 'Morocco' },
  'Africa/Addis_Ababa': { country: 'Ethiopia' },
  // Oceania / Pacific
  'Australia/Sydney': { country: 'Australia', extra: 'canberra aest aedt' },
  'Australia/Melbourne': { country: 'Australia', extra: 'aest aedt' },
  'Australia/Brisbane': { country: 'Australia' },
  'Australia/Perth': { country: 'Australia', extra: 'awst' },
  'Pacific/Auckland': { country: 'New Zealand', extra: 'wellington nzst' },
  'Pacific/Fiji': { country: 'Fiji', extra: 'suva' },
};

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

export function getUtcOffsetLabel(timeZone: string, now: Date = new Date()): string {
  try {
    const offsetParts = new Intl.DateTimeFormat('en-US', {
      timeZone,
      timeZoneName: 'shortOffset',
    }).formatToParts(now);
    const raw = offsetParts.find((p) => p.type === 'timeZoneName')?.value ?? '';
    return raw ? raw.replace('GMT', 'UTC') : 'UTC';
  } catch {
    return '';
  }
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
  const offset = getUtcOffsetLabel(safeTz, now);
  try {
    const shortParts = new Intl.DateTimeFormat('en-US', {
      timeZone: safeTz,
      timeZoneName: 'short',
    }).formatToParts(now);
    shortName = shortParts.find((p) => p.type === 'timeZoneName')?.value ?? '';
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

  // Fallback to curated keys only if browser lacks Intl.supportedValuesOf
  const zoneIds = supported.length > 0 ? supported : Object.keys(COUNTRY_ALIASES);
  const now = new Date();

  cachedAllZones = zoneIds.map((iana) => {
    const readable = iana.replace(/_/g, ' ');
    const segments = readable.split('/');
    const city = segments[segments.length - 1] ?? readable;
    const region = segments[0] ?? '';
    const alias = COUNTRY_ALIASES[iana];
    const countryOrRegion = alias?.country ?? region;
    const label = city === countryOrRegion ? city : `${city} · ${countryOrRegion}`;
    const offset = getUtcOffsetLabel(iana, now);
    const keywords = [
      city,
      countryOrRegion,
      region,
      readable,
      iana,
      offset,
      alias?.extra ?? '',
    ]
      .join(' ')
      .toLowerCase();

    return { iana, label, offset, keywords };
  });

  return cachedAllZones;
}

export function searchTimeZones(query: string, limit = 3): TimeZoneOption[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];

  const all = getAllTimeZoneOptions();
  const exactPrefix: TimeZoneOption[] = [];
  const curatedMatch: TimeZoneOption[] = [];
  const otherMatch: TimeZoneOption[] = [];

  for (const opt of all) {
    const labelLow = opt.label.toLowerCase();
    const alias = COUNTRY_ALIASES[opt.iana];
    const countryLow = alias?.country.toLowerCase() ?? '';

    if (labelLow.startsWith(q) || countryLow.startsWith(q)) {
      exactPrefix.push(opt);
    } else if (alias && opt.keywords.includes(q)) {
      curatedMatch.push(opt);
    } else if (opt.keywords.includes(q)) {
      otherMatch.push(opt);
    }
  }

  return [...exactPrefix, ...curatedMatch, ...otherMatch].slice(0, limit);
}

// Lightweight in-memory client store (always resets to India on page refresh)
const listeners = new Set<() => void>();
let currentTimeZone = DEFAULT_TIMEZONE;

export function syncHeroModeAttribute(tz: string): void {
  if (typeof document === 'undefined') return;
  document.documentElement.dataset.heroMode = isNightInTimeZone(tz) ? 'night' : 'day';
}

export function getActiveTimeZone(): string {
  return currentTimeZone;
}

export function setActiveTimeZone(nextTz: string): void {
  const safeTz = isValidTimeZone(nextTz) ? nextTz : DEFAULT_TIMEZONE;
  currentTimeZone = safeTz;
  syncHeroModeAttribute(safeTz);
  listeners.forEach((cb) => cb());
}

export function subscribeTimeZone(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
