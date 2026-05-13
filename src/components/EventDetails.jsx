import {
  downloadCalendarFile,
  getGoogleCalendarUrl,
} from "../utils/calendar";

export default function EventDetails({ details }) {
  const formatEventDate = (date) => {
    const [month, dayWithComma, year] = date.split(" ");
    return {
      month,
      day: dayWithComma.replace(",", ""),
      year,
    };
  };

  return (
    <section className="event-details" id="events" aria-labelledby="event-details-title">
      <div className="event-details__intro">
        <p className="section-eyebrow">Wedding events</p>
        <h2 id="event-details-title">Wedding celebrations</h2>
        <p>
          Join us across Palani and Kinathukadavu for three beautiful moments
          of blessings, family, and celebration.
        </p>
      </div>

      <div className="event-details__grid">
        {details.events.map((event, index) => (
          <article
            className="event-card"
            key={`${event.date}-${event.name}-${index}`}
          >
            <div className="event-card__date-block" aria-label={event.date}>
              <span>{formatEventDate(event.date).month}</span>
              <strong>{formatEventDate(event.date).day}</strong>
              <p>{formatEventDate(event.date).year}</p>
            </div>

            <div className="event-card__main">
              <p className="event-card__type">
                {index === 1 ? "Sacred ceremony" : "Reception gathering"}
              </p>
              <h3>{event.name}</h3>
              <dl className="event-card__facts">
                <div>
                  <dt>Time</dt>
                  <dd>{event.time}</dd>
                </div>
                <div>
                  <dt>Venue</dt>
                  <dd>
                    {event.venue}
                    <span>{event.address}</span>
                  </dd>
                </div>
              </dl>
              <p>{event.note}</p>

              <div className="event-card__location">
                <img src={event.qrCode} alt={`QR code for ${event.name} location`} />
                <div>
                  <p>Scan for location</p>
                  <a href={event.mapUrl} target="_blank" rel="noreferrer">
                    Open Google Maps
                  </a>
                </div>
              </div>

              <div className="event-card__calendar">
                <a
                  href={getGoogleCalendarUrl(event, index, details)}
                  target="_blank"
                  rel="noreferrer"
                >
                  Add to Google Calendar
                </a>
                <button
                  type="button"
                  onClick={() => downloadCalendarFile(event, index, details)}
                >
                  Save event file
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="contact-strip" aria-label="Contact numbers">
        <p>Contact</p>
        {details.contacts.map((phoneNumber) => (
          <a href={`tel:${phoneNumber}`} key={phoneNumber}>
            {phoneNumber}
          </a>
        ))}
      </div>
    </section>
  );
}
