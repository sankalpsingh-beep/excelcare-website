import ServicePageLayout from "./ServicePageLayout";
import laboratoryHero from "../../assets/images/Services/laboratory-hero.jpg";
import laboratoryImg from "../../assets/images/Services/laboratory.jpg";

const page = {
  title: "Laboratory Services",
  eyebrow: "Lab · Emergency Testing · Culture Samples",
  slug: "laboratory-services",
  heroImage: laboratoryHero,
  featureImage: laboratoryImg,
  summary: "Excelcare’s laboratory supports routine and emergency blood testing, culture samples and advanced analysis with trained technicians.",
  heroPoints: ["Routine blood tests", "Emergency testing", "Culture samples"],
  introTitle: "Reliable diagnostic testing to support timely treatment decisions.",
  introText: "The laboratory has an automatic analyser for routine blood testing even on an emergency basis, manned by trained technicians.",
  highlights: ["Automatic analyser for routine blood investigations", "Emergency blood testing support", "Trained laboratory technician support", "Round-the-clock culture sample collection", "Advanced automated VITEK system for culture result processing"],
  sections: [
    { label: "Testing Support", title: "Routine and emergency blood investigations.", desc: "Laboratory testing supports doctors with timely results for diagnosis, monitoring and urgent treatment decisions.", points: ["Routine blood investigations", "Emergency testing", "Trained technicians", "Automated analyser"] },
    { label: "Culture Testing", title: "Culture sample processing with advanced analyser support.", desc: "Blood, sputum, urine and other culture samples can be collected around the clock and processed using an automated VITEK system.", points: ["Blood cultures", "Sputum cultures", "Urine cultures", "Other clinical samples", "Automated VITEK system"] },
  ],
  cta: "Excelcare laboratory services support outpatient, inpatient and emergency care.",
};

export default function LaboratoryServicesPage() {
  return <ServicePageLayout page={page} />;
}
