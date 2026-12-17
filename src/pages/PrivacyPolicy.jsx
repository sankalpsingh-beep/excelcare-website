import ContactFooter from "../components/home/ContactFooter";

export default function PrivacyPolicy() {
  return (
    <>
      <main style={{ maxWidth: 920, margin: "0 auto", padding: "72px 24px 96px", color: "#03383d", fontFamily: "DM Sans, sans-serif" }}>
        <p style={{ color: "#0d8182", fontWeight: 800, letterSpacing: "1px", textTransform: "uppercase" }}>Privacy</p>
        <h1 style={{ fontFamily: "DM Serif Display, Georgia, serif", fontSize: "clamp(38px, 6vw, 64px)", marginBottom: 24 }}>Privacy Policy</h1>
        <p>Excelcare Hospital respects the privacy of patients and website users. This policy explains how information submitted through this website may be used.</p>
        <h2>Information we collect</h2>
        <p>We may collect the name, phone number, email address, appointment preference, enquiry details and other information voluntarily provided in forms or communication channels.</p>
        <h2>How information is used</h2>
        <p>Information is used to respond to enquiries, coordinate appointments or services, provide patient support, meet administrative obligations and improve our website and services.</p>
        <h2>Consent and sharing</h2>
        <p>We do not sell personal information. Information may be shared only with authorised hospital teams or service providers involved in handling the relevant request, or when disclosure is required by law.</p>
        <h2>Retention and security</h2>
        <p>Information is retained for as long as reasonably required for the purpose collected or as required by applicable law. Reasonable administrative and technical safeguards are used, but no internet transmission can be guaranteed completely secure.</p>
        <h2>Contact</h2>
        <p>For privacy questions or requests, contact <a href="mailto:reception@excelcare.in">reception@excelcare.in</a> or call <a href="tel:08049058888">080 4905 8888</a>.</p>
      </main>
      <ContactFooter />
    </>
  );
}
