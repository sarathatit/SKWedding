export default function DownloadInvitation({ details, variant = "primary" }) {
  const { groom, bride } = details.couple;
  const events = details.events;

  const handleDownload = () => {
    const eventLines = events
      .map(
        (event) =>
          `<text x="540" y="${920 + events.indexOf(event) * 58}" text-anchor="middle" class="event">${event.date} | ${event.time} | ${event.name}</text>`,
      )
      .join("");

    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1350" viewBox="0 0 1080 1350">
        <defs>
          <linearGradient id="paper" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="#fffdf8"/>
            <stop offset="0.55" stop-color="#fff4eb"/>
            <stop offset="1" stop-color="#f8ebe0"/>
          </linearGradient>
          <style>
            .label { font: 700 34px Georgia, serif; letter-spacing: 12px; fill: #b8894f; }
            .names { font: 700 104px Georgia, serif; fill: #473433; }
            .amp { font: italic 92px Georgia, serif; fill: #b8894f; }
            .body { font: 400 36px Georgia, serif; fill: #6f5855; }
            .event { font: 700 30px Georgia, serif; fill: #5d4743; }
            .contact { font: 700 30px Georgia, serif; fill: #8b6067; letter-spacing: 3px; }
          </style>
        </defs>
        <rect width="1080" height="1350" fill="url(#paper)"/>
        <rect x="58" y="58" width="964" height="1234" rx="42" fill="none" stroke="#d5b272" stroke-width="3"/>
        <circle cx="164" cy="164" r="56" fill="#e9a8b0" opacity="0.38"/>
        <circle cx="916" cy="184" r="70" fill="#b6d0aa" opacity="0.34"/>
        <circle cx="892" cy="1132" r="84" fill="#e9a8b0" opacity="0.28"/>
        <text x="540" y="230" text-anchor="middle" class="label">WEDDING INVITATION</text>
        <text x="540" y="410" text-anchor="middle" class="names">${groom}</text>
        <text x="540" y="515" text-anchor="middle" class="amp">&amp;</text>
        <text x="540" y="610" text-anchor="middle" class="names">${bride}</text>
        <text x="540" y="780" text-anchor="middle" class="body">Together with our families, we invite you</text>
        <text x="540" y="832" text-anchor="middle" class="body">to bless our wedding celebrations.</text>
        ${eventLines}
        <text x="540" y="1130" text-anchor="middle" class="contact">PALANI &amp; KINATHUKADAVU</text>
        <text x="540" y="1195" text-anchor="middle" class="contact">CONTACT: ${details.contacts.join(" | ")}</text>
      </svg>`;

    const blob = new Blob([svg], { type: "image/svg+xml;charset=utf-8" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "sarathkumar-karthikasree-wedding-invitation.svg";
    link.click();
    URL.revokeObjectURL(link.href);
  };

  return (
    <button
      className={`download-invitation download-invitation--${variant}`}
      type="button"
      onClick={handleDownload}
    >
      Download invitation
    </button>
  );
}
