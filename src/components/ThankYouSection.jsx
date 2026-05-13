import DownloadInvitation from "./DownloadInvitation";
import ShareInvitation from "./ShareInvitation";

export default function ThankYouSection({ details }) {
  return (
    <section className="thank-you-section" aria-labelledby="thank-you-title">
      <div className="thank-you-section__floral" aria-hidden="true" />
      <p className="section-eyebrow">With love</p>
      <h2 id="thank-you-title">Your presence is our blessing</h2>
      <p>
        We would be honoured to celebrate these days with you and receive your
        blessings as we begin this new journey together.
      </p>
      <div className="thank-you-section__actions">
        <ShareInvitation details={details} variant="soft" />
        <DownloadInvitation details={details} variant="soft" />
      </div>
    </section>
  );
}
