import { useState } from "react";

export default function ShareInvitation({ details, variant = "primary" }) {
  const [status, setStatus] = useState("");
  const { groom, bride } = details.couple;
  const invitationUrl =
    typeof window === "undefined" ? "" : `${window.location.origin}/`;
  const shareText = `${groom} & ${bride}'s wedding invitation - ${details.celebration.date}, ${details.celebration.location}`;

  const handleShare = async () => {
    const shareData = {
      title: `${groom} & ${bride} Wedding Invitation`,
      text: shareText,
      url: invitationUrl,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        setStatus("Shared");
        return;
      } catch (error) {
        if (error.name === "AbortError") {
          return;
        }
      }
    }

    if (navigator.clipboard) {
      await navigator.clipboard.writeText(`${shareText}\n${invitationUrl}`);
      setStatus("Link copied");
      return;
    }

    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(
      `${shareText}\n${invitationUrl}`,
    )}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <div className={`share-invitation share-invitation--${variant}`}>
      <button type="button" onClick={handleShare}>
        Share invitation
      </button>
      {status ? <span>{status}</span> : null}
    </div>
  );
}
