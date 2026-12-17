import ContactFooter from "../components/home/ContactFooter";

export default function TermsConditions() {
  return (
    <>
      <main style={{ maxWidth: 920, margin: "0 auto", padding: "72px 24px 96px", color: "#03383d", fontFamily: "DM Sans, sans-serif" }}>
        <p style={{ color: "#0d8182", fontWeight: 800, letterSpacing: "1px", textTransform: "uppercase" }}>Website Terms</p>
        <h1 style={{ fontFamily: "DM Serif Display, Georgia, serif", fontSize: "clamp(38px, 6vw, 64px)", marginBottom: 24 }}>Terms and Conditions</h1>
        <h2>Website use</h2>
        <p>Information on this website is provided for general information and appointment assistance. It is not a substitute for a personal medical assessment, diagnosis or treatment recommendation.</p>
        <h2>Medical care</h2>
        <p>In an emergency, contact emergency services or visit the hospital immediately. Appointment requests submitted online are subject to confirmation and do not guarantee availability or acceptance.</p>
        <h2>Content and accuracy</h2>
        <p>We aim to keep information accurate and current, but clinical guidance and service availability may change. Consult the relevant clinical team before making a healthcare decision.</p>
        <h2>External links</h2>
        <p>The website may contain links to third-party services. Excelcare Hospital is not responsible for the content or practices of external websites.</p>
        <h2>Contact</h2>
        <p>For questions about these terms, contact <a href="mailto:reception@excelcare.in">reception@excelcare.in</a> or call <a href="tel:08049058888">080 4905 8888</a>.</p>
      </main>
      <ContactFooter />
    </>
  );
}
