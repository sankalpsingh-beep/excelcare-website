import ServicePageLayout from "./ServicePageLayout";
import emergencyHero from "../../assets/images/Services/emergency-trauma-hero.jpg";
import emergencyImg from "../../assets/images/Services/emergency-trauma.jpg";

const page = {
  title: "24/7 Emergency and Trauma Care",
  eyebrow: "Emergency · Trauma · Golden Hour Care",
  slug: "emergency-and-trauma",
  heroImage: emergencyHero,
  featureImage: emergencyImg,
  summary: "Excelcare Hospital provides round-the-clock emergency and trauma care supported by a dedicated ER, trained emergency teams, ICU, lab and CT services.",
  heroPoints: ["Dedicated ER with triage", "Resuscitation bay", "24/7 lab, ICU and CT support"],
  introTitle: "Robust emergency care designed for fast assessment and timely action.",
  introText: "As Excelcare has extended to a 100-bed facility, emergency care has become more robust with a dedicated emergency room, triage area and resuscitation bay equipped with ventilator, monitors and defibrillators.",
  highlights: [
    "Duty medical officer and intensivist available round the clock",
    "Staff trained in Advanced Cardiac Life Support and Advanced Trauma Life Support",
    "24/7 laboratory, ICU and CT services for emergency decision-making",
    "Structured support for trauma care within the golden hour",
  ],
  sections: [
    {
      label: "Emergency Infrastructure",
      title: "Dedicated ER with triage and resuscitation support.",
      desc: "The emergency room includes triage space and a resuscitation bay with ventilator, monitors and defibrillator support for urgent stabilisation.",
      points: ["Triage area", "Resuscitation bay", "Ventilator support", "Monitors and defibrillators"],
    },
    {
      label: "Common Conditions Treated",
      title: "Emergency care for critical medical and trauma conditions.",
      desc: "The department manages acute symptoms and high-risk emergencies that require rapid evaluation, stabilisation and specialist care.",
      points: ["Chest pain and cardiac symptoms", "Breathlessness due to asthma, COPD, embolism or heart failure", "Stroke symptoms and neurological emergencies", "Accidents and trauma-related injuries", "Sepsis, infections, overdose or poisoning", "Hypertension and diabetic complications"],
    },
  ],
  cta: "For emergency support, call Excelcare Hospital immediately.",
};

export default function EmergencyAndTraumaPage() {
  return <ServicePageLayout page={page} />;
}
