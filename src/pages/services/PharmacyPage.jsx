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
  heroPoints: ["24/7 medication access", "Ward, ICU and OT supply", "Prescription enquiries by phone"],
  introTitle: "Round-the-clock pharmacy support for safe and timely medication access.",
  introText: "The pharmacy supports emergency, outpatient and inpatient needs while maintaining medication safety, formulary, inventory and cold-chain practices.",
  highlights: ["24/7 medication access for emergency, OPD and inpatient care", "Medicines supplied directly to wards, ICU and OT", "Safe medication practices to reduce errors", "Formulary, inventory and cold-chain maintenance", "Pharmacy enquiries: 080 4905 8888"],
  sections: [
    { label: "Medication Access", title: "24/7 pharmacy support across hospital care areas.", desc: "The pharmacy ensures medicine availability for patients across emergency, outpatient and inpatient care requirements.", points: ["Emergency medication support", "Outpatient prescription support", "Inpatient supply", "Ward, ICU and OT supply"] },
    { label: "Safety and Availability", title: "Inventory and safe medication practices.", desc: "The pharmacy maintains formulary, inventory and safe medication-handling practices.", points: ["Safe medication practices", "Inventory management", "Prescription support", "Pharmacy enquiries"] },
  ],
  cta: "For pharmacy availability and prescription enquiries, contact 080 4905 8888.",
};

export default function PharmacyPage() {
  return <ServicePageLayout page={page} />;
}
