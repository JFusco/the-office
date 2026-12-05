/** Calendar rules for Office-authored dates. Format only at human-readable boundaries. */
export const OFFICE_TIME_ZONE = 'America/New_York';

const day = new Intl.DateTimeFormat('en-US', {
    timeZone: OFFICE_TIME_ZONE, year: 'numeric', month: 'short', day: 'numeric',
});
const clockOptions: Intl.DateTimeFormatOptions = {
    timeZone: OFFICE_TIME_ZONE, hour: 'numeric', minute: '2-digit', timeZoneName: 'short',
};
const minutes = new Intl.DateTimeFormat('en-US', clockOptions);
const seconds = new Intl.DateTimeFormat('en-US', { ...clockOptions, second: '2-digit' });

const milliseconds = new Intl.DateTimeFormat('en-US', { ...clockOptions, second: '2-digit', fractionalSecondDigits: 3 });

type Instant = Date | number | string | null | undefined;
export function officeTime(value: Instant, precision: 'minute' | 'second' | 'exact' | 'day' = 'minute'): string {
    if (value == null || (typeof value === 'string' && !/(?:Z|[+-]\d\d:\d\d)$/i.test(value))) return 'Time unavailable';
    const instant = new Date(value);
    if (!Number.isFinite(instant.getTime())) return 'Time unavailable';
    const date = day.format(instant);
    if (precision === 'day') return date;
    if (precision === 'exact' && instant.getUTCMilliseconds()) return `${date} at ${milliseconds.format(instant)}`;
    return `${date} at ${(precision === 'minute' ? minutes : seconds).format(instant)}`;
}

/** A stored calendar date already names its day, independently of UTC offsets. */
export function officeDate(value: string): string {
    if (!/^\d{4}-\d\d-\d\d$/.test(value)) return value;
    const noon = new Date(value + 'T12:00:00Z');
    return Number.isFinite(noon.getTime()) && noon.toISOString().startsWith(value) ? day.format(noon) : value;
}
