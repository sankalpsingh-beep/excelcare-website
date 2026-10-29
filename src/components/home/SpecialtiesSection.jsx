import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  Activity,
  Baby,
  Bone,
  Brain,
  CircleUserRound,
  Droplets,
  Dumbbell,
  Ear,
  Footprints,
  HandHeart,
  HeartPulse,
  MessageCircleHeart,
  MessagesSquare,
  Microscope,
  Pill,
  Ribbon,
  ScanLine,
  Scissors,
  Sparkles,
  Stethoscope,
  Syringe,
  UsersRound,
  ArrowRight
} from "lucide-react";


const PulmonologyIcon = ({ className = "" }) => (
  <svg
    viewBox="0 0 64 64"
    className={`${className} custom-medical-icon`}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    {/* Trachea */}
    <path
      d="M32 6V27"
      stroke="#ffffff"
      strokeWidth="2.6"
      strokeLinecap="round"
    />

    {/* Left lung */}
    <path
      d="M27.5 14C21 15.4 16.5 19.7 13.4 26.2C10.5 32.5 9 40.7 9 51C14.2 52 20.2 52 27.5 51V14Z"
      stroke="#ffffff"
      strokeWidth="2.25"
      strokeLinecap="round"
      strokeLinejoin="round"
    />

    {/* Right lung */}
    <path
      d="M36.5 14C43 15.4 47.5 19.7 50.6 26.2C53.5 32.5 55 40.7 55 51C49.8 52 43.8 52 36.5 51V14Z"
      stroke="#ffffff"
      strokeWidth="2.25"
      strokeLinecap="round"
      strokeLinejoin="round"
    />

    {/* Main bronchial split */}
    <path
      d="M32 26.5C29.2 29.5 26.8 31.4 23.8 33.2"
      stroke="#bff5f5"
      strokeWidth="2.6"
      strokeLinecap="round"
    />
    <path
      d="M32 26.5C34.8 29.5 37.2 31.4 40.2 33.2"
      stroke="#bff5f5"
      strokeWidth="2.6"
      strokeLinecap="round"
    />

    {/* Left bronchial branches */}
    <path
      d="M23.8 33.2L18 30"
      stroke="#bff5f5"
      strokeWidth="2.15"
      strokeLinecap="round"
    />
    <path
      d="M23.8 33.2L17.8 38.2"
      stroke="#bff5f5"
      strokeWidth="2.15"
      strokeLinecap="round"
    />
    <path
      d="M23.8 33.2L22.8 42.2"
      stroke="#bff5f5"
      strokeWidth="2.15"
      strokeLinecap="round"
    />

    {/* Right bronchial branches */}
    <path
      d="M40.2 33.2L46 30"
      stroke="#bff5f5"
      strokeWidth="2.15"
      strokeLinecap="round"
    />
    <path
      d="M40.2 33.2L46.2 38.2"
      stroke="#bff5f5"
      strokeWidth="2.15"
      strokeLinecap="round"
    />
    <path
      d="M40.2 33.2L41.2 42.2"
      stroke="#bff5f5"
      strokeWidth="2.15"
      strokeLinecap="round"
    />
  </svg>
);


const UrologyIcon = ({ className = "" }) => (
  <svg
    viewBox="0 0 64 64"
    className={`${className} custom-medical-icon`}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    {/* Left kidney */}
    <path
      d="M22 12C16.8 12 13.3 15.2 12 19.9C10.9 23.8 12 27.6 14.6 29.8C17.2 32.1 19.3 34.4 19.3 39.2C19.3 44.6 22.5 48 27.2 48C31.1 48 34 45.4 34 40.6V24.3C34 16.9 29.6 12 22 12Z"
      stroke="#ffffff"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />

    {/* Right kidney */}
    <path
      d="M42 12C47.2 12 50.7 15.2 52 19.9C53.1 23.8 52 27.6 49.4 29.8C46.8 32.1 44.7 34.4 44.7 39.2C44.7 44.6 41.5 48 36.8 48C32.9 48 30 45.4 30 40.6V24.3C30 16.9 34.4 12 42 12Z"
      stroke="#ffffff"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />

    {/* Ureters */}
    <path
      d="M28.5 41.5C28.5 46.5 30 49.6 32 52"
      stroke="#c9f7f7"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    <path
      d="M35.5 41.5C35.5 46.5 34 49.6 32 52"
      stroke="#c9f7f7"
      strokeWidth="2.2"
      strokeLinecap="round"
    />

    {/* Bladder */}
    <path
      d="M26.5 51.5C26.5 55.1 28.6 58 32 58C35.4 58 37.5 55.1 37.5 51.5"
      stroke="#ffffff"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />

    {/* Internal contour lines */}
    <path
      d="M20 22C18.6 23.8 18.7 26.3 20.3 28"
      stroke="#c9f7f7"
      strokeWidth="1.9"
      strokeLinecap="round"
    />
    <path
      d="M44 22C45.4 23.8 45.3 26.3 43.7 28"
      stroke="#c9f7f7"
      strokeWidth="1.9"
      strokeLinecap="round"
    />

    {/* Medical plus badge */}
    <circle cx="49.5" cy="50.5" r="8.5" stroke="#ffffff" strokeWidth="2.2" />
    <path d="M49.5 46.8V54.2" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />
    <path d="M45.8 50.5H53.2" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />
  </svg>
);

const VascularSurgeryIcon = ({ className = "" }) => (
  <svg
    viewBox="0 0 64 64"
    className={`${className} custom-medical-icon`}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    {/* Hospital building */}
    <path
      d="M24 16H50C51.1 16 52 16.9 52 18V52H24V16Z"
      stroke="#ffffff"
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
    <path
      d="M28 10H46V20H28V10Z"
      stroke="#ffffff"
      strokeWidth="2.2"
      strokeLinejoin="round"
    />

    {/* Vascular/monitor symbol */}
    <path
      d="M31 15H33.5L35.4 12.8L37.8 17.2L39.8 14.5H43"
      stroke="#c9f7f7"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />

    {/* Windows */}
    <path d="M29.5 26H33.5V30H29.5V26Z" stroke="#ffffff" strokeWidth="1.8" />
    <path d="M37 26H41V30H37V26Z" stroke="#ffffff" strokeWidth="1.8" />
    <path d="M44.5 26H48.5V30H44.5V26Z" stroke="#ffffff" strokeWidth="1.8" />
    <path d="M29.5 33H33.5V37H29.5V33Z" stroke="#ffffff" strokeWidth="1.8" />
    <path d="M37 33H41V37H37V33Z" stroke="#ffffff" strokeWidth="1.8" />
    <path d="M44.5 33H48.5V37H44.5V33Z" stroke="#ffffff" strokeWidth="1.8" />
    <path d="M37 40H41V44H37V40Z" stroke="#ffffff" strokeWidth="1.8" />

    {/* Doctor figure */}
    <circle cx="15" cy="22" r="5" stroke="#ffffff" strokeWidth="2.2" />
    <path
      d="M8.8 35C9.6 29.8 12.1 27 15 27C17.9 27 20.4 29.8 21.2 35"
      stroke="#ffffff"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M11 35V48H19V35"
      stroke="#ffffff"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path d="M12.5 30.5L15 33L17.5 30.5" stroke="#c9f7f7" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);


const YogaTherapyIcon = ({ className = "" }) => (
  <svg viewBox="0 0 64 64" className={`${className} custom-medical-icon`} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <circle cx="32" cy="14" r="6.5" stroke="#ffffff" strokeWidth="3" />
    <path d="M23.5 28C25.5 23.5 28.2 21 32 21C35.8 21 38.5 23.5 40.5 28" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
    <path d="M24 28L19 39" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
    <path d="M40 28L45 39" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
    <path d="M32 22V39" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
    <path d="M19 39C24 41 27.5 43.8 30 47" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
    <path d="M45 39C40 41 36.5 43.8 34 47" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
    <path d="M13 50H51" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
    <path d="M22 50C25.5 53 29 54.5 32 54.5C35 54.5 38.5 53 42 50" stroke="#c9f7f7" strokeWidth="3" strokeLinecap="round" />
  </svg>
);

const OralMaxillofacialIcon = ({ className = "" }) => (
  <svg
    viewBox="0 0 64 64"
    className={`${className} custom-medical-icon`}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    {/* Clean side-face profile */}
    <path
      d="M24 10C31 10 37.5 12.8 42 17.5C45.5 21.2 47.8 25.8 48.6 30.8C49.1 34 48.9 37 48 39.8L51.8 43.2L48.8 45.7L47.2 49.2L43.2 50.4C40.3 53.4 36.1 55 30.8 55H20"
      stroke="#ffffff"
      strokeWidth="3.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M24 10C18.7 15.6 16 23 16 31V55"
      stroke="#ffffff"
      strokeWidth="3.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path d="M16 55H31" stroke="#ffffff" strokeWidth="3.2" strokeLinecap="round" />

    {/* Minimal facial hints */}
    <path d="M38.5 24.5H41.5" stroke="#ffffff" strokeWidth="2.7" strokeLinecap="round" />
    <path d="M44.8 33.8L42.7 35" stroke="#ffffff" strokeWidth="2.7" strokeLinecap="round" />
    <path d="M40.8 40.6C42.5 41.5 44.3 41.5 46 40.6" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />

    {/* Jawline highlight */}
    <path
      d="M22.5 42.5C27 46.5 32.3 48 37.8 47.2C40.6 46.8 42.8 45.8 44.8 44.2"
      stroke="#c9f7f7"
      strokeWidth="3.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />

    {/* Upward arrows */}
    <path d="M24 34.5L28.5 30" stroke="#c9f7f7" strokeWidth="2.8" strokeLinecap="round" />
    <path d="M28.5 30H25.5" stroke="#c9f7f7" strokeWidth="2.8" strokeLinecap="round" />
    <path d="M28.5 30V33" stroke="#c9f7f7" strokeWidth="2.8" strokeLinecap="round" />

    <path d="M29.8 30.5L34.3 26" stroke="#c9f7f7" strokeWidth="2.8" strokeLinecap="round" />
    <path d="M34.3 26H31.3" stroke="#c9f7f7" strokeWidth="2.8" strokeLinecap="round" />
    <path d="M34.3 26V29" stroke="#c9f7f7" strokeWidth="2.8" strokeLinecap="round" />

    <path d="M35.6 26.5L40.1 22" stroke="#c9f7f7" strokeWidth="2.8" strokeLinecap="round" />
    <path d="M40.1 22H37.1" stroke="#c9f7f7" strokeWidth="2.8" strokeLinecap="round" />
    <path d="M40.1 22V25" stroke="#c9f7f7" strokeWidth="2.8" strokeLinecap="round" />
  </svg>
);

const GeriatricsIcon = ({ className = "" }) => (
  <svg viewBox="0 0 64 64" className={`${className} custom-medical-icon`} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <circle cx="22" cy="15.5" r="5.5" stroke="#ffffff" strokeWidth="3" />
    <path d="M18.5 24.5H25.5C28.5 24.5 31 27 31 30V47" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M20 31L15 41" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
    <path d="M25.5 31L28.5 41" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
    <path d="M20.5 47V55" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
    <path d="M28.5 47V55" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
    <path d="M12 55H22" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
    <path d="M31 30L38 24" stroke="#c9f7f7" strokeWidth="3" strokeLinecap="round" />
    <circle cx="42.5" cy="18" r="5" stroke="#ffffff" strokeWidth="3" />
    <path d="M39 26.5H46C48.8 26.5 51 28.7 51 31.5V47.5" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M40.5 33L37 41" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
    <path d="M45.8 33L49 41" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
    <path d="M42 47.5V55" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
    <path d="M49 47.5V55" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
  </svg>
);

const DermatologyIcon = ({ className = "" }) => (
  <svg viewBox="0 0 64 64" className={`${className} custom-medical-icon`} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M20 14C23.5 10.5 28 8.5 32 8.5C36 8.5 40.5 10.5 44 14" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
    <path d="M18 18C15.5 22 14.5 26.8 15 32C16 42 22.5 49.5 32 52C40 50 46 44.5 48.5 37" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M23 25C25.2 23.8 27.8 23.8 30 25" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" />
    <path d="M34 25C36.2 23.8 38.8 23.8 41 25" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" />
    <path d="M26.5 34.5C29.2 36 31.8 36 34.5 34.5" stroke="#c9f7f7" strokeWidth="2.8" strokeLinecap="round" />
    <path d="M26 43.5C30 46 34 46 38 43.5" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" />
    <circle cx="45.5" cy="36" r="8.5" stroke="#ffffff" strokeWidth="3" />
    <path d="M51.5 42L56.5 47" stroke="#ffffff" strokeWidth="3.2" strokeLinecap="round" />
    <circle cx="42.5" cy="33" r="1.4" fill="#c9f7f7" />
    <circle cx="46" cy="36.5" r="1.4" fill="#c9f7f7" />
    <circle cx="48.5" cy="32" r="1.4" fill="#c9f7f7" />
  </svg>
);

const EndocrinologyIcon = ({ className = "" }) => (
  <svg
    viewBox="0 0 64 64"
    className={`${className} custom-medical-icon`}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    {/* Trachea */}
    <path d="M27 8H37L35 20H29L27 8Z" stroke="#ffffff" strokeWidth="3" strokeLinejoin="round" />
    <path d="M29 43H35V56H29V43Z" stroke="#ffffff" strokeWidth="3" strokeLinejoin="round" />
    <path d="M29 48H35" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" />
    <path d="M29 52H35" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" />

    {/* Thyroid lobes */}
    <path
      d="M29 22C26.5 20 23 19.5 20.5 21C17.8 22.6 17 26 18.2 29.2C19.5 32.7 22.8 36.5 27 38.5C28.5 39.2 29.5 38.2 29.5 36.7V24.5C29.5 23.5 29.4 22.7 29 22Z"
      stroke="#ffffff"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M35 22C37.5 20 41 19.5 43.5 21C46.2 22.6 47 26 45.8 29.2C44.5 32.7 41.2 36.5 37 38.5C35.5 39.2 34.5 38.2 34.5 36.7V24.5C34.5 23.5 34.6 22.7 35 22Z"
      stroke="#ffffff"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />

    {/* Isthmus */}
    <path d="M29.5 28H34.5" stroke="#c9f7f7" strokeWidth="3" strokeLinecap="round" />

    {/* Small gland dots */}
    <circle cx="23" cy="28" r="1.4" fill="#c9f7f7" />
    <circle cx="41" cy="28" r="1.4" fill="#c9f7f7" />
  </svg>
);

const NeurosurgeryIcon = ({ className = "" }) => (
  <svg viewBox="0 0 64 64" className={`${className} custom-medical-icon`} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    {/* Side head outline */}
    <path d="M19 14C24 10.5 31 9.2 37.8 10.8C45.8 12.7 52 18.8 53.8 26.8C55.2 33 53.9 39.3 50.4 44.2C48.6 46.7 46.2 48.8 43.5 50.2V54H24.5V48C21.6 45.8 19.2 43 17.6 39.7" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

    {/* Brain */}
    <path d="M30 22C27.8 22 26 23.8 26 26C24.6 26.5 23.6 27.8 23.6 29.5C23.6 31.2 24.6 32.5 26 33C26.1 35.5 28 37.3 30.4 37.3C31.2 38.6 32.7 39.5 34.4 39.5C36 39.5 37.4 38.7 38.3 37.5C40.9 37.4 43 35.3 43 32.7C44.3 31.8 45.1 30.3 45.1 28.6C45.1 26.6 43.9 24.9 42.1 24.1C41.7 21.8 39.7 20 37.3 20C35.8 20 34.5 20.7 33.6 21.8C32.6 21.1 31.4 22 30 22Z" stroke="#c9f7f7" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M34 21.8V39" stroke="#c9f7f7" strokeWidth="2.2" strokeLinecap="round" />
    <path d="M26.3 29.5H42.4" stroke="#c9f7f7" strokeWidth="2.1" strokeLinecap="round" />

    {/* Circuit nodes */}
    <path d="M24 20L19 16" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" />
    <circle cx="16" cy="13.5" r="2.8" stroke="#ffffff" strokeWidth="2.2" />
    <path d="M44 19L47 13" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" />
    <circle cx="48.5" cy="10" r="2.8" stroke="#ffffff" strokeWidth="2.2" />
    <path d="M45.2 32H54" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" />
    <circle cx="57" cy="32" r="2.8" stroke="#ffffff" strokeWidth="2.2" />
  </svg>
);

const specialties = [
  { name: "Cardiology", href: "/specialities/cardiology", icon: HeartPulse },
  { name: "Orthopaedics", href: "/specialities/orthopaedics", icon: Bone },
  { name: "Sports Medicine", href: "/specialities/esmi", icon: Dumbbell },
  { name: "Pulmonology", href: "/specialities/pulmonology", icon: PulmonologyIcon },
  { name: "General Surgery", href: "/specialities/general-surgery", icon: Scissors },
  { name: "General Medicine", href: "/specialities/general-medicine", icon: Stethoscope },
  { name: "Natural Bypass / EECP", href: "/specialities/eecp", icon: Activity },
  { name: "Dermatology", href: "/specialities/dermatology", icon: DermatologyIcon },
  { name: "Diabetology", href: "/specialities/diabetology", icon: Droplets },
  { name: "Endocrinology", href: "/specialities/endocrinology", icon: EndocrinologyIcon },
  { name: "ENT", href: "/specialities/ent", icon: Ear },
  { name: "Family Medicine", href: "/specialities/family-medicine", icon: UsersRound },
  { name: "Geriatrics", href: "/specialities/geriatrics", icon: GeriatricsIcon },
  { name: "Medical Oncology", href: "/specialities/medical-oncology", icon: Ribbon },
  { name: "Medical Gastroenterology", href: "/specialities/medical-gastroenterology", icon: Pill },
  { name: "Nephrology", href: "/specialities/nephrology", icon: Droplets },
  { name: "Neurology", href: "/specialities/neurology", icon: Brain },
  { name: "Neurosurgery", href: "/specialities/neurosurgery", icon: NeurosurgeryIcon },
  { name: "Obstetrics & Gynaecology", href: "/specialities/obstetrics-and-gynaecology", icon: Baby },
  { name: "Onco Surgery", href: "/specialities/onco-surgery", icon: Microscope },
  { name: "Oral & Maxillofacial Surgery", href: "/specialities/oral-and-maxillofacial-surgery", icon: OralMaxillofacialIcon },
  { name: "Psychiatry", href: "/specialities/psychiatry", icon: MessageCircleHeart },
  { name: "Psychology", href: "/specialities/psychology", icon: CircleUserRound },
  { name: "Psychology & Counselling", href: "/specialities/psychology-and-counselling", icon: MessagesSquare },
  { name: "Surgical Gastroenterology", href: "/specialities/surgical-gastroenterology", icon: Syringe },
  { name: "Urology", href: "/specialities/urology", icon: UrologyIcon },
  { name: "Vascular Surgery", href: "/specialities/vascular-surgery", icon: VascularSurgeryIcon },
  { name: "Yoga Therapy", href: "/specialities/yoga-therapy", icon: YogaTherapyIcon },
];

// Only pages that are already set up should navigate.
// Add a route here whenever another speciality page goes live.
const liveSpecialityLinks = new Set([
  "/specialities/cardiology",
  "/specialities/eecp",
  "/specialities/orthopaedics",
  "/specialities/esmi",
  "/specialities/general-surgery",
  "/specialities/general-medicine",
  "/specialities/pulmonology",
  "/specialities/nephrology",
]);

export default function SpecialtiesSection() {
  const renderTile = (specialty, keySuffix) => {
    const Icon = specialty.icon;
    const isLive = liveSpecialityLinks.has(specialty.href);

    const tileContent = (
      <>
        <div className="speciality-icon-row">
          <span className="speciality-icon" aria-hidden="true">
            <Icon className="speciality-icon-glyph" strokeWidth={1.6} />
          </span>
        </div>

        <strong className="speciality-name">{specialty.name}</strong>

        {isLive && (
          <span className="speciality-icon-arrow" aria-hidden="true">
            <ArrowRight />
          </span>
        )}
      </>
    );

    return isLive ? (
      <Link
        to={specialty.href}
        className="speciality-tile"
        key={`${specialty.name}-${keySuffix}`}
        aria-label={`Explore ${specialty.name}`}
      >
        {tileContent}
      </Link>
    ) : (
      <article
        className="speciality-tile speciality-tile--inactive"
        key={`${specialty.name}-${keySuffix}`}
        aria-label={specialty.name}
      >
        {tileContent}
      </article>
    );
  };

  const carouselRef = useRef(null);
  const resumeTimerRef = useRef(null);
  const [activePage, setActivePage] = useState(0);
  const [pageSize, setPageSize] = useState(() =>
    typeof window !== "undefined" && window.innerWidth < 700 ? 4 : 8
  );
  const [isAutoPaused, setIsAutoPaused] = useState(false);

  const orderedSpecialties = [...specialties].sort((a, b) =>
    a.name.localeCompare(b.name, undefined, { sensitivity: "base" })
  );

  const specialityPages = [];
  for (let index = 0; index < orderedSpecialties.length; index += pageSize) {
    specialityPages.push(orderedSpecialties.slice(index, index + pageSize));
  }

  const scrollToPage = (pageIndex) => {
    const carousel = carouselRef.current;
    if (!carousel) return;
    carousel.scrollTo({ left: carousel.clientWidth * pageIndex, behavior: "smooth" });
    setActivePage(pageIndex);
  };

  const handleCarouselScroll = () => {
    const carousel = carouselRef.current;
    if (!carousel || carousel.clientWidth === 0) return;
    const nextPage = Math.round(carousel.scrollLeft / carousel.clientWidth);
    setActivePage(Math.min(nextPage, specialityPages.length - 1));
  };

  useEffect(() => {
    const updatePageSize = () => {
      const nextPageSize = window.innerWidth < 700 ? 4 : 8;

      setPageSize((currentSize) => {
        if (currentSize === nextPageSize) return currentSize;

        setActivePage(0);

        if (carouselRef.current) {
          carouselRef.current.scrollTo({ left: 0, behavior: "auto" });
        }

        return nextPageSize;
      });
    };

    updatePageSize();
    window.addEventListener("resize", updatePageSize);

    return () => {
      window.removeEventListener("resize", updatePageSize);

      if (resumeTimerRef.current) {
        window.clearTimeout(resumeTimerRef.current);
      }
    };
  }, []);

  const pauseAutoScroll = () => {
    setIsAutoPaused(true);
    if (resumeTimerRef.current) {
      window.clearTimeout(resumeTimerRef.current);
    }
  };

  const resumeAutoScrollLater = () => {
    if (resumeTimerRef.current) {
      window.clearTimeout(resumeTimerRef.current);
    }

    resumeTimerRef.current = window.setTimeout(() => {
      setIsAutoPaused(false);
    }, 5000);
  };

  useEffect(() => {
    if (specialityPages.length <= 1 || isAutoPaused) return undefined;

    const intervalId = window.setInterval(() => {
      setActivePage((currentPage) => {
        const nextPage = (currentPage + 1) % specialityPages.length;
        const carousel = carouselRef.current;
        if (carousel) {
          carousel.scrollTo({ left: carousel.clientWidth * nextPage, behavior: "smooth" });
        }
        return nextPage;
      });
    }, 4200);

    return () => window.clearInterval(intervalId);
  }, [specialityPages.length, pageSize, isAutoPaused]);

  return (
    <>
      <section className="speciality-overview" aria-labelledby="speciality-title">
        <div className="speciality-container">
          <header className="speciality-header">
            <div>
              <span className="speciality-kicker">Expertise across specialities</span>
              <h2 id="speciality-title">Our Specialities</h2>
            </div>
            <p>Find the right department and explore specialist care at Excelcare Hospital.</p>
          </header>

          {/* Desktop/tablet: 8 cards per page · Mobile: 4 cards per page in a 2 × 2 carousel */}
          <div className="speciality-carousel-wrap">
            <div
              ref={carouselRef}
              className="speciality-carousel"
              onScroll={handleCarouselScroll}
              onTouchStart={pauseAutoScroll}
              onTouchEnd={resumeAutoScrollLater}
              onTouchCancel={resumeAutoScrollLater}
              onPointerDown={pauseAutoScroll}
              onPointerUp={resumeAutoScrollLater}
              onPointerCancel={resumeAutoScrollLater}
            >
              {specialityPages.map((page, pageIndex) => (
                <div className="speciality-carousel-page" key={`speciality-page-${pageIndex}`}>
                  {page.map((item) => renderTile(item, `page-${pageIndex}`))}
                </div>
              ))}
            </div>

            <div className="speciality-carousel-controls">
              <div className="speciality-carousel-dots">
                {specialityPages.map((_, pageIndex) => (
                  <button
                    type="button"
                    key={`dot-${pageIndex}`}
                    className={`speciality-carousel-dot${activePage === pageIndex ? " is-active" : ""}`}
                    onClick={() => scrollToPage(pageIndex)}
                    aria-label={`Show speciality group ${pageIndex + 1}`}
                    aria-current={activePage === pageIndex ? "true" : undefined}
                  />
                ))}
              </div>

            </div>
          </div>

          <Link to="/specialities" className="speciality-see-all">
            See All Specialities <span>→</span>
          </Link>
        </div>
      </section>

      <style>{`
        /* =====================================================
           RESET / BASE
        ===================================================== */
        .speciality-overview,
        .speciality-overview * {
          box-sizing: border-box;
        }

        .speciality-overview {
          position: relative;
          overflow-x: clip;
          padding: 56px 24px 60px;
          border-top: 1px solid rgba(13, 129, 130, 0.16);
          border-bottom: 1px solid rgba(13, 129, 130, 0.16);
          background:
            radial-gradient(circle at 8% 12%, rgba(13, 129, 130, 0.07), transparent 27%),
            linear-gradient(180deg, #ffffff 0%, #f3f9f8 100%);
          font-family: "DM Sans", Inter, Arial, sans-serif;
        }

        .speciality-overview::before {
          position: absolute;
          top: 0;
          left: 50%;
          width: min(1240px, calc(100% - 48px));
          height: 4px;
          background: #0d8182;
          content: "";
          transform: translateX(-50%);
        }

        .speciality-container {
          width: min(1320px, 100%);
          margin: 0 auto;
        }

        /* =====================================================
           HEADER
        ===================================================== */
        .speciality-header {
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(280px, 0.48fr);
          gap: 46px;
          align-items: end;
          margin-bottom: 34px;
          padding-bottom: 26px;
          border-bottom: 1px solid rgba(13, 129, 130, 0.16);
        }

        .speciality-kicker {
          display: inline-flex;
          align-items: center;
          gap: 14px;
          margin-bottom: 12px;
          color: #0d8182;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 1.7px;
          text-transform: uppercase;
        }

        .speciality-kicker::before {
          width: 38px;
          height: 1px;
          flex: 0 0 38px;
          background: #0d8182;
          content: "";
        }

        .speciality-header h2 {
          margin: 0;
          color: #0d8182;
          font-family: "DM Serif Display", Georgia, serif;
          font-size: clamp(40px, 4.6vw, 60px);
          font-weight: 400;
          line-height: 1.02;
          letter-spacing: -1px;
        }

        .speciality-header p {
          margin: 0;
          color: #4a6b67;
          font-size: 16px;
          line-height: 1.7;
        }

        /* =====================================================
           TILE (shared by desktop grid + carousel)
        ===================================================== */
        .speciality-tile {
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 10px;
          width: 100%;
          height: 100%;
          min-height: 148px;
          padding: 18px 12px 16px;
          border: 1px solid rgba(255, 255, 255, 0.5);
          border-radius: 16px;
          background: linear-gradient(160deg, #0f9394 0%, #0d8182 55%, #0a6f70 100%);
          box-shadow:
            0 10px 22px rgba(4, 74, 75, 0.16),
            inset 0 1px 0 rgba(255, 255, 255, 0.12);
          color: #ffffff;
          text-align: center;
          text-decoration: none;
          overflow: hidden;
          transition: transform 200ms ease, box-shadow 200ms ease, border-color 200ms ease;
        }

        .speciality-tile:not(.speciality-tile--inactive) {
          cursor: pointer;
        }

        .speciality-tile:not(.speciality-tile--inactive):hover,
        .speciality-tile:not(.speciality-tile--inactive):focus-visible {
          transform: translateY(-4px);
          border-color: rgba(255, 255, 255, 0.85);
          box-shadow:
            0 18px 32px rgba(4, 74, 75, 0.26),
            inset 0 1px 0 rgba(255, 255, 255, 0.18);
          outline: none;
        }

        .speciality-tile--inactive {
          cursor: default;
          background: linear-gradient(160deg, #128d8e 0%, #0d8182 55%, #0b7677 100%);
          opacity: 0.92;
        }

        /* Icon badge — frosted glass squircle, single crisp glyph */
        .speciality-icon {
          position: relative;
          display: grid;
          place-items: center;
          flex: 0 0 auto;
          width: 54px;
          height: 54px;
          border-radius: 16px;
          background: linear-gradient(155deg, rgba(255, 255, 255, 0.32) 0%, rgba(255, 255, 255, 0.1) 45%, rgba(255, 255, 255, 0.04) 100%);
          border: 1px solid rgba(255, 255, 255, 0.4);
          box-shadow:
            0 10px 20px rgba(3, 40, 41, 0.32),
            inset 0 1px 0 rgba(255, 255, 255, 0.55),
            inset 0 -8px 14px rgba(3, 55, 56, 0.28);
          overflow: hidden;
          transition: transform 220ms ease, box-shadow 220ms ease, background 220ms ease;
        }

        .speciality-icon::before {
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at 30% 22%, rgba(255, 255, 255, 0.55), transparent 55%);
          content: "";
          pointer-events: none;
        }

        .speciality-icon-glyph {
          position: relative;
          width: 52%;
          height: 52%;
          fill: none;
          stroke: #ffffff;
          stroke-linecap: round;
          stroke-linejoin: round;
          filter: drop-shadow(0 2px 4px rgba(2, 40, 41, 0.45));
        }



        /* Custom detailed medical icons need more visual area than Lucide glyphs */
        .speciality-icon-glyph.custom-medical-icon {
          width: 90% !important;
          height: 90% !important;
          max-width: none !important;
          max-height: none !important;
          filter: drop-shadow(0 1px 2px rgba(2, 40, 41, 0.18)) !important;
        }

        @media (min-width: 700px) {
          .speciality-icon-glyph.custom-medical-icon {
            width: 92% !important;
            height: 92% !important;
          }
        }

        @media (max-width: 699px) {
          .speciality-icon-glyph.custom-medical-icon {
            width: 92% !important;
            height: 92% !important;
          }
        }

        .speciality-tile:hover .speciality-icon {
          transform: translateY(-2px) scale(1.05);
          background: linear-gradient(155deg, rgba(255, 255, 255, 0.44) 0%, rgba(255, 255, 255, 0.16) 45%, rgba(255, 255, 255, 0.06) 100%);
          box-shadow:
            0 14px 26px rgba(3, 40, 41, 0.38),
            inset 0 1px 0 rgba(255, 255, 255, 0.65),
            inset 0 -8px 14px rgba(3, 55, 56, 0.3);
        }

        /* Name */
        .speciality-name {
          display: -webkit-box;
          -webkit-box-orient: vertical;
          -webkit-line-clamp: 2;
          overflow: hidden;
          max-width: 100%;
          font-size: 13.5px;
          font-weight: 800;
          line-height: 1.25;
          letter-spacing: -0.1px;
          color: #ffffff;
        }

        /* Live cue pill */
        .speciality-live-cue {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 5px;
          min-height: 24px;
          padding: 4px 11px;
          border: 1px solid rgba(255, 255, 255, 0.7);
          border-radius: 999px;
          background: linear-gradient(145deg, #ffffff 0%, #ddf3f3 100%);
          color: #0d8182;
          font-size: 10px;
          font-weight: 900;
          letter-spacing: 0.4px;
          line-height: 1;
          text-transform: uppercase;
          transition: background 180ms ease, color 180ms ease, transform 180ms ease;
        }

        .speciality-live-cue span {
          font-size: 11px;
          transition: transform 180ms ease;
        }

        .speciality-tile:hover .speciality-live-cue {
          background: #075f60;
          color: #ffffff;
          transform: translateY(-1px);
        }

        .speciality-tile:hover .speciality-live-cue span {
          transform: translateX(2px);
        }

        /* Coming soon pill (inactive tiles) */
        .speciality-soon-cue {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-height: 24px;
          padding: 4px 11px;
          border: 1px dashed rgba(255, 255, 255, 0.45);
          border-radius: 999px;
          color: rgba(255, 255, 255, 0.82);
          font-size: 9.5px;
          font-weight: 800;
          letter-spacing: 0.4px;
          line-height: 1;
          text-transform: uppercase;
        }

        /* =====================================================
           DESKTOP GRID (≥1100px): everything visible, no carousel
        ===================================================== */
        .speciality-desktop-grid {
          display: none;
        }

        .speciality-carousel-wrap,
        .speciality-see-all {
          display: block;
        }

        @media (min-width: 1100px) {
          .speciality-desktop-grid {
            display: grid;
            grid-template-columns: repeat(7, minmax(0, 1fr));
            gap: 14px;
          }

          .speciality-desktop-grid .speciality-tile {
            min-height: 150px;
          }

          .speciality-desktop-grid .speciality-icon {
            width: 58px;
            height: 58px;
            border-radius: 17px;
          }

          .speciality-desktop-grid .speciality-name {
            font-size: 14px;
          }

          .speciality-carousel-wrap,
          .speciality-see-all {
            display: none;
          }
        }

        @media (min-width: 1500px) {
          .speciality-desktop-grid {
            grid-template-columns: repeat(8, minmax(0, 1fr));
          }
        }

        /* =====================================================
           CAROUSEL (<1100px)
        ===================================================== */
        .speciality-carousel-wrap {
          width: 100%;
          overflow: hidden;
        }

        .speciality-carousel {
          display: flex;
          width: 100%;
          overflow-x: auto;
          scroll-snap-type: x mandatory;
          scroll-behavior: smooth;
          scrollbar-width: none;
          overscroll-behavior-x: contain;
        }

        .speciality-carousel::-webkit-scrollbar {
          display: none;
        }

        .speciality-carousel-page {
          flex: 0 0 100%;
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          grid-auto-rows: 1fr;
          gap: 10px;
          scroll-snap-align: start;
          scroll-snap-stop: always;
        }

        @media (min-width: 700px) and (max-width: 1099px) {
          .speciality-carousel-page {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }
        }

        .speciality-carousel-controls {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          margin-top: 14px;
        }

        .speciality-carousel-arrow {
          display: grid;
          place-items: center;
          width: 30px;
          height: 30px;
          padding: 0;
          border: 1px solid rgba(13, 129, 130, 0.2);
          border-radius: 50%;
          background: #eaf7f7;
          color: #0d8182;
          font-size: 13px;
          font-weight: 900;
          box-shadow: 0 4px 10px rgba(13, 129, 130, 0.08);
          cursor: pointer;
          transition: transform 180ms ease, background 180ms ease;
        }

        .speciality-carousel-arrow:disabled {
          opacity: 0.35;
          cursor: default;
        }

        .speciality-carousel-dots {
          display: flex;
          align-items: center;
          gap: 5px;
        }

        .speciality-carousel-dot {
          width: 6px;
          height: 6px;
          padding: 0;
          border: 0;
          border-radius: 999px;
          background: rgba(13, 129, 130, 0.25);
          cursor: pointer;
          transition: width 180ms ease, background 180ms ease;
        }

        .speciality-carousel-dot.is-active {
          width: 18px;
          background: #0d8182;
        }

        /* =====================================================
           SEE ALL CTA
        ===================================================== */
        .speciality-see-all {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          width: fit-content;
          min-height: 48px;
          margin: 22px auto 0;
          padding: 0 22px;
          border-radius: 999px;
          background: #0d8182;
          color: #fff;
          text-decoration: none;
          font-size: 13px;
          font-weight: 900;
          box-shadow: 0 10px 22px rgba(4, 74, 75, 0.18);
        }

        .speciality-see-all span {
          display: grid;
          place-items: center;
          width: 26px;
          height: 26px;
          border-radius: 50%;
          background: #fff;
          color: #0d8182;
        }

        /* =====================================================
           MOBILE (<700px)
        ===================================================== */
        @media (max-width: 699px) {
          .speciality-overview {
            padding: 34px max(12px, env(safe-area-inset-right)) 36px max(12px, env(safe-area-inset-left));
          }

          .speciality-overview::before {
            width: calc(100% - 24px);
            height: 3px;
          }

          .speciality-header {
            grid-template-columns: 1fr;
            gap: 10px;
            margin-bottom: 22px;
            padding-bottom: 20px;
          }

          .speciality-header h2 {
            font-size: 36px;
          }

          .speciality-header p {
            font-size: 14px;
            line-height: 1.55;
          }

          .speciality-carousel-page {
            gap: 9px;
          }

          .speciality-tile {
            min-height: 128px;
            padding: 14px 8px 12px;
            gap: 7px;
            border-radius: 13px;
          }

          .speciality-icon {
            width: 46px;
            height: 46px;
            border-radius: 14px;
          }

          .speciality-name {
            font-size: 12.5px;
          }

          .speciality-live-cue,
          .speciality-soon-cue {
            font-size: 8.5px;
            padding: 3px 8px;
            min-height: 20px;
          }

          .speciality-live-cue span {
            font-size: 9px;
          }

          .speciality-see-all {
            width: 100%;
            margin-top: 16px;
            border-radius: 12px;
          }
        }

        @media (max-width: 380px) {
          .speciality-tile {
            min-height: 118px;
          }

          .speciality-name {
            font-size: 11.5px;
          }
        }

        /* Touch devices: don't hold a hover state after tap */
        @media (hover: none) {
          .speciality-tile:hover {
            transform: none;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .speciality-carousel {
            scroll-behavior: auto;
          }

          .speciality-tile,
          .speciality-icon,
          .speciality-live-cue,
          .speciality-live-cue span {
            transition: none;
          }
        }

        /* =====================================================
           FINAL GAP + TYPOGRAPHY FIX
           - Removes reserved lazy-section whitespace
           - Removes unnecessary vertical real estate
           - Makes speciality names clearly readable
        ===================================================== */

        /* Remove homepage/lazy wrapper reserved height that creates the
           large white gap below this section before the next section. */
        .home-lazy-section:has(> .speciality-overview),
        .home-lazy-section:has(.speciality-overview) {
          min-height: 0 !important;
          height: auto !important;
          padding-bottom: 0 !important;
          margin-bottom: 0 !important;
        }

        .home-lazy-section:has(.speciality-overview) > .speciality-overview {
          min-height: 0 !important;
          height: auto !important;
          margin-bottom: 0 !important;
        }

        .speciality-overview,
        .speciality-container,
        .speciality-carousel-wrap,
        .speciality-carousel {
          min-height: 0 !important;
          height: auto !important;
        }

        /* Slightly tighter bottom spacing so next section starts immediately. */
        .speciality-overview {
          padding-bottom: 26px !important;
          margin-bottom: 0 !important;
        }

        /* Increase general speciality readability */
        .speciality-name {
          font-size: 15px !important;
          line-height: 1.24 !important;
          font-weight: 800 !important;
        }

        @media (min-width: 1100px) {
          .speciality-desktop-grid .speciality-name {
            font-size: 15px !important;
            line-height: 1.22 !important;
          }
        }

        @media (min-width: 1500px) {
          .speciality-desktop-grid .speciality-name {
            font-size: 15.5px !important;
          }
        }

        @media (max-width: 699px) {
          .speciality-overview {
            padding-bottom: 22px !important;
          }

          .speciality-tile {
            min-height: 112px !important;
            padding: 11px 8px 10px !important;
            gap: 7px !important;
          }

          .speciality-name {
            font-size: 14.5px !important;
            line-height: 1.22 !important;
          }

          .speciality-see-all {
            margin-top: 12px !important;
            min-height: 46px !important;
            font-size: 14px !important;
          }
        }

        @media (max-width: 380px) {
          .speciality-name {
            font-size: 14px !important;
          }
        }

        /* PREMIUM SUBTLE GLOSS — CARDS ONLY, NO DOME EFFECT */
        .speciality-tile,
        .speciality-tile--inactive {
          border: 1px solid rgba(7, 105, 107, .72) !important;
          border-top-color: rgba(255, 255, 255, .48) !important;
          border-bottom: 3px solid #07696a !important;
          background: linear-gradient(
            180deg,
            #24a6a7 0%,
            #169596 24%,
            #0d8384 58%,
            #087576 82%,
            #076d6e 100%
          ) !important;
          box-shadow:
            0 9px 17px rgba(4, 74, 75, .2),
            inset 0 1px 0 rgba(255, 255, 255, .34),
            inset 0 -4px 7px rgba(3, 75, 77, .16) !important;
        }

        .speciality-tile--inactive {
          opacity: .94 !important;
          background: linear-gradient(
            180deg,
            #209fa0 0%,
            #148f90 27%,
            #0d8182 60%,
            #0a7475 100%
          ) !important;
        }

        .speciality-tile:not(.speciality-tile--inactive):hover,
        .speciality-tile:not(.speciality-tile--inactive):focus-visible {
          border-color: rgba(255, 255, 255, .62) !important;
          border-bottom-color: #056061 !important;
          background: linear-gradient(
            180deg,
            #31b2b3 0%,
            #1b9fa0 28%,
            #10898a 62%,
            #087273 100%
          ) !important;
          box-shadow:
            0 15px 27px rgba(4, 74, 75, .27),
            inset 0 1px 0 rgba(255, 255, 255, .42),
            inset 0 -5px 8px rgba(3, 75, 77, .18) !important;
        }

        .speciality-live-cue {
          background: linear-gradient(180deg, #ffffff 0%, #e3f5f4 100%) !important;
          box-shadow:
            0 4px 9px rgba(3, 67, 69, .18),
            inset 0 1px 0 #ffffff !important;
        }


        /* =====================================================
           RESPONSIVE SPECIALITY CAROUSEL
           Desktop/tablet: 8 cards = 4 columns × 2 rows
           Mobile: 4 cards = 2 columns × 2 rows
           Auto-scroll + touch swipe
           ===================================================== */

        .speciality-desktop-grid {
          display: none !important;
        }

        .speciality-carousel-wrap {
          display: block !important;
          width: 100% !important;
          overflow: hidden !important;
        }

        .speciality-see-all {
          display: flex !important;
        }

        .speciality-carousel {
          display: flex !important;
          width: 100% !important;
          overflow-x: auto !important;
          overflow-y: hidden !important;
          scroll-snap-type: x mandatory !important;
          scroll-behavior: smooth !important;
          scrollbar-width: none !important;
          -webkit-overflow-scrolling: touch !important;
          overscroll-behavior-x: contain !important;
          touch-action: pan-x pan-y !important;
        }

        .speciality-carousel::-webkit-scrollbar {
          display: none !important;
        }

        .speciality-carousel-page {
          flex: 0 0 100% !important;
          width: 100% !important;
          display: grid !important;
          grid-template-columns: repeat(4, minmax(0, 1fr)) !important;
          grid-template-rows: repeat(2, minmax(0, 1fr)) !important;
          grid-auto-rows: 1fr !important;
          gap: 14px !important;
          scroll-snap-align: start !important;
          scroll-snap-stop: always !important;
        }

        .speciality-carousel-page .speciality-tile {
          min-height: 138px !important;
          padding: 16px 10px 14px !important;
        }

        @media (min-width: 700px) and (max-width: 1099px) {
          .speciality-carousel-page {
            grid-template-columns: repeat(4, minmax(0, 1fr)) !important;
            grid-template-rows: repeat(2, minmax(0, 1fr)) !important;
            gap: 10px !important;
          }

          .speciality-carousel-page .speciality-tile {
            min-height: 125px !important;
          }
        }

        @media (max-width: 699px) {
          .speciality-carousel-page {
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
            grid-template-rows: repeat(2, minmax(0, 1fr)) !important;
            gap: 9px !important;
          }

          .speciality-carousel-page .speciality-tile {
            min-height: 112px !important;
          }

          .speciality-carousel-controls {
            margin-top: 12px !important;
          }
        }


        /* =====================================================
           FINAL SMALL CLICK CUE
           Replaces the large "View Department" with a smaller,
           cleaner clickable hint.
           ===================================================== */
        .speciality-live-cue {
          display: inline-flex !important;
          align-items: center !important;
          justify-content: center !important;
          gap: 6px !important;
          min-height: 22px !important;
          margin-top: 2px !important;
          padding: 3px 8px !important;

          border: 1px solid rgba(13, 129, 130, 0.16) !important;
          border-radius: 999px !important;

          background: #f2fbfb !important;
          box-shadow: none !important;
          color: #0d8182 !important;

          font-size: 0 !important;
          font-weight: 800 !important;
          letter-spacing: 0 !important;
          line-height: 1 !important;
          text-transform: none !important;
        }

        .speciality-live-cue-text {
          display: inline-block !important;
          color: #0d8182 !important;
          font-size: 9.5px !important;
          font-weight: 800 !important;
          letter-spacing: 0.15px !important;
          line-height: 1 !important;
          text-transform: uppercase !important;
        }

        .speciality-live-cue-icon {
          display: grid !important;
          place-items: center !important;
          width: 16px !important;
          height: 16px !important;
          border-radius: 999px !important;
          background: #0d8182 !important;
          color: #ffffff !important;
          font-size: 9px !important;
          line-height: 1 !important;
          font-weight: 900 !important;
          flex: 0 0 auto !important;
        }

        .speciality-tile:hover .speciality-live-cue,
        .speciality-tile:focus-visible .speciality-live-cue {
          background: #0d8182 !important;
          border-color: #0d8182 !important;
          color: #ffffff !important;
        }

        .speciality-tile:hover .speciality-live-cue-text,
        .speciality-tile:focus-visible .speciality-live-cue-text {
          color: #ffffff !important;
        }

        .speciality-tile:hover .speciality-live-cue-icon,
        .speciality-tile:focus-visible .speciality-live-cue-icon {
          background: #ffffff !important;
          color: #0d8182 !important;
        }

        @media (max-width: 699px) {
          .speciality-live-cue {
            min-height: 20px !important;
            padding: 2px 7px !important;
            gap: 5px !important;
          }

          .speciality-live-cue-text {
            font-size: 8.5px !important;
          }

          .speciality-live-cue-icon {
            width: 14px !important;
            height: 14px !important;
            font-size: 8px !important;
          }
        }


        /* =====================================================
           FINAL CLICK INDICATION — NAME + MICRO CHEVRON
           Example: Cardiology ›
           ===================================================== */

        .speciality-name {
          display: inline-flex !important;
          align-items: center !important;
          justify-content: center !important;
          gap: 5px !important;
        }

        .speciality-name-chevron {
          display: inline-block !important;
          flex: 0 0 auto !important;
          color: #ffffff !important;
          font-size: 18px !important;
          font-weight: 700 !important;
          line-height: 1 !important;
          transform: translateY(-1px);
          transition: transform 180ms ease, opacity 180ms ease !important;
          opacity: 0.9;
        }

        .speciality-tile:hover .speciality-name-chevron,
        .speciality-tile:focus-visible .speciality-name-chevron {
          transform: translate(3px, -1px) !important;
          opacity: 1;
        }

        /* Hide the previous cue styles completely */
        .speciality-live-cue,
        .speciality-live-cue-text,
        .speciality-live-cue-icon {
          display: none !important;
        }

        @media (max-width: 699px) {
          .speciality-name {
            gap: 4px !important;
          }

          .speciality-name-chevron {
            font-size: 16px !important;
          }
        }


        /* Slightly larger chevron for better visibility */
        .speciality-name-chevron {
          font-size: 22px !important;
          font-weight: 800 !important;
          margin-left: 2px !important;
          opacity: 1 !important;
        }

        @media (max-width: 699px) {
          .speciality-name-chevron {
            font-size: 19px !important;
          }
        }


        /* Enhanced chevron visibility */
        .speciality-name-chevron {
          font-size: 25px !important;
          font-weight: 900 !important;
          margin-left: 3px !important;
          opacity: 1 !important;
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.14) !important;
          transform: translateY(-1px) !important;
        }

        .speciality-tile:hover .speciality-name-chevron,
        .speciality-tile:focus-visible .speciality-name-chevron {
          transform: translate(4px, -1px) scale(1.05) !important;
        }

        @media (max-width: 699px) {
          .speciality-name-chevron {
            font-size: 22px !important;
            margin-left: 2px !important;
          }
        }


        /* Final larger chevron */
        .speciality-name-chevron {
          font-size: 28px !important;
          font-weight: 900 !important;
          margin-left: 6px !important;
          opacity: 1 !important;
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.16) !important;
          transform: translateY(-1px) !important;
        }

        .speciality-tile:hover .speciality-name-chevron,
        .speciality-tile:focus-visible .speciality-name-chevron {
          transform: translate(4px, -1px) scale(1.06) !important;
        }

        @media (max-width: 699px) {
          .speciality-name-chevron {
            font-size: 24px !important;
            margin-left: 3px !important;
          }
        }


        /* Extra noticeable chevron */
        .speciality-name-chevron {
          font-size: 34px !important;
          font-weight: 900 !important;
          margin-left: 5px !important;
          opacity: 1 !important;
          text-shadow: 0 2px 3px rgba(0, 0, 0, 0.18) !important;
          transform: translateY(-1px) !important;
        }

        .speciality-tile:hover .speciality-name-chevron,
        .speciality-tile:focus-visible .speciality-name-chevron {
          transform: translate(5px, -1px) scale(1.08) !important;
        }

        @media (max-width: 699px) {
          .speciality-name-chevron {
            font-size: 29px !important;
            margin-left: 6px !important;
          }
        }


        /* =====================================================
           FINAL CLICK INDICATION — BIG ARROW BESIDE ICON
           ===================================================== */

        .speciality-icon-row {
          display: inline-flex !important;
          align-items: center !important;
          justify-content: center !important;
          gap: 10px !important;
        }

        .speciality-icon-arrow {
          display: inline-flex !important;
          align-items: center !important;
          justify-content: center !important;

          color: #ffffff !important;
          font-size: 64px !important;
          font-weight: 900 !important;
          line-height: 0.72 !important;

          margin-left: 6px !important;
          transform: translateY(-1px) !important;
          text-shadow: 0 2px 3px rgba(0,0,0,.18) !important;

          transition: transform 180ms ease, opacity 180ms ease !important;
          opacity: 1 !important;
          pointer-events: none !important;
        }

        .speciality-tile:hover .speciality-icon-arrow,
        .speciality-tile:focus-visible .speciality-icon-arrow {
          transform: translate(5px, -1px) scale(1.08) !important;
        }

        /* Remove previous name chevron if any old styles remain */
        .speciality-name-chevron {
          display: none !important;
        }

        @media (max-width: 699px) {
          .speciality-icon-row {
            gap: 8px !important;
          }

          .speciality-icon-arrow {
            font-size: 52px !important;
          }
        }


        /* =====================================================
           FINAL OVERRIDE — VERY LARGE, CLEAR CLICK ARROW
           ===================================================== */
        .speciality-icon-row {
          gap: 14px !important;
        }

        .speciality-icon-arrow {
          display: inline-flex !important;
          align-items: center !important;
          justify-content: center !important;

          width: 64px !important;
          min-width: 64px !important;
          height: 54px !important;

          color: #ffffff !important;
          font-family: Arial, Helvetica, sans-serif !important;
          font-size: 58px !important;
          font-weight: 700 !important;
          line-height: 1 !important;

          margin-left: 4px !important;
          letter-spacing: 0 !important;
          opacity: 1 !important;
          text-shadow: 0 2px 4px rgba(0, 0, 0, 0.22) !important;

          transform: translateY(-2px) !important;
          transition: transform 180ms ease !important;
          pointer-events: none !important;
        }

        .speciality-tile:hover .speciality-icon-arrow,
        .speciality-tile:focus-visible .speciality-icon-arrow {
          transform: translate(8px, -2px) scale(1.08) !important;
        }

        @media (max-width: 699px) {
          .speciality-icon-row {
            gap: 10px !important;
          }

          .speciality-icon-arrow {
            width: 54px !important;
            min-width: 54px !important;
            height: 48px !important;
            font-size: 50px !important;
          }
        }


        /* =====================================================
           FINAL OVERRIDE — ARROW MATCHES ICON SIZE
           ===================================================== */
        .speciality-icon-row {
          gap: 10px !important;
        }

        .speciality-icon-arrow {
          width: 54px !important;
          min-width: 54px !important;
          height: 54px !important;

          font-size: 50px !important;
          line-height: 1 !important;
          margin-left: 0 !important;

          display: inline-flex !important;
          align-items: center !important;
          justify-content: center !important;

          transform: translateY(-1px) !important;
        }

        @media (max-width: 699px) {
          .speciality-icon-row {
            gap: 8px !important;
          }

          .speciality-icon-arrow {
            width: 46px !important;
            min-width: 46px !important;
            height: 46px !important;
            font-size: 43px !important;
          }
        }


        /* =====================================================
           FINAL OVERRIDE — ARROW SLIGHTLY SMALLER THAN ICON
           ===================================================== */
        .speciality-icon-row {
          gap: 9px !important;
        }

        .speciality-icon-arrow {
          width: 44px !important;
          min-width: 44px !important;
          height: 44px !important;

          font-size: 40px !important;
          line-height: 1 !important;
          margin-left: 0 !important;

          display: inline-flex !important;
          align-items: center !important;
          justify-content: center !important;

          transform: translateY(-1px) !important;
        }

        @media (max-width: 699px) {
          .speciality-icon-row {
            gap: 7px !important;
          }

          .speciality-icon-arrow {
            width: 38px !important;
            min-width: 38px !important;
            height: 38px !important;
            font-size: 35px !important;
          }
        }


        /* =====================================================
           FINAL ARROW FIX — SIMPLE ">" ONLY
           ===================================================== */
        .speciality-icon-row {
          gap: 10px !important;
        }

        .speciality-icon-arrow {
          display: inline-flex !important;
          align-items: center !important;
          justify-content: center !important;

          width: 34px !important;
          min-width: 34px !important;
          height: 44px !important;

          color: #ffffff !important;
          font-family: Arial, Helvetica, sans-serif !important;
          font-size: 38px !important;
          font-weight: 700 !important;
          line-height: 1 !important;

          margin-left: 0 !important;
          opacity: 1 !important;
          text-shadow: 0 1px 2px rgba(0,0,0,.16) !important;
          transform: translateY(-1px) !important;
          pointer-events: none !important;
        }

        .speciality-tile:hover .speciality-icon-arrow,
        .speciality-tile:focus-visible .speciality-icon-arrow {
          transform: translate(4px, -1px) scale(1.05) !important;
        }

        @media (max-width: 699px) {
          .speciality-icon-row {
            gap: 8px !important;
          }

          .speciality-icon-arrow {
            width: 30px !important;
            min-width: 30px !important;
            height: 38px !important;
            font-size: 34px !important;
          }
        }


        /* =====================================================
           FINAL ARROW + ICON ALIGNMENT
           - icon stays centered
           - arrow thinner
           - arrow one size smaller
           ===================================================== */
        .speciality-icon-row {
          position: relative !important;
          display: flex !important;
          align-items: center !important;
          justify-content: center !important;
          width: 100% !important;
        }

        .speciality-icon {
          margin: 0 auto !important;
        }

        .speciality-icon-arrow {
          position: absolute !important;
          left: calc(50% + 34px) !important;

          display: inline-flex !important;
          align-items: center !important;
          justify-content: center !important;

          width: 28px !important;
          min-width: 28px !important;
          height: 36px !important;

          color: #ffffff !important;
          font-family: Arial, Helvetica, sans-serif !important;
          font-size: 32px !important;
          font-weight: 400 !important;
          line-height: 1 !important;

          margin: 0 !important;
          opacity: 0.95 !important;
          text-shadow: none !important;
          transform: translateY(-1px) !important;
          pointer-events: none !important;
        }

        .speciality-tile:hover .speciality-icon-arrow,
        .speciality-tile:focus-visible .speciality-icon-arrow {
          transform: translate(3px, -1px) !important;
        }

        @media (max-width: 699px) {
          .speciality-icon-arrow {
            left: calc(50% + 29px) !important;
            width: 24px !important;
            min-width: 24px !important;
            height: 32px !important;
            font-size: 28px !important;
            font-weight: 400 !important;
          }
        }


        /* =====================================================
           FINAL ARROW STYLE FIX
           Match the requested look: small white circular button
           with teal right-arrow.
        ===================================================== */
        .speciality-icon-row {
          display: inline-flex !important;
          align-items: center !important;
          justify-content: center !important;
          gap: 10px !important;
        }

        .speciality-icon-arrow {
          display: inline-flex !important;
          align-items: center !important;
          justify-content: center !important;
          width: 42px !important;
          height: 42px !important;
          flex: 0 0 42px !important;
          border-radius: 999px !important;
          background: rgba(255, 255, 255, 0.88) !important;
          border: 1px solid rgba(255, 255, 255, 0.75) !important;
          color: #0d8182 !important;
          font-size: 24px !important;
          font-weight: 700 !important;
          line-height: 1 !important;
          margin-left: 0 !important;
          box-shadow:
            0 8px 16px rgba(3, 52, 53, 0.22),
            inset 0 1px 0 rgba(255, 255, 255, 0.75) !important;
          text-shadow: none !important;
          transform: none !important;
          opacity: 1 !important;
          pointer-events: none !important;
          transition: transform 180ms ease, background 180ms ease, box-shadow 180ms ease !important;
        }

        .speciality-tile:hover .speciality-icon-arrow,
        .speciality-tile:focus-visible .speciality-icon-arrow {
          transform: translateX(2px) !important;
          background: #ffffff !important;
          box-shadow:
            0 10px 18px rgba(3, 52, 53, 0.26),
            inset 0 1px 0 rgba(255, 255, 255, 0.9) !important;
        }

        @media (max-width: 699px) {
          .speciality-icon-row {
            gap: 8px !important;
          }

          .speciality-icon-arrow {
            width: 36px !important;
            height: 36px !important;
            flex-basis: 36px !important;
            font-size: 21px !important;
          }
        }

        @media (max-width: 380px) {
          .speciality-icon-arrow {
            width: 32px !important;
            height: 32px !important;
            flex-basis: 32px !important;
            font-size: 19px !important;
          }
        }


        /* =====================================================
           EXACT REFERENCE ARROW
           Same visual treatment as Quick Action card arrows.
        ===================================================== */
        .speciality-icon-arrow {
          position: static !important;
          display: inline-flex !important;
          align-items: center !important;
          justify-content: center !important;
          width: 34px !important;
          height: 34px !important;
          min-width: 34px !important;
          flex: 0 0 34px !important;
          margin: 0 !important;
          border: 1px solid rgba(255,255,255,.85) !important;
          border-radius: 50% !important;
          background: #ffffff !important;
          color: #0D8182 !important;
          box-shadow: 0 6px 14px rgba(3,56,61,.2) !important;
          opacity: 1 !important;
          text-shadow: none !important;
          transform: none !important;
          pointer-events: none !important;
        }

        .speciality-icon-arrow svg {
          width: 17px !important;
          height: 17px !important;
          stroke-width: 2.3 !important;
        }

        .speciality-tile:hover .speciality-icon-arrow,
        .speciality-tile:focus-visible .speciality-icon-arrow {
          transform: translateX(3px) !important;
          background: #ffffff !important;
        }

        @media (max-width: 699px) {
          .speciality-icon-row {
            gap: 8px !important;
          }

          .speciality-icon-arrow {
            width: 32px !important;
            height: 32px !important;
            min-width: 32px !important;
            flex-basis: 32px !important;
          }

          .speciality-icon-arrow svg {
            width: 16px !important;
            height: 16px !important;
          }
        }

        @media (max-width: 380px) {
          .speciality-icon-arrow {
            width: 28px !important;
            height: 28px !important;
            min-width: 28px !important;
            flex-basis: 28px !important;
          }

          .speciality-icon-arrow svg {
            width: 15px !important;
            height: 15px !important;
          }
        }


        /* =====================================================
           DESIGN CONTINUITY WITH QUICK ACTION CARDS
           Same centered hierarchy + bottom circular arrow.
        ===================================================== */

        .speciality-tile {
          display: flex !important;
          flex-direction: column !important;
          align-items: center !important;
          justify-content: center !important;
          text-align: center !important;
          min-height: 142px !important;
          padding: 18px 14px 16px !important;
          border-radius: 18px !important;
          background: #0D8182 !important;
          border: 1px solid rgba(255,255,255,.26) !important;
          border-bottom: 4px solid #086D6E !important;
          box-shadow:
            0 10px 0 rgba(6,96,104,.10),
            0 16px 30px rgba(3,56,61,.20),
            inset 0 1px 0 rgba(255,255,255,.20) !important;
        }

        .speciality-icon-row {
          display: flex !important;
          align-items: center !important;
          justify-content: center !important;
          width: 100% !important;
          margin: 0 0 9px !important;
        }

        .speciality-icon {
          width: 48px !important;
          height: 48px !important;
          border-radius: 14px !important;
          background: rgba(255,255,255,.12) !important;
          border: 1px solid rgba(255,255,255,.34) !important;
          box-shadow:
            inset 0 1px 0 rgba(255,255,255,.16),
            0 8px 18px rgba(0,0,0,.08) !important;
        }

        .speciality-name {
          display: block !important;
          width: 100% !important;
          margin: 0 !important;
          color: #ffffff !important;
          text-align: center !important;
          font-size: 15px !important;
          font-weight: 800 !important;
          line-height: 1.2 !important;
          overflow-wrap: break-word !important;
          word-break: normal !important;
        }

        .speciality-icon-arrow {
          position: static !important;
          display: inline-flex !important;
          align-items: center !important;
          justify-content: center !important;
          width: 36px !important;
          height: 36px !important;
          min-width: 36px !important;
          flex: 0 0 36px !important;
          margin: 12px auto 0 !important;
          border: 1px solid rgba(255,255,255,.85) !important;
          border-radius: 50% !important;
          background: #ffffff !important;
          color: #0D8182 !important;
          box-shadow: 0 6px 14px rgba(3,56,61,.2) !important;
          transform: none !important;
          opacity: 1 !important;
        }

        .speciality-icon-arrow svg {
          width: 17px !important;
          height: 17px !important;
          stroke-width: 2.2 !important;
        }

        .speciality-tile:hover .speciality-icon-arrow,
        .speciality-tile:focus-visible .speciality-icon-arrow {
          transform: translateX(3px) !important;
        }

        .speciality-tile--inactive {
          justify-content: center !important;
        }

        @media (max-width: 699px) {
          .speciality-tile {
            min-height: 136px !important;
            padding: 14px 10px 13px !important;
          }

          .speciality-icon {
            width: 44px !important;
            height: 44px !important;
          }

          .speciality-name {
            font-size: 14px !important;
          }

          .speciality-icon-arrow {
            width: 34px !important;
            height: 34px !important;
            min-width: 34px !important;
            flex-basis: 34px !important;
            margin-top: 10px !important;
          }
        }

        @media (max-width: 380px) {
          .speciality-tile {
            min-height: 128px !important;
          }

          .speciality-name {
            font-size: 13px !important;
          }

          .speciality-icon-arrow {
            width: 32px !important;
            height: 32px !important;
            min-width: 32px !important;
            flex-basis: 32px !important;
          }
        }


        /* =====================================================
           FINAL SIZE + CENTERING TWEAK
        ===================================================== */
        .speciality-icon {
          width: 40px !important;
          height: 40px !important;
          border-radius: 12px !important;
        }

        .speciality-icon-glyph {
          width: 50% !important;
          height: 50% !important;
        }

        .speciality-icon-glyph.custom-medical-icon {
          width: 78% !important;
          height: 78% !important;
        }

        .speciality-name {
          text-align: center !important;
          justify-content: center !important;
          align-items: center !important;
          margin-left: auto !important;
          margin-right: auto !important;
          width: 100% !important;
        }

        @media (max-width: 699px) {
          .speciality-icon {
            width: 36px !important;
            height: 36px !important;
            border-radius: 11px !important;
          }

          .speciality-icon-glyph.custom-medical-icon {
            width: 76% !important;
            height: 76% !important;
          }

          .speciality-name {
            text-align: center !important;
          }
        }

        @media (max-width: 380px) {
          .speciality-icon {
            width: 34px !important;
            height: 34px !important;
          }
        }


        /* =====================================================
           FINAL SMALL ARROW PATTERN
           Keep the same layout pattern, only change the arrow
           to a small white circular button like the reference.
        ===================================================== */
        .speciality-icon-row {
          display: inline-flex !important;
          align-items: center !important;
          justify-content: center !important;
          gap: 10px !important;
          width: 100% !important;
          margin: 0 0 10px !important;
        }

        .speciality-name {
          text-align: center !important;
          margin: 0 auto !important;
          width: 100% !important;
        }

        .speciality-icon-arrow {
          position: static !important;
          display: inline-flex !important;
          align-items: center !important;
          justify-content: center !important;
          width: 30px !important;
          height: 30px !important;
          min-width: 30px !important;
          flex: 0 0 30px !important;
          margin: 0 !important;
          border: 1px solid rgba(255,255,255,.9) !important;
          border-radius: 50% !important;
          background: #ffffff !important;
          color: #0D8182 !important;
          box-shadow: 0 5px 12px rgba(3,56,61,.16) !important;
          opacity: 1 !important;
          transform: none !important;
          pointer-events: none !important;
        }

        .speciality-icon-arrow svg {
          width: 15px !important;
          height: 15px !important;
          stroke-width: 2.3 !important;
        }

        .speciality-tile:hover .speciality-icon-arrow,
        .speciality-tile:focus-visible .speciality-icon-arrow {
          transform: translateX(2px) !important;
          background: #ffffff !important;
        }

        /* Disable previous text-chevron pattern if any older styles remain */
        .speciality-name-chevron,
        .speciality-live-cue,
        .speciality-live-cue-text,
        .speciality-live-cue-icon {
          display: none !important;
        }

        @media (max-width: 699px) {
          .speciality-icon-row {
            gap: 8px !important;
            margin-bottom: 9px !important;
          }

          .speciality-icon-arrow {
            width: 27px !important;
            height: 27px !important;
            min-width: 27px !important;
            flex-basis: 27px !important;
          }

          .speciality-icon-arrow svg {
            width: 13px !important;
            height: 13px !important;
          }
        }

        @media (max-width: 380px) {
          .speciality-icon-arrow {
            width: 25px !important;
            height: 25px !important;
            min-width: 25px !important;
            flex-basis: 25px !important;
          }

          .speciality-icon-arrow svg {
            width: 12px !important;
            height: 12px !important;
          }
        }


        /* =====================================================
           FINAL CENTERING FIX
           Arrow must NOT affect icon/text centering.
        ===================================================== */
        .speciality-icon-row {
          position: relative !important;
          display: grid !important;
          place-items: center !important;
          width: 100% !important;
          margin: 0 0 9px !important;
        }

        .speciality-icon {
          margin: 0 auto !important;
        }

        .speciality-name {
          display: block !important;
          width: 100% !important;
          margin: 0 auto !important;
          padding: 0 8px !important;
          text-align: center !important;
        }

        .speciality-icon-arrow {
          position: absolute !important;
          top: 50% !important;
          right: 16px !important;
          transform: translateY(-50%) !important;
          width: 28px !important;
          height: 28px !important;
          min-width: 28px !important;
          flex: none !important;
          margin: 0 !important;
          display: inline-flex !important;
          align-items: center !important;
          justify-content: center !important;
          border-radius: 50% !important;
          background: rgba(255,255,255,.78) !important;
          border: 1px solid rgba(255,255,255,.62) !important;
          color: #0D8182 !important;
          box-shadow: 0 4px 10px rgba(3,56,61,.12) !important;
          pointer-events: none !important;
        }

        .speciality-icon-arrow svg {
          width: 14px !important;
          height: 14px !important;
          stroke-width: 2.3 !important;
        }

        .speciality-tile:hover .speciality-icon-arrow,
        .speciality-tile:focus-visible .speciality-icon-arrow {
          transform: translate(2px, -50%) !important;
          background: rgba(255,255,255,.88) !important;
        }

        @media (max-width: 699px) {
          .speciality-icon-row {
            margin-bottom: 8px !important;
          }

          .speciality-icon-arrow {
            right: 10px !important;
            width: 25px !important;
            height: 25px !important;
            min-width: 25px !important;
          }

          .speciality-icon-arrow svg {
            width: 12px !important;
            height: 12px !important;
          }

          .speciality-name {
            padding: 0 6px !important;
          }
        }

        @media (max-width: 380px) {
          .speciality-icon-arrow {
            right: 7px !important;
            width: 23px !important;
            height: 23px !important;
            min-width: 23px !important;
          }
        }


        /* =====================================================
           FINAL REFERENCE MATCH — QUICK ACTION CARD STYLE
           Icon -> title -> circular arrow below
        ===================================================== */
        .speciality-tile,
        .speciality-tile--inactive {
          position: relative !important;
          display: flex !important;
          flex-direction: column !important;
          align-items: center !important;
          justify-content: center !important;
          gap: 9px !important;
          min-height: 143px !important;
          padding: 14px 10px 12px !important;
          border: 1px solid rgba(5, 105, 107, .72) !important;
          border-top-color: rgba(255, 255, 255, .38) !important;
          border-bottom: 3px solid #066768 !important;
          border-radius: 15px !important;
          background: linear-gradient(180deg,#22a3a4 0%,#138f90 35%,#0D8182 62%,#087475 100%) !important;
          box-shadow: 0 8px 15px rgba(5,82,84,.20), inset 0 1px 0 rgba(255,255,255,.28), inset 0 -3px 5px rgba(4,87,89,.14) !important;
          color: #ffffff !important;
          text-align: center !important;
          text-decoration: none !important;
          overflow: hidden !important;
          transition: transform .2s ease, box-shadow .2s ease, background .2s ease !important;
        }
        .speciality-tile:not(.speciality-tile--inactive):hover,
        .speciality-tile:not(.speciality-tile--inactive):focus-visible {
          transform: translateY(-3px) !important;
          background: linear-gradient(180deg,#2badae 0%,#179798 38%,#0d8384 65%,#087172 100%) !important;
          box-shadow: 0 12px 21px rgba(5,82,84,.25), inset 0 1px 0 rgba(255,255,255,.34), inset 0 -3px 5px rgba(4,87,89,.16) !important;
          outline: none !important;
        }
        .speciality-icon-row {
          display:flex !important; align-items:center !important; justify-content:center !important; width:100% !important; margin:0 !important;
        }
        .speciality-icon {
          display:grid !important; place-items:center !important; width:48px !important; height:48px !important; flex:0 0 48px !important; margin:0 auto !important;
          border:1px solid rgba(255,255,255,.34) !important; border-radius:14px !important; background:rgba(255,255,255,.12) !important;
          box-shadow: inset 0 1px 0 rgba(255,255,255,.16), 0 8px 18px rgba(0,0,0,.08) !important;
        }
        .speciality-name {
          display:block !important; width:100% !important; min-height:36px !important; margin:0 !important; color:#fff !important; font-size:14px !important; font-weight:800 !important; line-height:1.22 !important; text-align:center !important;
        }
        .speciality-icon-arrow {
          position:static !important; display:inline-flex !important; align-items:center !important; justify-content:center !important;
          width:28px !important; height:28px !important; min-width:28px !important; flex:0 0 28px !important; margin:0 auto !important;
          border:1px solid rgba(255,255,255,.85) !important; border-radius:50% !important; background:#fff !important; color:#0D8182 !important;
          box-shadow:0 6px 14px rgba(3,56,61,.2) !important; opacity:1 !important; transform:none !important; pointer-events:none !important;
        }
        .speciality-icon-arrow svg { width:15px !important; height:15px !important; stroke-width:2.3 !important; }
        .speciality-tile:hover .speciality-icon-arrow,
        .speciality-tile:focus-visible .speciality-icon-arrow { transform: translateX(3px) !important; }
        @media (max-width:699px) {
          .speciality-tile,.speciality-tile--inactive { min-height:143px !important; padding:10px 8px !important; gap:9px !important; border-radius:15px !important; }
          .speciality-icon { width:38px !important; height:38px !important; flex-basis:38px !important; border-radius:12px !important; }
          .speciality-name { min-height:38px !important; font-size:14px !important; line-height:1.22 !important; }
          .speciality-icon-arrow { width:28px !important; height:28px !important; min-width:28px !important; flex-basis:28px !important; margin:0 auto !important; }
        }


        /* =====================================================
           FINAL COMPACT OVERRIDE
           Same Quick Action reference style, tighter spacing
        ===================================================== */
        .speciality-overview {
          padding-top: 42px !important;
          padding-bottom: 20px !important;
        }

        .speciality-header {
          margin-bottom: 22px !important;
          padding-bottom: 18px !important;
        }

        .speciality-carousel-page {
          gap: 8px !important;
        }

        .speciality-tile,
        .speciality-tile--inactive {
          min-height: 118px !important;
          padding: 10px 8px 9px !important;
          gap: 6px !important;
          border-radius: 13px !important;
        }

        .speciality-icon {
          width: 40px !important;
          height: 40px !important;
          flex-basis: 40px !important;
          border-radius: 11px !important;
        }

        .speciality-icon-glyph {
          width: 20px !important;
          height: 20px !important;
        }

        .speciality-icon-glyph.custom-medical-icon {
          width: 88% !important;
          height: 88% !important;
        }

        .speciality-name {
          min-height: 30px !important;
          font-size: 13px !important;
          line-height: 1.18 !important;
        }

        .speciality-icon-arrow {
          width: 24px !important;
          height: 24px !important;
          min-width: 24px !important;
          flex-basis: 24px !important;
          margin-top: 1px !important;
        }

        .speciality-icon-arrow svg {
          width: 13px !important;
          height: 13px !important;
        }

        .speciality-carousel-controls {
          margin-top: 10px !important;
        }

        .speciality-see-all {
          min-height: 42px !important;
          margin-top: 10px !important;
          padding: 0 18px !important;
          font-size: 12.5px !important;
        }

        @media (max-width: 699px) {
          .speciality-overview {
            padding-top: 28px !important;
            padding-bottom: 16px !important;
          }

          .speciality-header {
            margin-bottom: 16px !important;
            padding-bottom: 14px !important;
          }

          .speciality-header h2 {
            font-size: 32px !important;
          }

          .speciality-header p {
            font-size: 13px !important;
          }

          .speciality-carousel-page {
            gap: 7px !important;
          }

          .speciality-tile,
          .speciality-tile--inactive {
            min-height: 108px !important;
            padding: 8px 6px 7px !important;
            gap: 5px !important;
            border-radius: 12px !important;
          }

          .speciality-icon {
            width: 34px !important;
            height: 34px !important;
            flex-basis: 34px !important;
            border-radius: 10px !important;
          }

          .speciality-icon-glyph {
            width: 18px !important;
            height: 18px !important;
          }

          .speciality-icon-glyph.custom-medical-icon {
            width: 88% !important;
            height: 88% !important;
          }

          .speciality-name {
            min-height: 28px !important;
            font-size: 12.5px !important;
            line-height: 1.16 !important;
          }

          .speciality-icon-arrow {
            width: 22px !important;
            height: 22px !important;
            min-width: 22px !important;
            flex-basis: 22px !important;
          }

          .speciality-icon-arrow svg {
            width: 12px !important;
            height: 12px !important;
          }

          .speciality-carousel-controls {
            margin-top: 8px !important;
          }

          .speciality-see-all {
            min-height: 40px !important;
            margin-top: 8px !important;
          }
        }


        /* =====================================================
           FINAL TEXT SIZE BOOST
           Keep compact cards, improve speciality readability
        ===================================================== */
        .speciality-name {
          font-size: 14.5px !important;
          line-height: 1.2 !important;
          font-weight: 800 !important;
        }

        @media (max-width: 699px) {
          .speciality-name {
            font-size: 13.8px !important;
            line-height: 1.18 !important;
          }
        }

        @media (max-width: 380px) {
          .speciality-name {
            font-size: 13.4px !important;
          }
        }


        /* =====================================================
           FINAL TEXT SIZE BOOST — STRONGER
        ===================================================== */
        .speciality-name {
          font-size: 16px !important;
          line-height: 1.2 !important;
          font-weight: 800 !important;
        }

        @media (max-width: 699px) {
          .speciality-name {
            font-size: 15px !important;
            line-height: 1.18 !important;
          }
        }

        @media (max-width: 380px) {
          .speciality-name {
            font-size: 14.5px !important;
          }
        }


        /* =====================================================
           FINAL CENTERING FIX
           Keep icon + title vertically centered.
           Arrow sits lower and no longer pushes content upward.
        ===================================================== */
        .speciality-tile,
        .speciality-tile--inactive {
          position: relative !important;
          justify-content: center !important;
          padding-top: 10px !important;
          padding-bottom: 28px !important;
          gap: 5px !important;
        }

        .speciality-icon-row {
          margin: 0 !important;
        }

        .speciality-icon {
          width: 38px !important;
          height: 38px !important;
          flex-basis: 38px !important;
          border-radius: 10px !important;
        }

        .speciality-icon-glyph {
          width: 19px !important;
          height: 19px !important;
        }

        .speciality-icon-glyph.custom-medical-icon {
          width: 86% !important;
          height: 86% !important;
        }

        .speciality-name {
          min-height: 0 !important;
          margin: 0 !important;
          font-size: 15px !important;
          line-height: 1.16 !important;
        }

        .speciality-icon-arrow {
          position: absolute !important;
          left: 50% !important;
          bottom: 7px !important;
          width: 20px !important;
          height: 20px !important;
          min-width: 20px !important;
          flex-basis: 20px !important;
          margin: 0 !important;
          transform: translateX(-50%) !important;
        }

        .speciality-icon-arrow svg {
          width: 11px !important;
          height: 11px !important;
          stroke-width: 2.2 !important;
        }

        .speciality-tile:hover .speciality-icon-arrow,
        .speciality-tile:focus-visible .speciality-icon-arrow {
          transform: translateX(calc(-50% + 2px)) !important;
        }

        @media (max-width: 699px) {
          .speciality-tile,
          .speciality-tile--inactive {
            min-height: 102px !important;
            padding-top: 8px !important;
            padding-bottom: 25px !important;
            gap: 4px !important;
          }

          .speciality-icon {
            width: 32px !important;
            height: 32px !important;
            flex-basis: 32px !important;
            border-radius: 9px !important;
          }

          .speciality-icon-glyph {
            width: 17px !important;
            height: 17px !important;
          }

          .speciality-icon-glyph.custom-medical-icon {
            width: 86% !important;
            height: 86% !important;
          }

          .speciality-name {
            font-size: 14px !important;
            line-height: 1.15 !important;
          }

          .speciality-icon-arrow {
            bottom: 6px !important;
            width: 18px !important;
            height: 18px !important;
            min-width: 18px !important;
            flex-basis: 18px !important;
          }

          .speciality-icon-arrow svg {
            width: 10px !important;
            height: 10px !important;
          }
        }

        @media (max-width: 380px) {
          .speciality-name {
            font-size: 13.5px !important;
          }
        }


        /* =====================================================
           FINAL ARROW POSITION FIX
           Arrow stays at the BOTTOM of live speciality cards.
        ===================================================== */
        .speciality-tile,
        .speciality-tile--inactive {
          position: relative !important;
        }

        .speciality-tile {
          padding-bottom: 30px !important;
        }

        .speciality-tile--inactive {
          padding-bottom: 10px !important;
        }

        .speciality-icon-arrow {
          position: absolute !important;
          left: 50% !important;
          right: auto !important;
          top: auto !important;
          bottom: 5px !important;

          width: 20px !important;
          height: 20px !important;
          min-width: 20px !important;
          min-height: 20px !important;
          flex: none !important;

          margin: 0 !important;
          transform: translateX(-50%) !important;

          display: inline-flex !important;
          align-items: center !important;
          justify-content: center !important;

          border-radius: 50% !important;
          background: #ffffff !important;
          color: #0D8182 !important;
          border: 1px solid rgba(255,255,255,.9) !important;
          box-shadow: 0 4px 10px rgba(3,56,61,.18) !important;

          z-index: 3 !important;
          pointer-events: none !important;
        }

        .speciality-icon-arrow svg {
          width: 10px !important;
          height: 10px !important;
          stroke-width: 2.2 !important;
        }

        .speciality-tile:hover .speciality-icon-arrow,
        .speciality-tile:focus-visible .speciality-icon-arrow {
          transform: translateX(calc(-50% + 2px)) !important;
        }

        @media (max-width: 699px) {
          .speciality-tile {
            min-height: 108px !important;
            padding-bottom: 27px !important;
          }

          .speciality-tile--inactive {
            padding-bottom: 8px !important;
          }

          .speciality-icon-arrow {
            bottom: 4px !important;
            width: 18px !important;
            height: 18px !important;
            min-width: 18px !important;
            min-height: 18px !important;
          }

          .speciality-icon-arrow svg {
            width: 9px !important;
            height: 9px !important;
          }
        }

      `}</style>
    </>
  );
}
