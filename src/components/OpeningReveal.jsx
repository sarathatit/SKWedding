import { useState } from "react";

export default function OpeningReveal({ details }) {
  const { groom, bride } = details.couple;
  const [isOpening, setIsOpening] = useState(false);

  return (
    <div className={`opening-reveal ${isOpening ? "opening-reveal--open" : ""}`}>
      <div className="opening-reveal__panel opening-reveal__panel--left" />
      <div className="opening-reveal__panel opening-reveal__panel--right" />
      <div className="opening-reveal__florals" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </div>
      <div className="opening-reveal__blessing" aria-hidden={!isOpening}>
        <p>With hearts full of joy, we invite you to bless our beginning.</p>
      </div>
      <div className="opening-reveal__content">
        <p className="opening-reveal__label">Wedding Invitation</p>
        <h2>
          {groom}
          <span>&</span>
          {bride}
        </h2>
        <div className="opening-reveal__line" />
        <div className="opening-reveal__quotes">
          <p>Two souls, one promise, a lifetime of blessings.</p>
          <p>Love begins in a moment and grows into forever.</p>
          <p>With family, faith, and joy, our journey begins.</p>
        </div>
        <button
          className="opening-reveal__button"
          type="button"
          onClick={() => setIsOpening(true)}
        >
          Open Invitation
        </button>
      </div>
    </div>
  );
}
