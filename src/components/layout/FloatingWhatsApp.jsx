import "./FloatingWhatsApp.css";

const WHATSAPP_URL =
  "https://wa.me/919180129834?text=Hello%2C%20I%20would%20like%20to%20connect%20with%20Excelcare%20Hospital.";

export default function FloatingWhatsApp() {
  return (
    <a
      className="floating-whatsapp"
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Excelcare Hospital on WhatsApp"
      title="Chat with Excelcare"
    >
      <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false">
        <path d="M16.04 3.2A12.73 12.73 0 0 0 5.1 22.44L3.4 28.7l6.4-1.68A12.74 12.74 0 1 0 16.04 3.2Zm0 23.2c-2 0-3.96-.54-5.67-1.57l-.4-.24-3.8 1 1.02-3.7-.26-.42a10.44 10.44 0 1 1 9.11 4.93Zm5.73-7.82c-.31-.16-1.83-.9-2.11-1-.29-.1-.5-.16-.7.16-.2.3-.8 1-1 1.2-.18.21-.36.23-.67.08-.3-.16-1.28-.47-2.44-1.5-.9-.8-1.51-1.8-1.69-2.1-.18-.31-.02-.48.14-.63.14-.14.31-.36.46-.54.16-.18.21-.31.31-.52.1-.2.05-.39-.03-.54-.08-.15-.7-1.69-.96-2.31-.25-.61-.51-.53-.7-.54h-.6c-.2 0-.54.08-.82.39-.28.3-1.07 1.05-1.07 2.57s1.1 2.98 1.26 3.19c.15.2 2.16 3.3 5.23 4.62.73.32 1.3.51 1.75.65.74.24 1.41.2 1.94.12.59-.09 1.82-.75 2.08-1.47.26-.72.26-1.34.18-1.47-.08-.13-.28-.21-.59-.36Z" />
      </svg>
      <span className="floating-whatsapp-tooltip">Chat with Excelcare</span>
    </a>
  );
}
