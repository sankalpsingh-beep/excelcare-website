import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  X,
  ArrowRight,
  MapPin,
  Image as ImageIcon,
  GraduationCap,
} from "lucide-react";

import doctorsHeroBg from "../assets/images/Doctors/Doctors Hero.jpg";

import drSureshKrishnamurthyImage from "../assets/images/Doctors/New folder/suresh.jpeg";
import drSharatDHegdeImage from "../assets/images/Doctors/SharatD.jpeg";
import drTusharaJaiprakashImage from "../assets/images/Doctors/TusharaJaiprakash.jpeg";
import drSridharImage from "../assets/images/Doctors/SridharG.jpeg";

import drKarthickImage from "../assets/images/Doctors/New folder/Dr Karthck Hunse Orthopedics.png";
import drSuryaImage from "../assets/images/Doctors/New folder/Dr. Surya J Radiologist.png";
import drAbhijitJoshiImage from "../assets/images/Doctors/New folder/Abhijit Joshi.jpeg";
import drShivakumarSImage from "../assets/images/Doctors/New folder/Shivakumar S.jpeg";
import drSriduttShekarImage from "../assets/images/Doctors/New folder/sriduttShekar.jpeg";
import drNagamaniYSImage from "../assets/images/Doctors/New folder/Nagamani Warrier.jpeg";
import drPLakshmiImage from "../assets/images/Doctors/New folder/Dr P lakshmi.png";
import drBarathSureshImage from "../assets/images/Doctors/New folder/Dr Barath Suresh Orthopedics.jpeg";
import drSumaPrasannaKumarImage from "../assets/images/Doctors/New folder/Dr Suma P Kumar Pulmonaology.png";
import drRoopaSureshImage from "../assets/images/About/Dr Roopa Suresh Geriatrics (2).png";

import drPrashanthJainImage from "../assets/images/Doctors/New folder/Dr Prashanth Jain Orthopedics.png";
import drAshwiniGTImage from "../assets/images/Doctors/New folder/Dr Ashwini G T General Surgery.png";
import drSujayBRImage from "../assets/images/Doctors/New folder/Dr Sujay B R General Surgery.png";
import drLakshmiShantharamImage from "../assets/images/Doctors/New folder/Dr Lakshmi Shantaram ENT.png";
import drGurunathImage from "../assets/images/Doctors/New folder/DR-Gurunatha-Reddy - Dr Guruanthreddy B.jpeg";
import drArunGunavardhananImage from "../assets/images/Doctors/New folder/Arun Gunavardhanan.jpeg";
import drRameshRanganathanImage from "../assets/images/Doctors/New folder/ramesh.jpeg";
import drRameshTSImage from "../assets/images/Doctors/New folder/Dr. Ramesh T S General Surgery.png";
import drRameshSKImage from "../assets/images/Doctors/New folder/Dr. Ramesh S K General Surgeon.png";
import drPreethuImage from "../assets/images/Doctors/New folder/Dr. Preethu Pulmonology.png";
import drSanjanaGopalImage from "../assets/images/Doctors/New folder/Dr Sanjana Gopal Surgical Gastroenterologist.png";
import drSandeepDixitImage from "../assets/images/Doctors/New folder/Dr Sandeep Dixit Orthopedics.png";
import drSangeethaGBImage from "../assets/images/Doctors/New folder/Dr Sangeetha G B General Medicine.png";
import drAashikYSImage from "../assets/images/Doctors/New folder/Dr. Aashik Y S Medical Gastroenterology.png";
import drRashmiGRImage from "../assets/images/Doctors/New folder/Dr. Rashmi G  R Diabetology.png";
import drGovindMittalImage from "../assets/images/Doctors/New folder/Dr Govind Mittal Dermatology.png";
import drAkshayDhandaImage from "../assets/images/Doctors/New folder/Dr Akshay Danda, Sports Medicine and Arthroscopy.png";
import drGopinathKSImage from "../assets/images/Doctors/New folder/Dr Gopinath Oncosurgery.png";
import drShivanandaSwamyImage from "../assets/images/Doctors/New folder/Dr. Shivananda Swamy Onco Surgery.png";
import drAmarendraSImage from "../assets/images/Doctors/New folder/Dr Amerendra Oncosurgery.png";
import drShobhaGudiImage from "../assets/images/Doctors/New folder/Dr Shoba Gudi Obstetrics And Gynecologist.png";
import drAdithyaGKImage from "../assets/images/Doctors/New folder/Dr. Adithya G K Surgical Gastroenterology.png";
import drDarsanaGImage from "../assets/images/Doctors/New folder/Dr Darsana Pulmonology.png";
import drRashmiAgarwalImage from "../assets/images/Doctors/New folder/Dr. Rashmi Agarwal Dermatology.png";
import drVenkateshGKImage from "../assets/images/Doctors/New folder/Dr Venkatesh Urology.png";
import drSandhyaThumsiLImage from "../assets/images/Doctors/New folder/Dr. Sandhya Thumsi L Pshchologist.png";
import drSrinivasaSImage from "../assets/images/Doctors/New folder/Dr srinivas.png";
import drAnupamaHegdeImage from "../assets/images/Doctors/New folder/Dr anupama.png";
import drJigyasaThakurImage from "../assets/images/Doctors/New folder/Dr Jigyasa (1).png";
import drHPCKhinchaImage from "../assets/images/Doctors/New folder/Dr Khincha (1).png";
import drLokanathDImage from "../assets/images/Doctors/New folder/Dr loknath.png";
import drDManjunathImage from "../assets/images/Doctors/New folder/Dr Manjunath.png";
import drUdayBhaskarImage from "../assets/images/Doctors/New folder/Dr. Uday .png";
import nithyaIyerImage from "../assets/images/Doctors/New folder/Dr nitya.png";

import ContactFooter from "../components/home/ContactFooter";
const DOCTORS_PER_PAGE = 8;

const DEPARTMENTS = [
  "Cardiology",
  "Orthopedics",
  "Radiology",
  "Neurology",
  "Gastroenterology",
  "Medical Gastroenterologist and Hepatologist",
  "Pediatrics",
  "Gynecology & Obstetrics",
  "General & Laparoscopic Surgery",
  "Dermatology",
  "Geriatric Medicine",
  "ENT (Otorhinolaryngology)",
  "Nephrology",
  "Pulmonology",
  "Urology",
  "Oncology",
  "Medical Oncology",
  "Surgical Oncology",
  "Ophthalmology",
  "Oral and Maxillofacial Surgery",
  "Dental & Maxillofacial",
  "Vascular Surgery",
  "Neurosurgery",
  "Anaesthesiology, Critical Care & Palliative Care",
  "Internal Medicine",
  "Surgical Gastroenterology",
  "Diabetology",
  "Psychology & Rehabilitation",
  "Psychiatry",
  "Yoga Therapy",
];

const FEATURED_DOCTORS = [
  {
    id: "dr-suresh-krishnamurthy",
    title: "Dr Suresh Krishnamurthy",
    name: "Suresh Krishnamurthy",
    department: "Cardiology",
    qualification:
      "MD, FMMC, FRCP (Edin.), FACC (USA); American Board Certified in Internal Medicine, Adult Cardiology, Echocardiography and Nuclear Cardiology",
    experience: 35,
    slug: "dr-suresh-krishnamurthy",
    image: drSureshKrishnamurthyImage,
    featured: true,
  },
   {
    id: "dr-suma-prasanna-kumar",
    title: "Dr Suma Prasanna Kumar",
    name: "Suma Prasanna Kumar",
    department: "Pulmonology",
    qualification: "MBBS, MRCP, MD, CCST (UK), European Diploma in Respiratory Medicine",
    experience: 30,
    slug: "dr-suma-prasanna-kumar",
    image: drSumaPrasannaKumarImage,
    featured: false,
  },
  {
    id: "dr-ramesh-ranganathan",
    title: "Dr Ramesh Ranganathan",
    name: "Ramesh Ranganathan",
    department: "Neurosurgery",
    qualification: "DNB Neurosurgery; MBBS, Mysore Medical College, 1983 batch",
    experience: 30,
    slug: "dr-ramesh-ranganathan",
    image: drRameshRanganathanImage,
    featured: false,
  },
    {
  id: "dr-roopa-suresh",
  title: "Dr Roopa Suresh",
  name: "Roopa Suresh",
  department: "Geriatric Medicine",
  qualification:
    "MBBS with Honors, American Board Certified in Internal Medicine and Geriatric Medicine",
  experience: 25,
  slug: "dr-roopa-suresh",
  image: drRoopaSureshImage,
  featured: false,
},
  {
    id: "dr-lakshmi-shantharam",
    title: "Dr Lakshmi Shantharam",
    name: "Lakshmi Shantharam",
    department: "ENT (Otorhinolaryngology)",
    qualification: "MBBS, DLO, DNB (ENT), Mini Fellowship in Otology, Neurotology",
    experience: 21,
    slug: "dr-lakshmi-shantharam",
    image: drLakshmiShantharamImage,
    featured: false,
  },
  
  
  {
    id: "dr-abhijit-joshi",
    title: "Dr Abhijit Joshi",
    name: "Abhijit Joshi",
    department: "Oral and Maxillofacial Surgery",
    qualification:
      "MDS (OMFS), Fellow AOCMF - NHS Morriston Hospital, Wales, UK",
    experience: 19,
    slug: "dr-abhijit-joshi",
    image: drAbhijitJoshiImage,
    featured: true,
  },
  {
    id: "dr-shivakumar-s",
    title: "Dr Shivakumar S",
    name: "Shivakumar S",
    department: "General & Laparoscopic Surgery",
    qualification: "MBBS, DNB General Surgery, FNB, FMAS, FALS",
    experience: 18,
    slug: "dr-shivakumar-s",
    image: drShivakumarSImage,
    featured: true,
  },
  {
    id: "dr-karthick-hunse",
    title: "Dr Karthick Hunse",
    name: "Karthick Hunse",
    department: "Orthopedics",
    qualification:
      "MBBS, DNB (Orthopaedics), MS (Orthopaedics), Fellowship in Arthroplasty",
    experience: 18,
    slug: "dr-karthick-hunse",
    image: drKarthickImage,
    featured: true,
  },
  {
    id: "p-lakshmi",
    title: "Dr P Lakshmi",
    name: "P Lakshmi",
    department: "ENT (Otorhinolaryngology)",
    qualification: "MS ENT, DLO (RCS), AASC",
    experience: 35,
    slug: "p-lakshmi",
    image: drPLakshmiImage,
    featured: true,
  },
  {
    id: "dr-sridutt-shekar",
    title: "Dr Sridutt Shekar",
    name: "Sridutt Shekar",
    department: "ENT (Otorhinolaryngology)",
    qualification: "MBBS, MS ENT",
    experience: 9,
    slug: "dr-sridutt-shekar",
    image: drSriduttShekarImage,
    featured: true,
  },
  {
    id: "dr-nagamani-ys",
    title: "Dr Nagamani YS",
    name: "Nagamani YS",
    department: "ENT (Otorhinolaryngology)",
    qualification: "MS ENT, DNB ENT",
    experience: 14,
    slug: "dr-nagamani-ys",
    image: drNagamaniYSImage,
    featured: true,
  },
];
const NEW_DOCTORS = [
  {
    id: "dr-prashanth-jain-k",
    title: "Dr Prashanth Jain K",
    name: "Prashanth Jain K",
    department: "Orthopedics",
    qualification: "MBBS, D'Ortho, MS Ortho",
    experience: 16,
    slug: "dr-prashanth-jain-k",
    image: drPrashanthJainImage,
    featured: false,
  },
{
  id: "dr-barath-suresh",
  title: "Dr Barath Suresh",
  name: "Barath Suresh",
  department: "Orthopedics",
  qualification: "MBBS, MS Orthopaedics, FIAS, ISAKOS Affiliated Fellowship",
  experience: 4,
  slug: "dr-barath-suresh",
  image: drBarathSureshImage,
  featured: false,
},
  {
    id: "dr-ashwini-gt",
    title: "Dr Ashwini GT",
    name: "Ashwini GT",
    department: "General & Laparoscopic Surgery",
    qualification: "MBBS, DNB (General Surgery)",
    experience: 15,
    slug: "dr-ashwini-gt",
    image: drAshwiniGTImage,
    featured: false,
  },
  {
    id: "dr-sujay-b-r",
    title: "Dr Sujay B R",
    name: "Sujay B R",
    department: "General & Laparoscopic Surgery",
    qualification: "MBBS, MS General Surgery, FMAS, FIAGES, EFIAGES, FALS",
    experience: 16,
    slug: "dr-sujay-b-r",
    image: drSujayBRImage,
    featured: false,
  },
  {
    id: "dr-gurunathreddy-b",
    title: "Dr Gurunathreddy B",
    name: "Gurunathreddy B",
    department: "Vascular Surgery",
    qualification: "MCh Vascular Surgery",
    experience: 14,
    slug: "dr-gurunathreddy-b",
    image: drGurunathImage,
    featured: false,
  },
  
  {
    id: "arun-gunavardhanan",
    title: "Dr Arun Gunavardhanan",
    name: "Arun Gunavardhanan",
    department: "Nephrology",
    qualification: "MBBS, MD General Medicine, DrNB Nephrology",
    experience: null,
    slug: "arun-gunavardhanan",
    image: drArunGunavardhananImage,
    featured: false,
  },
 {
    id: "dr-surya-j",
    title: "Dr Surya J",
    name: "Surya J",
    department: "Radiology",
    qualification: "MDRD, MD Radiologist",
    experience: 2,
    slug: "dr-surya-j",
    image: drSuryaImage,
    featured: true,
  },
  


  {
    id: "dr-sandeep-dixit",
    title: "Dr Sandeep Dixit",
    name: "Sandeep Dixit",
    department: "Orthopedics",
    qualification:
      "MBBS, D Ortho, DNB Ortho; Fellowship in Joint Replacements (Germany)",
    experience: 21,
    mbbsCompletionYear: 2005,
    areasOfFocus: [
      "Robotic total knee replacements",
      "Revision total knee replacements",
      "Total hip replacements",
      "Arthroscopic shoulder and knee sports injury surgery",
      "Spine care",
      "Complex fracture surgery",
      "Orthopaedic deformity correction surgery",
    ],
    email: "drsandeepdixit@gmail.com",
    phone: "9535469893",
    image: drSandeepDixitImage,
    featured: false,
    hasProfile: false,
  },
  {
    id: "dr-srinivasa-s",
    title: "Dr Srinivasa S",
    name: "Srinivasa S",
    department: "Anaesthesiology, Critical Care & Palliative Care",
    qualification: "MBBS, DA, FCEPC",
    experience: 22,
    mbbsCompletionYear: 2004,
    areasOfFocus: [
      "Anaesthesiology",
      "Critical care",
      "Pain and palliative care",
      "Regional anaesthesia and peripheral nerve blocks",
      "Post-operative pain management",
      "Multidisciplinary palliative care",
      "Paediatric anaesthesia",
      "Neuroanaesthesia",
    ],
    email: "drsrinivasicu@gmail.com",
    phone: "9845492625",
    image: drSrinivasaSImage,
    featured: false,
    hasProfile: false,
  },
  {
    id: "dr-anupama-hegde",
    title: "Dr Anupama Hegde",
    name: "Anupama Hegde",
    department: "Internal Medicine",
    qualification: "MBBS, MD",
    experience: 9,
    mbbsCompletionYear: 2017,
    areasOfFocus: [
      "Preventive and curative medicine",
      "Diabetes",
      "Thyroid disorders",
      "Dyslipidemia",
      "Hypertension",
      "Metabolic syndrome",
      "Infectious diseases",
      "Obesity management",
      "Blood disorders",
    ],
    email: "hegde.anu93@gmail.com",
    phone: "9380412937",
    image: drAnupamaHegdeImage,
    featured: false,
    hasProfile: false,
  },
  {
    id: "dr-ramesh-s-k",
    title: "Dr Ramesh S K",
    name: "Ramesh S K",
    department: "General & Laparoscopic Surgery",
    qualification:
      "MBBS, MS (General Surgery), FIAGES, FMAS, FALS (Hernia)",
    experience: 10,
    mbbsCompletionYear: 2016,
    areasOfFocus: [
      "Laparoscopic gallbladder surgery",
      "Laparoscopic hernia surgery",
      "Colorectal surgery",
      "Piles, fissure and fistula surgery",
      "Endovenous laser ablation and glue treatment for varicose veins",
    ],
    email: "rameshsk27@gmail.com",
    phone: "9591818291",
    image: drRameshSKImage,
    featured: false,
    hasProfile: false,
  },
  {
    id: "dr-sanjana-gopal",
    title: "Dr Sanjana Gopal",
    name: "Sanjana Gopal",
    department: "Surgical Gastroenterology",
    qualification:
      "MBBS, MS General Surgery, MCh Surgical Gastroenterology",
    experience: 14,
    mbbsCompletionYear: 2012,
    areasOfFocus: [
      "Open and laparoscopic surgery for diseases of the stomach",
      "Intestinal and colorectal surgery",
      "Liver and pancreatic surgery",
      "Gallbladder and appendix surgery",
      "Abdominal wall hernia surgery",
      "Haemorrhoids, fistula and fissure surgery",
    ],
    email: "sanjanagopal2788@gmail.com",
    phone: "6357575795",
    image: drSanjanaGopalImage,
    featured: false,
    hasProfile: false,
  },
  {
    id: "dr-rashmi-g-r",
    title: "Dr Rashmi G R",
    name: "Rashmi G R",
    department: "Diabetology",
    qualification:
      "MBBS, DDM (Diploma in Diabetes), CCEBDM, CCMTD (Thyroid), CCMH (Hypertension), FEM (Royal Liverpool, London)",
    experience: 29,
    mbbsCompletionYear: 1997,
    areasOfFocus: [
      "Diabetes management",
      "Obesity management",
      "Thyroid disorders",
      "Hypertension",
      "Metabolic-related disorders",
    ],
    email: "grashmi@yahoo.com",
    phone: "9632588967",
    image: drRashmiGRImage,
    featured: false,
    hasProfile: false,
  },
  {
    id: "dr-govind-mittal",
    title: "Dr Govind Mittal",
    name: "Govind Mittal",
    department: "Dermatology",
    qualification: "MBBS, MD DYL, FRGUHS, FIADYL",
    experience: 16,
    mbbsCompletionYear: 2010,
    areasOfFocus: [
      "Clinical dermatology",
      "Dermatosurgery",
      "Aesthetic dermatology",
      "Cosmetology",
    ],
    email: "govindmittal@gmail.com",
    phone: "8884911164",
    image: drGovindMittalImage,
    featured: false,
    hasProfile: false,
  },
  {
    id: "dr-gopinath-k-s",
    title: "Dr Gopinath K S",
    name: "Gopinath K S",
    department: "Surgical Oncology",
    qualification:
      "MBBS, MS (Bombay), FRCS (Edin), MAMS, FICS, FAMS",
    experience: 51,
    mbbsCompletionYear: 1975,
    areasOfFocus: [
      "Surgery",
      "Oncology",
      "Cancer surgery",
      "Academic and clinical oncology",
    ],
    email: "ambujahc@gmail.com",
    phone: "9877017191",
    image: drGopinathKSImage,
    featured: false,
    hasProfile: false,
  },
  {
    id: "dr-shivananda-swamy",
    title: "Dr Shivananda Swamy",
    name: "Shivananda Swamy",
    department: "Oncology",
    qualification: "MBBS, MS, FICS, DMAS",
    experience: 29,
    mbbsCompletionYear: 1997,
    areasOfFocus: [
      "Surgical oncology",
      "Cancer surgery",
      "Oncology care",
    ],
    email: "shivalayasin@yahoo.com",
    phone: "9448447362",
    image: drShivanandaSwamyImage,
    featured: false,
    hasProfile: false,
  },
  {
    id: "dr-amarendra-s",
    title: "Dr Amarendra S",
    name: "Amarendra S",
    department: "Oncology",
    qualification:
      "MBBS, MS (General Surgery), MCh (Surgical Oncology)",
    experience: 35,
    mbbsCompletionYear: 1991,
    areasOfFocus: [
      "Surgical oncology",
      "General surgery",
      "Cancer surgery",
    ],
    email: "amarsurgeon@yahoo.co.in",
    phone: "9845403604",
    image: drAmarendraSImage,
    featured: false,
    hasProfile: false,
  },
  {
    id: "dr-lokanath-d",
    title: "Dr Lokanath D",
    name: "Lokanath D",
    department: "Medical Oncology",
    qualification: "MBBS, MD, DM",
    experience: 41,
    mbbsCompletionYear: 1985,
    areasOfFocus: [
      "Medical oncology",
      "Cancer treatment",
      "Systemic oncology care",
    ],
    email: "drlok61@gmail.com",
    phone: "9845695589",
    image: drLokanathDImage,
    featured: false,
    hasProfile: false,
  },
  
  {
    id: "dr-jigyasa-thakur",
    title: "Dr Jigyasa Thakur",
    name: "Jigyasa Thakur",
    department: "Psychology & Rehabilitation",
    qualification: "MPsych, MA Clinical Psychology, CMFT, PFA",
    experience: 4,
    mbbsCompletionYear: 2022,
    areasOfFocus: [
      "Dementia care",
      "Post-stroke and post-surgery recovery",
      "Autism and ADHD",
      "Couple and family therapy",
      "Psychological assessments",
      "Cognitive retraining",
      "CBT and assisted therapy",
      "Psychiatric nutrition",
      "Crisis intervention and psychological first aid",
    ],
    email: "dr.jigyasathakur@gmail.com",
    phone: "8095333533",
    image: drJigyasaThakurImage,
    featured: false,
    hasProfile: false,
  },
  {
    id: "dr-d-manjunath",
    title: "Dr D Manjunath",
    name: "D Manjunath",
    department: "Cardiology",
    qualification: "MBBS, MD (General Medicine), DM (Cardiology)",
    experience: 18,
    mbbsCompletionYear: 2008,
    areasOfFocus: [
      "Coronary angiography through radial and femoral access",
      "Complex coronary angioplasty with IABP and Impella support",
      "Single and dual chamber permanent pacemaker implantation",
      "Leadless pacemaker implantation",
      "Peripheral angiography and angioplasty",
      "CRT pacemaker implantation",
      "TAVI",
      "Right heart catheterisation for pulmonary hypertension",
    ],
    email: "gmcmanju@gmail.com",
    phone: "9007313064",
    image: drDManjunathImage,
    featured: false,
    hasProfile: false,
  },
  {
    id: "dr-adithya-g-k",
    title: "Dr Adithya G K",
    name: "Adithya G K",
    department: "Surgical Gastroenterology",
    qualification:
      "MBBS, MS (General Surgery), DNB (Surgical Gastroenterology)",
    experience: 16,
    mbbsCompletionYear: 2010,
    areasOfFocus: [
      "Advanced gastrointestinal surgery",
      "Gastrointestinal cancer surgery",
      "Advanced endoscopic procedures including ERCP",
      "Laparoscopic and minimally invasive surgery",
      "Complex and recurrent hernia surgery",
    ],
    email: "adi3anny@gmail.com",
    phone: "9205343556",
    image: drAdithyaGKImage,
    featured: false,
    hasProfile: false,
  },
  {
    id: "dr-shobha-gudi",
    title: "Dr Shobha Gudi",
    name: "Shobha Gudi",
    department: "Gynecology & Obstetrics",
    qualification: "MD, DNB, CIMP, FICOG",
    areasOfFocus: [
      "High-risk pregnancy",
      "Endoscopic and vaginal surgery",
      "Menopause care",
      "Adolescent care",
      "Contraception care",
    ],
    email: "shobhagudi1@gmail.com",
    image: drShobhaGudiImage,
    featured: false,
    hasProfile: false,
  },
  {
    id: "dr-ramesh-t-s",
    title: "Dr Ramesh T S",
    name: "Ramesh T S",
    department: "General & Laparoscopic Surgery",
    qualification:
      "MBBS, DNB (General Surgery), MRCS Ed. (UK), FMAS, FAIS",
    areasOfFocus: [
      "Robotic general surgery",
      "Minimally invasive general surgery",
      "Laparoscopic surgery",
    ],
    email: "docramy@yahoo.com / docrameshts@gmail.com",
    phone: "9980056776 / 8373812345",
    image: drRameshTSImage,
    featured: false,
    hasProfile: false,
  },
  {
    id: "nithya-iyer",
    title: "Nithya Iyer",
    name: "Nithya Iyer",
    department: "Yoga Therapy",
    qualification: "PGD - Yoga Therapy",
    areasOfFocus: [
      "Lifestyle and chronic condition management",
      "Respiratory health and breathing dysfunction",
      "Musculoskeletal rehabilitation",
      "Stress-related and psychosomatic conditions",
      "Nervous system regulation",
      "Women's health support",
      "Individualised yoga therapy",
      "Condition-specific movement and breathwork",
      "Pain management and functional movement",
      "Guided relaxation and stress reduction",
    ],
    email: "aham.yogatherapy@gmail.com",
    phone: "9448810280",
    image: nithyaIyerImage,
    featured: false,
    hasProfile: false,
  },
  {
    id: "dr-darsana-g",
    title: "Dr Darsana G",
    name: "Darsana G",
    department: "Pulmonology",
    qualification:
      "MBBS, DNB Respiratory Medicine, Fellowship in Allergy and Allergen-Specific Immunotherapy",
    experience: 11,
    mbbsCompletionYear: 2015,
    areasOfFocus: [
      "Asthma",
      "Allergen-specific immunotherapy",
      "COPD",
      "Pneumonia",
      "Pleural disease",
      "Tuberculosis",
      "Sleep-related breathing disorders",
      "Bronchoscopy and pleural procedures",
      "Skin prick testing",
      "Sleep study, PFT and DLCO analysis",
    ],
    email: "darsanaganesh@gmail.com",
    phone: "9945184054",
    image: drDarsanaGImage,
    featured: false,
    hasProfile: false,
  },
  {
    id: "dr-preethu-p",
    title: "Dr Preethu P",
    name: "Preethu P",
    department: "Pulmonology",
    qualification: "MBBS, DNB Respiratory Medicine, EDARM",
    experience: 1,
    mbbsCompletionYear: 2025,
    areasOfFocus: [
      "Pulmonology consultation",
      "Respiratory medicine",
    ],
    email: "preethu2k10@gmail.com",
    phone: "8129710844",
    image: drPreethuImage,
    featured: false,
    hasProfile: false,
  },
  {
    id: "dr-rashmi-agarwal",
    title: "Dr Rashmi Agarwal",
    name: "Rashmi Agarwal",
    department: "Dermatology",
    qualification:
      "MBBS, MD (Dermatology), FRGUHS (Paediatric Dermatology)",
    experience: 15,
    mbbsCompletionYear: 2011,
    areasOfFocus: [
      "Paediatric dermatology",
      "Genodermatoses",
      "Vitiligo",
      "Trichology",
      "Acne",
      "Dermoscopy",
      "Pregnancy dermatoses",
    ],
    email: "agarwal15rashmi@gmail.com",
    phone: "9707778021",
    image: drRashmiAgarwalImage,
    featured: false,
    hasProfile: false,
  },
  {
    id: "dr-tushara-jaiprakash",
    title: "Dr Tushara Jaiprakash",
    name: "Tushara Jaiprakash",
    department: "Dermatology",
    designation: "Consultant Dermatologist",
    qualification: "MBBS, MD",
    experience: 1,
    areasOfFocus: ["Skin", "Hair", "Laser", "Aesthetics"],
    email: "tusharajprakash@gmail.com",
    image: drTusharaJaiprakashImage,
    slug: "dr-tushara-jaiprakash",
    featured: false,
  },
  {
    id: "dr-sangeetha-g-b",
    title: "Dr Sangeetha G B",
    name: "Sangeetha G B",
    department: "Internal Medicine",
    qualification: "MBBS, MD (General Medicine)",
    experience: 4,
    areasOfFocus: [
      "Diabetes",
      "Hypertension",
      "COPD and asthma",
      "Infectious diseases",
      "Heart-related conditions",
      "Liver-related conditions",
    ],
    slug: "dr-sangeetha-g-b",
    image: drSangeethaGBImage,
    featured: false,
    hasProfile: true,
  },
  {
    id: "dr-sharat-d-hegde",
    title: "Dr Sharat D Hegde",
    name: "Sharat D Hegde",
    department: "Internal Medicine",
    designation: "Consultant Physician",
    qualification: "MBBS, DNB (General Medicine)",
    experience: 25,
    areasOfFocus: [
      "Diabetes",
      "Hypertension",
      "Thyroid disorders",
      "Kidney-related illness",
      "Joint-related illness",
      "Poisoning and toxicology",
      "Emergency care",
    ],
    email: "hegde.sharat@gmail.com",
    image: drSharatDHegdeImage,
    slug: "dr-sharat-d-hegde",
    featured: false,
    hasProfile: true,
  },
  {
    id: "dr-sridhar-g",
    title: "Dr Sridhar G",
    name: "Sridhar G",
    department: "Neurosurgery",
    designation: "Consultant Neurosurgeon",
    qualification: "MBBS, MS, MCh (Neurosurgery)",
    experience: 4.5,
    areasOfFocus: [
      "Brain tumors and neuro-oncology",
      "Brain and spinal trauma",
      "Cerebrovascular disorders, aneurysms, AVMs and stroke",
      "Spine disorders and spine surgery",
      "Skull base and complex brain surgery",
      "Hydrocephalus and CSF disorders",
      "Trigeminal neuralgia and facial pain",
      "Degenerative and compressive neurological disorders",
      "Minimally invasive neurosurgery",
    ],
    email: "drsridhar93@gmail.com",
    image: drSridharImage,
    slug: "dr-sridhar-g",
    featured: false,
    hasProfile: true,
  },
  {
    id: "dr-aashik-y-s",
    title: "Dr Aashik Y S",
    name: "Aashik Y S",
    department: "Medical Gastroenterologist and Hepatologist",
    qualification:
      "MBBS, MD General Medicine, DNB General Medicine, DM Medical Gastroenterology",
    experience: 10,
    areasOfFocus: [
      "Gastroenterology",
      "Hepatology",
      "Diagnostic and therapeutic endoscopy",
    ],
    phone: "9731757409",
    image: drAashikYSImage,
    featured: false,
    hasProfile: false,
  },

  {
    id: "dr-venkatesh-g-k",
    title: "Dr Venkatesh G K",
    name: "Venkatesh G K",
    department: "Urology",
    designation:
      "Director & Professor of Urology, Institute of Nephro-Urology, Bangalore",
    qualification: "MBBS, MS (General Surgery), MCh (Urology)",
    experience: 53,
    mbbsCompletionYear: 1973,
    areasOfFocus: ["Consultant Urologist"],
    image: drVenkateshGKImage,
    featured: false,
    hasProfile: false,
  },
  {
    id: "dr-uday-bhaskar",
    title: "Dr Uday Bhaskar",
    name: "Uday Bhaskar",
    department: "Urology",
    qualification: "MBBS, MS, MCh (Urology), FMAS, Robotic Surgery",
    experience: 22,
    mbbsCompletionYear: 2004,
    areasOfFocus: ["Consultant Urologist"],
    email: "udayuro81@gmail.com",
    phone: "9035066334",
    image: drUdayBhaskarImage,
    featured: false,
    hasProfile: false,
  },
  {
    id: "dr-sandhya-thumsi-l",
    title: "Dr Sandhya Thumsi L",
    name: "Sandhya Thumsi L",
    department: "Psychology & Rehabilitation",
    qualification:
      "MBBS, MD (Pathology), MSc Anatomy, Master's in Social Sciences (Counselling)",
    experience: 34,
    mbbsCompletionYear: 1992,
    areasOfFocus: ["Experienced Integrative Counselling Professional"],
    email: "drkumasandhy@gmail.com",
    phone: "9686878645",
    image: drSandhyaThumsiLImage,
    featured: false,
    hasProfile: false,
  },
  {
    id: "dr-akshay-dhanda",
    title: "Dr Akshay Dhanda",
    name: "Akshay Dhanda",
    department: "Orthopedics",
    qualification:
      "MBBS, MS (Ortho), DNB (Ortho), MNAMS, FRUGHS (Sports), FIPM, FIAS (South Korea), Diploma in Football Medicine (FIFA)",
    experience: 9,
    mbbsCompletionYear: 2017,
    email: "akshay.dhanda@gmail.com",
    phone: "9599794872",
    image: drAkshayDhandaImage,
    featured: false,
    hasProfile: false,
  },
  {
    id: "dr-hpc-khicha",
    title: "Dr HPC Khincha",
    name: "HPC Khincha",
    department: "Orthopedics",
    qualification:
      "FRCS (Edin), MCh (Ortho), FRCS Ed (Ortho), FASIF (Swiss)",
    experience: 47,
    mbbsCompletionYear: 1979,
    areasOfFocus: [
      "Orthopaedic surgery",
      "Trauma surgery",
      "Complex orthopaedic care",
    ],
    email: "khinchabgl@yahoo.com",
    phone: "9448070656",
    image: drHPCKhinchaImage,
    featured: false,
    hasProfile: false,
  },
];
const DOCTORS = [...FEATURED_DOCTORS, ...NEW_DOCTORS].sort((doctorA, doctorB) => {
  const nameA = (doctorA.title || doctorA.name || "")
    .replace(/^Dr\.?\s+/i, "")
    .trim();

  const nameB = (doctorB.title || doctorB.name || "")
    .replace(/^Dr\.?\s+/i, "")
    .trim();

  return nameA.localeCompare(nameB, "en", {
    sensitivity: "base",
    numeric: true,
  });
});


const COMMON_SEARCH_TERMS = {
  Cardiology: [
    "heart", "heart ache", "heart pain", "chest pain", "cardiac",
    "cardiologist", "palpitation", "palpitations", "bp",
    "blood pressure", "hypertension", "high bp"
  ],
  Orthopedics: [
    "bone", "bone pain", "joint", "joint pain", "knee", "knee pain",
    "hip pain", "shoulder pain", "back pain", "fracture", "ortho",
    "orthopaedic", "orthopedic", "sports injury"
  ],
  Radiology: [
    "scan", "xray", "x-ray", "ct", "ct scan", "mri", "ultrasound", "imaging"
  ],
  "ENT (Otorhinolaryngology)": [
    "ent", "ear", "ear pain", "nose", "throat", "sore throat",
    "sinus", "sinusitis", "tonsil", "hearing", "vertigo"
  ],
  Nephrology: [
    "kidney", "kidney doctor", "renal", "creatinine", "dialysis",
    "kidney failure", "kidney disease"
  ],
  Urology: [
    "kidney stone", "kidney stones", "stone", "urine", "urinary",
    "urine problem", "urine infection", "uti", "prostate",
    "urology", "urologist", "blood in urine"
  ],
  Pulmonology: [
    "lung", "lungs", "lung doctor", "breathing", "breathlessness",
    "shortness of breath", "asthma", "cough", "copd", "respiratory",
    "wheezing", "chest congestion"
  ],
  "Geriatric Medicine": [
    "elderly", "old age", "senior citizen", "geriatric", "ageing", "aging"
  ],
  Neurosurgery: [
    "brain surgery", "spine surgery", "neurosurgeon", "brain tumor",
    "brain tumour", "slip disc", "spine", "nerve compression"
  ],
  "Anaesthesiology, Critical Care & Palliative Care": [
    "icu", "critical care", "pain relief", "palliative",
    "anaesthesia", "anesthesia", "intensive care"
  ],
  "Internal Medicine": [
    "general physician", "physician", "fever", "infection",
    "general medicine", "body pain", "weakness", "thyroid"
  ],
  "General & Laparoscopic Surgery": [
    "general surgeon", "surgery", "hernia", "gallbladder", "gall bladder",
    "gallstone", "gallstones", "appendix", "piles", "fissure",
    "fistula", "laparoscopy", "circumcision"
  ],
  "Surgical Gastroenterology": [
    "stomach surgery", "intestinal surgery", "gut surgery",
    "liver surgery", "pancreas surgery", "gastro surgery",
    "gallbladder surgery", "appendix surgery"
  ],
  Gastroenterology: [
    "stomach", "stomach pain", "gastric", "acidity", "digestion",
    "digestive", "liver", "gut", "gastro", "constipation",
    "bloating", "endoscopy"
  ],
  Diabetology: [
    "diabetes", "sugar", "high sugar", "low sugar",
    "sugar doctor", "diabetic", "blood sugar"
  ],
  Dermatology: [
    "skin", "skin doctor", "hair", "hair fall", "acne",
    "rash", "allergy", "itching", "dermatologist", "vitiligo"
  ],
  Oncology: [
    "cancer", "cancer doctor", "oncologist", "tumor", "tumour"
  ],
  "Medical Oncology": [
    "cancer medicine", "chemotherapy", "chemo", "medical oncologist"
  ],
  "Surgical Oncology": [
    "cancer surgery", "tumor surgery", "tumour surgery", "surgical oncologist"
  ],
  Psychiatry: [
    "mental health", "depression", "anxiety", "stress", "sleep problem",
    "psychiatrist", "addiction", "panic"
  ],
  "Psychology & Rehabilitation": [
    "psychologist", "counselling", "counseling", "therapy",
    "mental health", "stress", "anxiety", "depression", "rehabilitation"
  ],
  "Gynecology & Obstetrics": [
    "women doctor", "ladies doctor", "pregnancy", "pregnant",
    "period", "periods", "pcod", "pcos", "gynecologist",
    "gynaecologist", "obgyn", "menopause"
  ],
  "Oral and Maxillofacial Surgery": [
    "jaw", "jaw pain", "face surgery", "facial injury",
    "mouth surgery", "oral surgery", "maxillofacial"
  ],
  "Dental & Maxillofacial": [
    "tooth", "teeth", "dental", "dentist", "jaw"
  ],
  "Vascular Surgery": [
    "vein", "veins", "artery", "vascular", "varicose veins",
    "leg swelling", "blood vessel"
  ],
  "Yoga Therapy": [
    "yoga", "yoga therapy", "wellness", "breathing exercise",
    "relaxation", "stress relief"
  ]
};

function normalizeSearchText(value = "") {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function getMatchedDepartments(query) {
  const normalizedQuery = normalizeSearchText(query);
  if (!normalizedQuery) return [];

  const entries = Object.entries(COMMON_SEARCH_TERMS).map(
    ([department, terms]) => ({
      department,
      terms: [department, ...terms].map(normalizeSearchText),
    })
  );

  // 1. Prefer exact phrase matches.
  // Example: "kidney stone" should map to Urology, not every department
  // that merely contains the generic word "kidney".
  const exactMatches = entries
    .filter(({ terms }) => terms.includes(normalizedQuery))
    .map(({ department }) => department);

  if (exactMatches.length > 0) return exactMatches;

  // 2. For non-exact searches, match complete words/phrases only.
  // This prevents "heart" from accidentally matching ENT's "ear".
  const queryWords = normalizedQuery.split(" ").filter(Boolean);

  return entries
    .filter(({ terms }) =>
      terms.some((term) => {
        const termWords = term.split(" ").filter(Boolean);

        if (queryWords.length === 1) {
          return termWords.includes(queryWords[0]);
        }

        return queryWords.every((word) => termWords.includes(word));
      })
    )
    .map(({ department }) => department);
}

function DoctorImage({ doctor }) {
  if (doctor.image) {
    return (
      <img
        className="doctor-photo"
        src={doctor.image}
        alt={doctor.title || `Dr. ${doctor.name}`}
        loading="lazy"
        decoding="async"
      />
    );
  }

  return (
    <div
      className="doctor-photo-placeholder"
      role="img"
      aria-label={`Photo placeholder for ${doctor.title || `Dr. ${doctor.name}`}`}
    >
      <div className="doctor-placeholder-icon">
        <ImageIcon size={24} strokeWidth={1.8} />
      </div>
      <span className="doctor-placeholder-title">Photo Placeholder</span>
      <span className="doctor-placeholder-note">Doctor image will be added soon</span>
    </div>
  );
}

function DoctorCard({ doctor }) {
  const hasExperience = Number.isFinite(doctor.experience) && doctor.experience > 0;
  const experienceText = hasExperience ? `${doctor.experience}+ years` : "";

  return (
    <article className="doctor-card">
      <div className="doctor-image-wrap">
        <DoctorImage doctor={doctor} />
      </div>

      <div className="doctor-card-content">
        <h3 className="doctor-name">{doctor.title || `Dr. ${doctor.name}`}</h3>
        <span className="doctor-editorial-rule" aria-hidden="true" />

        <div className="doctor-priority">
          <div className="speciality-highlight">
            <span className="priority-label">Speciality</span>
            <strong>{doctor.department}</strong>
          </div>

          {hasExperience && (
            <div className="experience-highlight">
              <span className="priority-label">Clinical Experience</span>
              <strong>{experienceText}</strong>
            </div>
          )}
        </div>

        <div className="doctor-qualification">
          <div className="doctor-qualification-label">
            <GraduationCap size={14} strokeWidth={2} aria-hidden="true" />
            <span>Qualifications</span>
          </div>

          <p title={doctor.qualification}>
            {doctor.qualification}
          </p>
        </div>

        <div
          className={`doctor-actions ${
            doctor.hasProfile === false ? "single-action" : ""
          }`}
        >
          {doctor.hasProfile !== false && doctor.slug && (
            <Link to={`/doctors/${doctor.slug}`} className="profile-btn">
              View Profile
              <ArrowRight size={15} />
            </Link>
          )}

          <Link
            to={`/book-appointment?doctor=${encodeURIComponent(
              doctor.title || `Dr. ${doctor.name}`
            )}`}
            className="appointment-btn"
            aria-label={`Request an appointment with ${
              doctor.title || `Dr. ${doctor.name}`
            }`}
          >
            Request Appointment
          </Link>
        </div>
      </div>
    </article>
  );
}

export default function DoctorsPage() {
  const [selectedDept, setSelectedDept] = useState("All");
  const [search, setSearch] = useState("");
  const [heroLoaded, setHeroLoaded] = useState(false);
  const [visibleCount, setVisibleCount] = useState(DOCTORS_PER_PAGE);

  const filteredDoctors = useMemo(() => {
    const query = normalizeSearchText(search);
    const matchedDepartments = getMatchedDepartments(query);

    return DOCTORS.filter((doctor) => {
      const matchesDept =
        selectedDept === "All" ||
        (selectedDept === "Oncology"
          ? ["Oncology", "Medical Oncology", "Surgical Oncology"].includes(
              doctor.department
            )
          : doctor.department === selectedDept);

      const doctorSearchText = normalizeSearchText(
        [
          doctor.title || doctor.name,
          doctor.name,
          doctor.department,
          doctor.qualification,
          doctor.designation || "",
          ...(doctor.areasOfFocus || []),
        ].join(" ")
      );

      const queryWords = query.split(" ").filter(Boolean);

      const directMatch =
        query === "" ||
        doctorSearchText.includes(query) ||
        queryWords.every((word) => doctorSearchText.includes(word));

      const commonLanguageMatch =
        query !== "" && matchedDepartments.includes(doctor.department);

      return matchesDept && (query === "" || directMatch || commonLanguageMatch);
    });
  }, [selectedDept, search]);

  const activeDepartments = useMemo(() => {
    const usedDepartments = new Set(DOCTORS.map((doctor) => doctor.department));
    return DEPARTMENTS
      .filter((department) => usedDepartments.has(department))
      .sort((a, b) =>
        a.localeCompare(b, undefined, { sensitivity: "base" })
      );
  }, []);

  useEffect(() => {
    setVisibleCount(DOCTORS_PER_PAGE);
  }, [selectedDept, search]);

  const visibleDoctors = filteredDoctors.slice(0, visibleCount);
  const hasMoreDoctors = visibleCount < filteredDoctors.length;
  const remainingDoctors = Math.max(
    filteredDoctors.length - visibleDoctors.length,
    0
  );

  const resetFilters = () => {
    setSelectedDept("All");
    setSearch("");
  };

  const hasActiveFilters = selectedDept !== "All" || search !== "";

  return (
    <>
      <section className="doctors-hero">
        <div className="doctors-hero-bg">
          <img
            src={doctorsHeroBg}
            alt=""
            className={`doctors-hero-img${heroLoaded ? " loaded" : ""}`}
            fetchPriority="high"
            decoding="async"
            onLoad={() => setHeroLoaded(true)}
          />
        </div>

        <div className="doctors-hero-overlay" />

        <div className="doctors-hero-content">
          <div className="location-tag">
            <MapPin size={13} strokeWidth={2.1} />
            Banashankari · Bangalore
          </div>

          <h1 className="doctors-title">
            Meet Our <em>Specialist Doctors</em>
          </h1>

          <p className="doctors-subtitle">
            Explore experienced consultants across multiple specialities at
            Excelcare Hospital, trained in India and abroad — ready to support
            patients and families with focused care.
          </p>
        </div>
      </section>

      <section className="filter-section">
        <div className="filter-wrap">
          <div className="filter-row filter-row-top">
            <div className="search-box">
              <Search size={17} strokeWidth={2} />

              <input
                type="text"
                placeholder="Search by doctor, speciality, or health concern"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />

              {search && (
                <button
                  type="button"
                  className="clear-search"
                  onClick={() => setSearch("")}
                  aria-label="Clear search"
                >
                  <X size={15} />
                </button>
              )}
            </div>

            <div className="dept-select-wrap">
              <select
                value={selectedDept}
                onChange={(event) => setSelectedDept(event.target.value)}
                aria-label="Filter by department"
              >
                <option value="All">All Departments</option>

                {activeDepartments.map((dept) => (
                  <option key={dept} value={dept}>
                    {dept}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="results-row">
            <span className="results-count">
              Showing <strong>{visibleDoctors.length}</strong> of{" "}
              {filteredDoctors.length}{" "}
              {hasActiveFilters ? "matching doctors" : "doctors"}
            </span>

            {hasActiveFilters && (
              <button type="button" className="reset-btn" onClick={resetFilters}>
                <X size={14} />
                Clear filters
              </button>
            )}
          </div>
        </div>
      </section>

      <section className="doctors-grid-section">
        {filteredDoctors.length > 0 ? (
          <>
            <div className="doctors-grid" id="doctors-results-grid">
              {visibleDoctors.map((doctor) => (
                <DoctorCard key={doctor.id} doctor={doctor} />
              ))}
            </div>

            {hasMoreDoctors && (
              <div className="load-more-wrap">
                <button
                  type="button"
                  className="load-more-btn"
                  onClick={() =>
                    setVisibleCount((count) => count + DOCTORS_PER_PAGE)
                  }
                  aria-controls="doctors-results-grid"
                >
                  <span>Load More Doctors</span>
                  <small>
                    {Math.min(DOCTORS_PER_PAGE, remainingDoctors)} of{" "}
                    {remainingDoctors} remaining
                  </small>
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="empty-state">
            <h3>No doctors found</h3>
            <p>
              Try a different department or search term to find the right
              specialist for you.
            </p>

            <button type="button" className="reset-btn" onClick={resetFilters}>
              <X size={14} />
              Clear filters
            </button>
          </div>
        )}
      </section>

      <style>{`
        :root {
          --ec-main: #0D8182;
          --ec-main-dark: #09696A;
          --ec-main-deep: #064D4E;
          --ec-main-soft: #E8F5F5;
          --ec-main-pale: #F3FAFA;
          --ec-accent: #d7b56d;
          --ec-accent-soft: rgba(215, 181, 109, 0.14);
          --ec-card: #FFFFFF;
          --ec-text: #063F40;
          --ec-text-muted: #4A6B67;
          --ec-border: rgba(13, 129, 130, 0.16);
        }

        * {
          box-sizing: border-box;
        }

        .doctors-hero {
          position: relative;
          min-height: 500px;
          padding: 118px 28px 88px;
          display: flex;
          align-items: center;
          overflow: hidden;
          isolation: isolate;
          font-family: "DM Sans", sans-serif;
          background:
            radial-gradient(circle at 82% 18%, rgba(255, 255, 255, 0.12), transparent 34%),
            linear-gradient(135deg, var(--ec-main-deep) 0%, var(--ec-main) 52%, var(--ec-main-dark) 100%);
        }

        .doctors-hero-bg {
          position: absolute;
          inset: 0;
          z-index: -3;
          background: var(--ec-main);
        }

        .doctors-hero-img {
          width: 100%;
          height: 100%;
          display: block;
          object-fit: cover;
          object-position: center;
          opacity: 0;
          transform: scale(1.015);
          filter: saturate(0.85) contrast(1.02);
          transition: opacity 0.35s ease, transform 0.8s ease;
        }

        .doctors-hero-img.loaded {
          opacity: 0.34;
          transform: scale(1);
        }

        .doctors-hero-overlay {
          position: absolute;
          inset: 0;
          z-index: -1;
          background:
            radial-gradient(circle at 14% 20%, rgba(255, 255, 255, 0.09), transparent 34%),
            linear-gradient(
              90deg,
              rgba(13, 129, 130, 0.98) 0%,
              rgba(13, 129, 130, 0.94) 46%,
              rgba(13, 129, 130, 0.82) 76%,
              rgba(13, 129, 130, 0.72) 100%
            );
        }

        .doctors-hero-content {
          position: relative;
          width: 100%;
          max-width: 1280px;
          margin: 0 auto;
          text-align: left;
        }

        .location-tag {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: #FFFFFF;
          background: rgba(255, 255, 255, 0.12);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 999px;
          padding: 9px 14px;
          font-size: 11px;
          font-weight: 900;
          letter-spacing: 1.4px;
          text-transform: uppercase;
          margin-bottom: 18px;
          backdrop-filter: blur(10px);
        }

        .doctors-title {
          max-width: 660px;
          margin: 0 0 18px;
          font-family: "DM Serif Display", serif;
          color: #FFFFFF;
          font-size: clamp(36px, 5.5vw, 60px);
          line-height: 1.08;
          font-weight: 400;
          letter-spacing: -0.02em;
        }

        .doctors-title em {
          color: #D8F3EF;
          font-style: italic;
          font-weight: 400;
        }

        .doctors-subtitle {
          max-width: 640px;
          margin: 0;
          color: rgba(255, 255, 255, 0.86);
          font-size: clamp(14px, 1.4vw, 17px);
          line-height: 1.7;
        }

        .filter-section {
          background: var(--ec-main-pale);
          border-bottom: 1px solid var(--ec-border);
          position: sticky;
          top: 0;
          z-index: 20;
          font-family: "DM Sans", sans-serif;
        }

        .filter-wrap {
          max-width: 1280px;
          margin: 0 auto;
          padding: 22px 28px;
        }

        .filter-row-top {
          display: grid;
          grid-template-columns: 1fr 280px;
          gap: 16px;
        }

        .search-box {
          display: flex;
          align-items: center;
          gap: 10px;
          background: #FFFFFF;
          border: 1px solid var(--ec-border);
          border-radius: 999px;
          padding: 0 18px;
          height: 52px;
          color: var(--ec-main);
          transition: border-color 0.2s ease, box-shadow 0.2s ease;
        }

        .search-box:focus-within {
          border-color: var(--ec-main);
          box-shadow: 0 0 0 4px rgba(13, 129, 130, 0.1);
        }

        .search-box input {
          flex: 1;
          border: none;
          outline: none;
          background: transparent;
          font-size: 15px;
          font-family: "DM Sans", sans-serif;
          color: var(--ec-text);
        }

        .search-box input::placeholder {
          color: rgba(13, 129, 130, 0.48);
        }

        .clear-search {
          border: none;
          background: var(--ec-main-soft);
          color: var(--ec-main);
          width: 26px;
          height: 26px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          flex-shrink: 0;
          transition: background 0.2s ease;
        }

        .clear-search:hover {
          background: rgba(13, 129, 130, 0.18);
        }

        .dept-select-wrap select {
          width: 100%;
          height: 52px;
          border-radius: 999px;
          border: 1px solid var(--ec-border);
          background-color: #FFFFFF;
          color: var(--ec-text);
          font-size: 15px;
          font-family: "DM Sans", sans-serif;
          font-weight: 700;
          padding: 0 20px;
          cursor: pointer;
          appearance: none;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='%230D8182' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-position: right 20px center;
        }

        .dept-select-wrap select:focus {
          outline: none;
          border-color: var(--ec-main);
          box-shadow: 0 0 0 4px rgba(13, 129, 130, 0.1);
        }

        .results-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 12px;
          margin-top: 16px;
        }

        .results-count {
          font-size: 13px;
          color: var(--ec-text-muted);
        }

        .results-count strong {
          color: var(--ec-main);
          font-weight: 900;
        }

        .reset-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          border: 1px solid var(--ec-border);
          background: #FFFFFF;
          color: var(--ec-main);
          font-size: 13px;
          font-weight: 800;
          font-family: "DM Sans", sans-serif;
          padding: 8px 14px;
          border-radius: 999px;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .reset-btn:hover {
          border-color: var(--ec-main);
          background: var(--ec-main-soft);
        }

        .doctors-grid-section {
          background:
            radial-gradient(circle at top left, rgba(255, 255, 255, 0.1), transparent 35%),
            linear-gradient(180deg, var(--ec-main) 0%, var(--ec-main-dark) 100%);
          font-family: "DM Sans", sans-serif;
          padding: 48px 28px 180px;
        }

        .doctors-grid {
          max-width: 1280px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          grid-auto-rows: 272px;
          align-items: stretch;
          gap: 18px;
        }

        .load-more-wrap {
          max-width: 1280px;
          margin: 30px auto 0;
          display: flex;
          justify-content: center;
        }

        .load-more-btn {
          min-width: 240px;
          min-height: 52px;
          padding: 10px 24px;
          border: 1px solid rgba(215, 181, 109, 0.72);
          border-radius: 999px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          background: rgba(255, 255, 255, 0.96);
          color: var(--ec-main-deep);
          font-family: "DM Sans", sans-serif;
          cursor: pointer;
          box-shadow: 0 12px 28px rgba(6, 77, 78, 0.2);
          transition:
            transform 0.22s ease,
            border-color 0.22s ease,
            box-shadow 0.22s ease,
            background 0.22s ease;
        }

        .load-more-btn span {
          font-size: 13px;
          font-weight: 900;
        }

        .load-more-btn small {
          padding-left: 12px;
          border-left: 1px solid var(--ec-border);
          color: var(--ec-text-muted);
          font-size: 10px;
          font-weight: 800;
        }

        .load-more-btn:hover {
          transform: translateY(-2px);
          border-color: var(--ec-accent);
          background: #FFFFFF;
          box-shadow: 0 17px 34px rgba(6, 77, 78, 0.26);
        }

        .load-more-btn:focus-visible {
          outline: 3px solid rgba(215, 181, 109, 0.46);
          outline-offset: 4px;
        }

        .doctor-card {
          container-type: inline-size;
          background: var(--ec-card);
          border: 1px solid rgba(255, 255, 255, 0.16);
          border-radius: 18px;
          overflow: hidden;
          display: grid;
          grid-template-columns: minmax(150px, 36%) minmax(0, 64%);
          width: 100%;
          height: 100%;
          min-height: 0;
          transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
          box-shadow: 0 14px 34px rgba(6, 77, 78, 0.2);
        }

        .doctor-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 24px 54px rgba(6, 77, 78, 0.28);
          border-color: rgba(255, 255, 255, 0.38);
        }


        .doctor-image-wrap {
          position: relative;
          width: 100%;
          height: 100%;
          min-height: 0;
          overflow: hidden;
          background: var(--ec-main-soft);
        }

        .doctor-photo {
          width: 100%;
          height: 100%;
          display: block;
          object-fit: cover;
          object-position: center top;
        }

        .doctor-photo-placeholder {
          width: 100%;
          height: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 7px;
          background:
            radial-gradient(circle at top, rgba(13, 129, 130, 0.12), transparent 40%),
            linear-gradient(135deg, #edf7f6 0%, #dceeed 100%);
          color: rgba(13, 129, 130, 0.62);
          text-align: center;
        }

        .doctor-placeholder-icon {
          width: 48px;
          height: 48px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 2px;
          border: 1px solid rgba(13, 129, 130, 0.18);
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.72);
          color: var(--ec-main);
        }

        .doctor-placeholder-title {
          color: var(--ec-main);
          font-size: 13px;
          font-weight: 900;
        }

        .doctor-placeholder-note {
          font-size: 11px;
          font-weight: 600;
          opacity: 0.72;
        }

        .dept-badge {
          position: absolute;
          right: 14px;
          bottom: 14px;
          max-width: calc(100% - 28px);
          background: rgba(255, 255, 255, 0.95);
          color: var(--ec-main);
          font-size: 10px;
          font-weight: 900;
          letter-spacing: 0.6px;
          text-transform: uppercase;
          padding: 7px 12px;
          border-radius: 999px;
          text-align: center;
          line-height: 1.4;
          box-shadow: 0 7px 18px rgba(6, 77, 78, 0.14);
        }

        .doctor-card-content {
          min-width: 0;
          padding: 17px 18px 16px;
          display: flex;
          flex-direction: column;
        }

        .doctor-name {
          margin: 0;
          font-family: "DM Sans", sans-serif;
          color: var(--ec-text-muted);
          font-size: 14px;
          line-height: 1.25;
          font-weight: 800;
          letter-spacing: 0.01em;
        }

        .doctor-editorial-rule {
          width: 22px;
          height: 2px;
          margin: 7px 0 9px;
          border-radius: 999px;
          background: rgba(215, 181, 109, 0.78);
        }

        .doctor-priority {
          display: grid;
          grid-template-columns: minmax(0, 1.25fr) minmax(100px, 0.75fr);
          gap: 12px;
          align-items: center;
          margin-bottom: 12px;
          padding: 11px 12px;
          border: 1px solid rgba(13, 129, 130, 0.2);
          border-radius: 12px;
          background:
            linear-gradient(
              135deg,
              rgba(13, 129, 130, 0.15) 0%,
              rgba(232, 245, 245, 0.98) 62%,
              rgba(215, 181, 109, 0.12) 100%
            );
          box-shadow:
            inset 4px 0 0 var(--ec-main),
            0 7px 18px rgba(6, 77, 78, 0.07);
        }

        .speciality-highlight,
        .experience-highlight {
          min-width: 0;
        }

        .speciality-highlight:only-child {
          grid-column: 1 / -1;
        }

        .priority-label {
          display: block;
          margin-bottom: 5px;
          color: rgba(6, 77, 78, 0.62);
          font-size: 7.5px;
          font-weight: 900;
          line-height: 1;
          letter-spacing: 0.13em;
          text-transform: uppercase;
        }

        .speciality-highlight .priority-label {
          color: var(--ec-main-dark);
        }

        .speciality-highlight strong,
        .experience-highlight strong {
          display: block;
          font-weight: 800;
          line-height: 1.35;
        }

        .speciality-highlight strong {
          color: var(--ec-main);
          font-family: "DM Serif Display", serif;
          font-size: 17px;
          font-weight: 400;
          line-height: 1.16;
          letter-spacing: -0.01em;
        }

        .experience-highlight {
          padding-left: 12px;
          border-left: 1px solid rgba(13, 129, 130, 0.2);
        }

        .experience-highlight strong {
          color: #8E6A22;
          font-size: 12.5px;
          font-weight: 900;
          line-height: 1.25;
        }

        .doctor-qualification {
          width: 100%;
          min-width: 0;
          margin: 0 0 10px;
          padding: 9px 0 10px;
          border-top: 1px solid rgba(13, 129, 130, 0.13);
          border-bottom: 1px solid rgba(13, 129, 130, 0.13);
        }

        .doctor-qualification-label {
          display: flex;
          align-items: center;
          gap: 6px;
          margin-bottom: 5px;
          color: var(--ec-main);
          font-size: 7.5px;
          font-weight: 900;
          line-height: 1;
          letter-spacing: 0.12em;
          text-transform: uppercase;
        }

        .doctor-qualification-label svg {
          flex: 0 0 auto;
        }

        .doctor-qualification p {
          margin: 0;
          display: -webkit-box;
          overflow: hidden;
          color: var(--ec-text-muted);
          font-size: 10px;
          font-weight: 700;
          line-height: 1.38;
          -webkit-box-orient: vertical;
          -webkit-line-clamp: 2;
          overflow-wrap: anywhere;
        }

        .doctor-actions {
          display: grid;
          grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
          gap: 8px;
          width: 100%;
          min-width: 0;
          margin-top: auto;
          padding-top: 0;
          border-top: 0;
        }

        .doctor-actions.single-action {
          grid-template-columns: 1fr !important;
        }

        .doctor-actions.single-action .appointment-btn {
          width: 100%;
        }

        .profile-btn,
        .appointment-btn {
          width: 100%;
          min-width: 0;
          min-height: 38px;
          padding: 8px 10px;
          border-radius: 999px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          overflow: hidden;
          font-size: 10.5px;
          font-weight: 900;
          line-height: 1.25;
          text-decoration: none;
          letter-spacing: 0.1px;
          text-align: center;
          white-space: normal;
          overflow-wrap: anywhere;
          transition:
            transform 0.22s ease,
            background 0.22s ease,
            border-color 0.22s ease,
            color 0.22s ease,
            box-shadow 0.22s ease;
        }

        .profile-btn svg {
          flex: 0 0 auto;
        }

        @container (min-width: 350px) {
          .doctor-actions {
            grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
          }

          .profile-btn,
          .appointment-btn {
            min-height: 38px;
            padding-inline: 10px;
            font-size: 10.5px;
          }
        }

        @container (min-width: 430px) {
          .doctor-actions {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .profile-btn,
          .appointment-btn {
            font-size: 11px;
          }
        }

        .profile-btn {
          background: transparent;
          border: 1.5px solid var(--ec-main);
          color: var(--ec-main);
        }

        .profile-btn:hover {
          transform: translateY(-2px);
          background: var(--ec-main-soft);
          border-color: var(--ec-main-dark);
          color: var(--ec-main-dark);
        }

        .appointment-btn {
          border: 1.5px solid var(--ec-main);
          background: var(--ec-main);
          color: #FFFFFF;
          box-shadow: 0 8px 18px rgba(13, 129, 130, 0.18);
        }

        .appointment-btn:hover {
          transform: translateY(-2px);
          border-color: var(--ec-main-dark);
          background: var(--ec-main-dark);
          box-shadow: 0 12px 24px rgba(6, 77, 78, 0.24);
        }

        .profile-btn:focus-visible,
        .appointment-btn:focus-visible {
          outline: 3px solid rgba(215, 181, 109, 0.45);
          outline-offset: 3px;
        }

        .empty-state {
          max-width: 1280px;
          margin: 0 auto;
          text-align: center;
          padding: 80px 24px;
          background: #FFFFFF;
          border: 1px dashed var(--ec-border);
          border-radius: 18px;
        }

        .empty-state h3 {
          font-family: "DM Serif Display", serif;
          color: var(--ec-main);
          font-size: 26px;
          margin: 0 0 10px;
          font-weight: 400;
        }

        .empty-state p {
          color: var(--ec-text-muted);
          font-size: 15px;
          max-width: 440px;
          margin: 0 auto 22px;
          line-height: 1.6;
        }

        .empty-state .reset-btn {
          display: inline-flex;
          margin: 0 auto;
        }

        @media (max-width: 1199px) {
          .doctors-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            grid-auto-rows: 268px;
          }
        }

        @media (max-width: 1024px) {
          .doctors-hero {
            min-height: 430px;
            padding: 92px 24px 66px;
          }

          .filter-wrap {
            padding: 20px 24px;
          }

          .filter-row-top {
            grid-template-columns: 1fr;
          }

          .doctors-grid-section {
            padding: 32px 24px 170px;
          }
        }

        @media (max-width: 900px) {
          .doctors-grid {
            grid-template-columns: 1fr;
            grid-auto-rows: 256px;
            gap: 20px;
          }

          .doctor-card {
            grid-template-columns: minmax(170px, 31%) minmax(0, 69%);
          }
        }

        @media (max-width: 640px) {
          .doctors-hero {
            min-height: 360px;
            padding: 74px 18px 52px;
          }

          .doctors-hero-img {
            object-position: 62% center;
          }

          .doctors-title {
            font-size: clamp(28px, 9vw, 40px);
          }

          .doctors-subtitle {
            font-size: 14px;
          }

          .filter-section {
            position: relative;
          }

          .filter-wrap {
            padding: 18px 16px;
          }

          .search-box,
          .dept-select-wrap select {
            height: 48px;
          }

          .doctors-grid-section {
            padding: 28px 16px 150px;
          }

          .doctors-grid {
            grid-template-columns: 1fr;
            grid-auto-rows: 248px;
            gap: 16px;
          }

          .load-more-wrap {
            margin-top: 22px;
          }

          .load-more-btn {
            width: min(100%, 320px);
            min-width: 0;
            min-height: 50px;
            padding-inline: 18px;
          }

          .doctor-card-content {
            padding: 14px;
          }

          .doctor-priority {
            grid-template-columns: 1fr;
            gap: 7px;
            margin-bottom: 10px;
            padding: 10px;
          }

          .speciality-highlight strong {
            font-size: 15px;
          }

          .experience-highlight strong {
            font-size: 11.5px;
          }

          .doctor-name {
            font-size: 13px;
          }

          .doctor-editorial-rule {
            margin: 7px 0 9px;
          }

          .experience-highlight {
            padding: 7px 0 0;
            border-top: 1px solid rgba(13, 129, 130, 0.16);
            border-left: 0;
          }

          .doctor-qualification {
            margin-bottom: 8px;
            padding: 7px 0 8px;
          }

          .doctor-qualification-label {
            margin-bottom: 4px;
            font-size: 6.8px;
          }

          .doctor-qualification p {
            font-size: 9px;
            line-height: 1.32;
            -webkit-line-clamp: 2;
          }

          .doctor-actions {
            grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.15fr);
            gap: 7px;
          }

          .profile-btn,
          .appointment-btn {
            min-height: 38px;
            padding: 8px;
            font-size: 10px;
          }
        }

        @media (max-width: 420px) {
          .doctors-title {
            font-size: 28px;
          }

          .doctor-name {
            font-size: 12.5px;
          }

          .doctor-priority {
            padding: 9px;
          }

          .speciality-highlight strong {
            font-size: 14px;
          }

          .experience-highlight strong {
            font-size: 11px;
          }

          .experience-highlight {
            padding-top: 6px;
          }

          .doctor-card {
            grid-template-columns: 112px minmax(0, 1fr);
          }

          .doctor-image-wrap {
            min-height: 0;
          }

          .doctors-grid {
            grid-auto-rows: 254px;
          }

          .doctor-card-content {
            padding: 12px;
          }

          .doctor-qualification p {
            font-size: 8.7px;
          }

          .profile-btn svg {
            display: none;
          }
        }

        @supports (-webkit-touch-callout: none) {
          .filter-section {
            position: -webkit-sticky;
          }
        }

        /* =====================================================
           FINAL TEXT SIZE IMPROVEMENT
           Improved readability without changing the page layout.
        ===================================================== */
        .doctors-subtitle {
          font-size: clamp(16px, 1.5vw, 19px) !important;
        }

        .search-box input,
        .dept-select-wrap select {
          font-size: 16px !important;
        }

        .results-count,
        .reset-btn {
          font-size: 14px !important;
        }

        .doctor-name {
          font-size: 16px !important;
          line-height: 1.3 !important;
        }

        .priority-label,
        .doctor-qualification-label {
          font-size: 11px !important;
        }

        .speciality-highlight strong {
          font-size: 19px !important;
          line-height: 1.18 !important;
        }

        .experience-highlight strong {
          font-size: 15px !important;
          line-height: 1.35 !important;
        }

        .doctor-qualification p {
          font-size: 12.5px !important;
          line-height: 1.45 !important;
        }

        .profile-btn,
        .appointment-btn {
          font-size: 12px !important;
        }

        .load-more-btn span {
          font-size: 14px !important;
        }

        .load-more-btn small {
          font-size: 12px !important;
        }

        @media (max-width: 700px) {
          .doctor-name {
            font-size: 15px !important;
          }

          .speciality-highlight strong {
            font-size: 18px !important;
          }

          .experience-highlight strong {
            font-size: 14px !important;
          }

          .doctor-qualification p {
            font-size: 12px !important;
          }

          .profile-btn,
          .appointment-btn {
            font-size: 11.5px !important;
          }
        }


        /* =====================================================
           MOBILE DOCTOR CARDS — KEEP ACTION BUTTONS VISIBLE
           Text was increased, so fixed-height mobile cards were
           clipping the action buttons. Allow cards to grow.
        ===================================================== */
        @media (max-width: 640px) {
          .doctors-grid {
            grid-auto-rows: auto !important;
          }

          .doctor-card {
            height: auto !important;
            min-height: 310px !important;
          }

          .doctor-card-content {
            min-height: 310px !important;
          }

          .doctor-actions {
            margin-top: auto !important;
            padding-top: 10px !important;
          }

          .profile-btn,
          .appointment-btn {
            min-height: 40px !important;
            display: inline-flex !important;
            visibility: visible !important;
          }
        }

        @media (max-width: 420px) {
          .doctors-grid {
            grid-auto-rows: auto !important;
          }

          .doctor-card {
            min-height: 325px !important;
          }

          .doctor-card-content {
            min-height: 325px !important;
          }
        }


        /* =====================================================
           DESKTOP + TABLET DOCTOR CARD CUT FIX
           Allow cards to grow with content so bottom buttons
           are never clipped after the text-size increase.
        ===================================================== */
        .doctors-grid {
          grid-auto-rows: auto !important;
          align-items: stretch !important;
        }

        .doctor-card {
          height: auto !important;
          min-height: 300px !important;
        }

        .doctor-card-content {
          min-height: 300px !important;
        }

        .doctor-actions {
          margin-top: auto !important;
          padding-top: 10px !important;
        }

        .profile-btn,
        .appointment-btn {
          display: inline-flex !important;
          visibility: visible !important;
        }

        @media (max-width: 1199px) {
          .doctors-grid {
            grid-auto-rows: auto !important;
          }

          .doctor-card {
            min-height: 300px !important;
          }

          .doctor-card-content {
            min-height: 300px !important;
          }
        }

        @media (max-width: 900px) {
          .doctors-grid {
            grid-auto-rows: auto !important;
          }
        }

        @media (max-width: 640px) {
          .doctor-card {
            min-height: 310px !important;
          }

          .doctor-card-content {
            min-height: 310px !important;
          }
        }

      `}</style>

      <ContactFooter />
    </>
  );
}
