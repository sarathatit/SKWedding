import couplePortrait from "../assets/wedding/couple-portrait.png";
import DownloadInvitation from "./DownloadInvitation";
import MusicToggle from "./MusicToggle";
import ShareInvitation from "./ShareInvitation";

export default function HeroSection({ details }) {
  const { celebration, couple } = details;

  return (
    <main className="hero-section">
      <section className="hero-section__content" aria-labelledby="wedding-title">
        <p className="section-eyebrow">{celebration.eyebrow}</p>
        <h1 className="couple-lockup" id="wedding-title">
          <span>{couple.groom}</span>
          <span className="couple-lockup__ampersand">&</span>
          <span>{couple.bride}</span>
        </h1>
        <p className="hero-section__message">{celebration.message}</p>

        <div className="hero-section__meta" aria-label="Wedding details">
          <div>
            <small>Dates</small>
            <span>{celebration.date}</span>
          </div>
          <div>
            <small>Venue</small>
            <span>{celebration.location}</span>
          </div>
        </div>

        <div className="hero-section__actions">
          <a className="hero-section__link" href="#events">
            View event schedule
          </a>
          <a className="hero-section__link hero-section__link--ghost" href="/photos">
            View memories
          </a>
          <ShareInvitation details={details} />
          <DownloadInvitation details={details} />
          <MusicToggle />
        </div>
      </section>

      <section className="portrait-stage" aria-label="Couple portrait">
        <div className="portrait-stage__halo" />
        <img
          className="portrait-stage__image"
          src={couplePortrait}
          alt="Illustrated portrait of Sarathkumar and KarthikaSree"
        />
        <div className="portrait-stage__seal">
          <span>SK</span>
        </div>
      </section>
    </main>
  );
}
