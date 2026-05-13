const WHATSAPP_NUMBER = "919585989600";

export default function WhatsAppFloatingButton() {
  const message =
    "Vanakkam, I saw Sarathkumar & KarthikaSree's wedding invitation. I would like to reach you.";
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    message,
  )}`;

  return (
    <a
      className="whatsapp-floating"
      href={whatsappUrl}
      target="_blank"
      rel="noreferrer"
      aria-label="Reach us on WhatsApp at 9585989600"
    >
      <span className="whatsapp-floating__icon" aria-hidden="true">
        <svg viewBox="0 0 32 32" role="img">
          <path d="M16.01 4.2a11.64 11.64 0 0 0-9.82 17.9L4.8 27.2l5.24-1.36a11.64 11.64 0 1 0 5.97-21.64Zm0 2.05a9.58 9.58 0 0 1 8.12 14.69 9.56 9.56 0 0 1-12.95 3.08l-.38-.22-3.1.8.83-3.01-.25-.4A9.58 9.58 0 0 1 16 6.25Zm-4.01 4.9c-.22 0-.58.08-.89.43-.3.34-1.17 1.14-1.17 2.78s1.2 3.23 1.36 3.45c.16.23 2.31 3.72 5.72 5.06 2.84 1.12 3.42.9 4.04.84.62-.06 2.01-.82 2.3-1.61.28-.79.28-1.47.2-1.61-.08-.14-.31-.23-.65-.4-.34-.17-2.01-.99-2.32-1.1-.31-.12-.54-.17-.77.17-.22.34-.88 1.1-1.08 1.32-.2.23-.4.25-.74.09-.34-.17-1.43-.53-2.73-1.69-1.01-.9-1.69-2.01-1.89-2.35-.2-.34-.02-.52.15-.69.15-.15.34-.4.51-.59.17-.2.23-.34.34-.57.11-.23.06-.43-.03-.6-.08-.17-.77-1.85-1.05-2.53-.28-.66-.56-.57-.77-.58h-.54Z" />
        </svg>
      </span>
      <span>
        <strong>Reach us</strong>
        <small>WhatsApp</small>
      </span>
    </a>
  );
}
