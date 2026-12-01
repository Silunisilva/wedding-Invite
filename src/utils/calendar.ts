import type {WeddingEvent} from '../data/weddingData';

export function buildGoogleCalendarUrl(event: WeddingEvent): string {
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `Hansi & Chamith — ${event.title}`,
    dates: `${event.startIso}/${event.endIso}`,
    details: `${event.description}\n\nDress Code: ${event.dressCode}`,
    location: `${event.venueName}, ${event.address}`,
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function downloadIcsFile(event: WeddingEvent): void {
  const escapeIcs = (value: string) =>
    value.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');

  const icsLines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Hansi and Chamith//Wedding Invitation//EN',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:${event.id}-20270116@hansi-chamith.wedding`,
    `DTSTAMP:20261129T120000Z`,
    `DTSTART:${event.startIso}`,
    `DTEND:${event.endIso}`,
    `SUMMARY:${escapeIcs(`Hansi & Chamith — ${event.title}`)}`,
    `LOCATION:${escapeIcs(`${event.venueName}, ${event.address}`)}`,
    `DESCRIPTION:${escapeIcs(`${event.description} Dress Code: ${event.dressCode}`)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsLines], {type: 'text/calendar;charset=utf-8'});
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `Hansi-Chamith-${event.id}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
