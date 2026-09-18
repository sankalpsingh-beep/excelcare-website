import ServicePageLayout from "./ServicePageLayout";
import pharmacyHero from "../../assets/images/Services/pharmacy-hero.jpg";
import pharmacyImg from "../../assets/images/Services/pharmacy.jpg";

const page = {
  title: "Pharmacy",
  eyebrow: "24/7 Pharmacy · Ward Supply · Safe Medication",
  slug: "pharmacy",
  heroImage: pharmacyHero,
  featureImage: pharmacyImg,
  summary: "Excelcare Pharmacy provides 24/7 medication access for emergency, outpatient and inpatient care, including safe ward, ICU and OT medicine supply.",
  heroPoints: ["24/7 medication access", "Ward, ICU and OT supply", "Home delivery with prescription"],
  introTitle: "Round-the-clock pharmacy support for safe and timely medication access.",
  introText: "The pharmacy supports emergency, outpatient and inpatient needs while maintaining medication safety, formulary, inventory and cold-chain practices.",
  highlights: ["24/7 medication access for emergency, OPD and inpatient care", "Medicines supplied directly to wards, ICU and OT", "Safe medication practices to reduce errors", "Formulary, inventory and cold-chain maintenance", "Vaccines including pneumonia, flu and herpes zoster are easily available", "Home delivery with valid prescription via 080-49058885"],
  sections: [
    { label: "Medication Access", title: "24/7 pharmacy support across hospital care areas.", desc: "The pharmacy ensures medicine availability for patients across emergency, outpatient and inpatient care requirements.", points: ["Emergency medication support", "Outpatient prescription support", "Inpatient supply", "Ward, ICU and OT supply"] },
    { label: "Safety and Availability", title: "Inventory, cold chain and safe medication practices.", desc: "The pharmacy maintains formulary, inventory and cold-chain requirements, especially for vaccines and temperature-sensitive medicines.", points: ["Safe medication practices", "Cold-chain maintenance", "Vaccine availability", "Prescription-based home delivery"] },
  ],
  cta: "For medicine home delivery with a valid prescription, contact 080-49058885.",
};

export default function PharmacyPage() {
  return <ServicePageLayout page={page} />;
}
