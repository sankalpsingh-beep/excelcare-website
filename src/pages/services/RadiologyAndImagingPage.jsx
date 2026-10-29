import ServicePageLayout from "./ServicePageLayout";
import radiologyHero from "../../assets/images/Services/radiology-hero.jpg";
import radiologyImg from "../../assets/images/Services/radiology.jpg";

const page = {
  title: "Radiology and Imaging",
  eyebrow: "Imaging · CT · Ultrasound · X-ray",
  slug: "radiology-and-imaging",
  heroImage: radiologyHero,
  featureImage: radiologyImg,
  summary: "Excelcare Radiology and Imaging supports 24/7 emergency X-ray and CT scan, bedside ICU imaging, ultrasound, CT and Doppler studies.",
  heroPoints: ["24/7 emergency X-ray", "24/7 CT scan", "Bedside ICU imaging"],
  introTitle: "Imaging support for emergency, inpatient and routine diagnostic care.",
  introText: "Radiology and imaging services help clinicians evaluate patients faster and plan the right treatment pathway using X-ray, CT, ultrasound and Doppler studies.",
  highlights: ["24/7 emergency X-ray and CT scan support", "Bedside ICU imaging", "Routine ultrasound services", "Ultrasound-guided procedures", "CT thorax, abdomen, brain and musculoskeletal imaging", "Doppler studies"],
  sections: [
    { label: "Emergency Imaging", title: "Round-the-clock imaging for urgent clinical decisions.", desc: "Emergency X-ray and CT availability helps support faster diagnosis in trauma, acute medical illness and critical care situations.", points: ["Emergency X-ray", "Emergency CT scan", "Bedside ICU imaging", "Urgent diagnostic support"] },
    { label: "Routine and Advanced Imaging", title: "Ultrasound, CT and Doppler support for multiple specialties.", desc: "Imaging services support outpatient, inpatient and specialist departments with structured diagnostic information.", points: ["Routine ultrasound", "Ultrasound-guided procedures", "CT thorax", "CT abdomen", "CT brain", "Musculoskeletal CT", "Doppler studies"] },
  ],
  cta: "Excelcare imaging services support faster diagnosis and treatment planning.",
};

export default function RadiologyAndImagingPage() {
  return <ServicePageLayout page={page} />;
}
