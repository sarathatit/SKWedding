const eventStartTimes = [
  "20260623T123000Z",
  "20260624T003000Z",
  "20260625T053000Z",
];

const eventEndTimes = [
  "20260623T153000Z",
  "20260624T020000Z",
  "20260625T073000Z",
];

const formatGoogleDate = (index) =>
  `${eventStartTimes[index]}/${eventEndTimes[index]}`;

const formatIcsDate = (dateValue) => dateValue;

export function getGoogleCalendarUrl(event, index, details) {
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: `${details.couple.groom} & ${details.couple.bride} - ${event.name}`,
    dates: formatGoogleDate(index),
    location: `${event.venue}, ${event.address}`,
    details: `${event.note}\n\nGoogle Maps: ${event.mapUrl}`,
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function downloadCalendarFile(event, index, details) {
  const title = `${details.couple.groom} & ${details.couple.bride} - ${event.name}`;
  const description = `${event.note}\\n\\nGoogle Maps: ${event.mapUrl}`;
  const location = `${event.venue}, ${event.address}`;
  const uid = `sks-wedding-${index + 1}@invitation`;
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//SKS Wedding//Invitation//EN",
    "BEGIN:VEVENT",
    `UID:${uid}`,
    `DTSTAMP:${formatIcsDate("20260511T000000Z")}`,
    `DTSTART:${formatIcsDate(eventStartTimes[index])}`,
    `DTEND:${formatIcsDate(eventEndTimes[index])}`,
    `SUMMARY:${title}`,
    `DESCRIPTION:${description}`,
    `LOCATION:${location}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = `${event.name.toLowerCase()}-${event.date
    .replaceAll(",", "")
    .replaceAll(" ", "-")
    .toLowerCase()}.ics`;
  link.click();
  URL.revokeObjectURL(link.href);
}
