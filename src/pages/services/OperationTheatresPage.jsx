import ServicePageLayout from "./ServicePageLayout";
import otHero from "../../assets/images/Services/operation-theatre-hero.jpg";
import otImg from "../../assets/images/Services/operation-theatre.jpg";

const page = {
  title: "Operation Theatres",
  eyebrow: "Surgical Care · OT Complex · Infection Control",
  slug: "operation-theatres",
  heroImage: otHero,
  featureImage: otImg,
  summary: "Excelcare’s OT complex supports advanced joint replacements, trauma surgery, laparoscopic, oncological, neurosurgery, ENT, urology, cosmetic and vascular procedures.",
  heroPoints: ["3 major OTs", "1 minor OT", "HEPA filtration"],
  introTitle: "Modern operation theatres built for safety, precision and infection control.",
  introText: "The OT complex is equipped with latest surgical technology including laparoscopy, neurosurgical microscope and advanced tools for joint replacements.",
  highlights: ["3 major and 1 minor operation theatre", "Dedicated air handling units and HEPA filtration system", "Clear marking for clean and semi-clean corridors", "Advanced tools for joint replacement, trauma and laparoscopic procedures", "Support for neurosurgery, ENT, urology, cosmetic and vascular surgeries"],
  sections: [
    { label: "OT Infrastructure", title: "Surgical spaces designed with infection-control priority.", desc: "The operation theatre complex follows structured infection-control practices with clean and semi-clean corridor planning, air handling units and HEPA filtration.", points: ["Clean and semi-clean corridor marking", "Dedicated air handling units", "HEPA filtration", "Surgical safety focus"] },
    { label: "Surgical Capabilities", title: "Equipped for routine, advanced and emergency procedures.", desc: "The theatres support a broad range of surgical specialties and procedure types, from routine surgeries to advanced trauma and neurosurgical care.", points: ["Joint replacement and trauma surgery", "Routine orthopaedic procedures", "Laparoscopic and oncological surgery", "Neurosurgery with microscope support", "ENT, urology, cosmetic and vascular surgeries"] },
  ],
  cta: "Excelcare supports planned and emergency surgeries with a safety-first OT setup.",
};

export default function OperationTheatresPage() {
  return <ServicePageLayout page={page} />;
}
