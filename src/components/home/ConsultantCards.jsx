import { useEffect, useMemo, useRef, useState } from "react"; 
import { useNavigate } from "react-router-dom"; 
import { Award, GraduationCap, CalendarDays, UserRound, Search, X, ChevronDown, Stethoscope } from "lucide-react"; 
 
/* Doctor photographs - synced from DoctorsPage */ 
import drSureshKrishnamurthyImage from "../../assets/images/Doctors/New folder/suresh.jpeg"; 
import drKarthickImage from "../../assets/images/Doctors/New folder/Dr Karthck Hunse Orthopedics.png"; 
import drSuryaImage from "../../assets/images/Doctors/New folder/Dr. Surya J Radiologist.png"; 
import drAbhijitJoshiImage from "../../assets/images/Doctors/New folder/Abhijit Joshi.jpeg"; 
import drShivakumarSImage from "../../assets/images/Doctors/New folder/Shivakumar S.jpeg"; 
import drSriduttShekarImage from "../../assets/images/Doctors/New folder/sriduttShekar.jpeg"; 
import drNagamaniYSImage from "../../assets/images/Doctors/New folder/Nagamani Warrier.jpeg"; 
import drPLakshmiImage from "../../assets/images/Doctors/New folder/Dr P lakshmi.png"; 
import drBarathSureshImage from "../../assets/images/Doctors/New folder/Dr Barath Suresh Orthopedics.jpeg"; 
import drSumaPrasannaKumarImage from "../../assets/images/Doctors/New folder/Dr Suma P Kumar Pulmonaology.png"; 
import drRoopaSureshImage from "../../assets/images/About/Dr Roopa Suresh Geriatrics (2).png"; 
import drPrashanthJainImage from "../../assets/images/Doctors/New folder/Dr Prashanth Jain Orthopedics.png"; 
import drAshwiniGTImage from "../../assets/images/Doctors/New folder/Dr Ashwini G T General Surgery.png"; 
import drSujayBRImage from "../../assets/images/Doctors/New folder/Dr Sujay B R General Surgery.png"; 
import drLakshmiShantharamImage from "../../assets/images/Doctors/New folder/Dr Lakshmi Shantaram ENT.png"; 
import drGurunathImage from "../../assets/images/Doctors/New folder/DR-Gurunatha-Reddy - Dr Guruanthreddy B.jpeg"; 
import drArunGunavardhananImage from "../../assets/images/Doctors/New folder/Arun Gunavardhanan.jpeg"; 
import drRameshRanganathanImage from "../../assets/images/Doctors/New folder/ramesh.jpeg"; 
import drRameshTSImage from "../../assets/images/Doctors/New folder/Dr. Ramesh T S General Surgery.png"; 
import drRameshSKImage from "../../assets/images/Doctors/New folder/Dr. Ramesh S K General Surgeon.png"; 
import drPreethuImage from "../../assets/images/Doctors/New folder/Dr. Preethu Pulmonology.png"; 
import drSanjanaGopalImage from "../../assets/images/Doctors/New folder/Dr Sanjana Gopal Surgical Gastroenterologist.png"; 
import drSandeepDixitImage from "../../assets/images/Doctors/New folder/Dr Sandeep Dixit Orthopedics.png"; 
import drSangeethaGBImage from "../../assets/images/Doctors/New folder/Dr Sangeetha G B General Medicine.png"; 
import drAashikYSImage from "../../assets/images/Doctors/New folder/Dr. Aashik Y S Medical Gastroenterology.png"; 
import drRashmiGRImage from "../../assets/images/Doctors/New folder/Dr. Rashmi G  R Diabetology.png"; 
import drGovindMittalImage from "../../assets/images/Doctors/New folder/Dr Govind Mittal Dermatology.png"; 
import drAkshayDhandaImage from "../../assets/images/Doctors/New folder/Dr Akshay Danda, Sports Medicine and Arthroscopy.png"; 
import drGopinathKSImage from "../../assets/images/Doctors/New folder/Dr Gopinath Oncosurgery.png"; 
import drShivanandaSwamyImage from "../../assets/images/Doctors/New folder/Dr. Shivananda Swamy Onco Surgery.png"; 
import drAmarendraSImage from "../../assets/images/Doctors/New folder/Dr Amerendra Oncosurgery.png"; 
import drShobhaGudiImage from "../../assets/images/Doctors/New folder/Dr Shoba Gudi Obstetrics And Gynecologist.png"; 
import drAdithyaGKImage from "../../assets/images/Doctors/New folder/Dr. Adithya G K Surgical Gastroenterology.png"; 
import drDarsanaGImage from "../../assets/images/Doctors/New folder/Dr Darsana Pulmonology.png"; 
import drRashmiAgarwalImage from "../../assets/images/Doctors/New folder/Dr. Rashmi Agarwal Dermatology.png"; 
import drVenkateshGKImage from "../../assets/images/Doctors/New folder/Dr Venkatesh Urology.png"; 
import drSandhyaThumsiLImage from "../../assets/images/Doctors/New folder/Dr. Sandhya Thumsi L Pshchologist.png"; 
import drSrinivasaSImage from "../../assets/images/Doctors/New folder/Dr srinivas.png"; 
import drAnupamaHegdeImage from "../../assets/images/Doctors/New folder/Dr anupama.png"; 
import drSharatDHegdeImage from "../../assets/images/Doctors/SharatD.jpeg";
import drTusharaJaiprakashImage from "../../assets/images/Doctors/TusharaJaiprakash.jpeg";
import drSridharImage from "../../assets/images/Doctors/SridharG.jpeg";
import drJigyasaThakurImage from "../../assets/images/Doctors/New folder/Dr Jigyasa (1).png"; 
import drHPCKhinchaImage from "../../assets/images/Doctors/New folder/Dr Khincha (1).png"; 
import drLokanathDImage from "../../assets/images/Doctors/New folder/Dr loknath.png"; 
import drDManjunathImage from "../../assets/images/Doctors/New folder/Dr Manjunath.png"; 
import drUdayBhaskarImage from "../../assets/images/Doctors/New folder/Dr. Uday .png"; 
import nithyaIyerImage from "../../assets/images/Doctors/New folder/Dr nitya.png"; 
 
// Exact display order used by DoctorsPage. 
const doctorsPageOrder = [ 
  "Dr Venkatesh G K", "Dr Gopinath K S", "Dr HPC Khincha", "Dr Lokanath D", 
  "Dr Suresh Krishnamurthy", "Dr P Lakshmi", "Dr Amarendra S", "Dr Sandhya Thumsi L", 
  "Dr Suma Prasanna Kumar", "Dr Ramesh Ranganathan", "Dr Rashmi G R", "Dr Shivananda Swamy", 
  "Dr Roopa Suresh", "Dr Srinivasa S", "Dr Uday Bhaskar", "Dr Lakshmi Shantharam", 
  "Dr Sandeep Dixit", "Dr Abhijit Joshi", "Dr Shivakumar S", "Dr Karthick Hunse", 
  "Dr D Manjunath", "Dr Prashanth Jain K", "Dr Sujay B R", "Dr Govind Mittal", 
  "Dr Adithya G K", "Dr Ashwini GT", "Dr Rashmi Agarwal", "Dr Nagamani YS", 
  "Dr Gurunathreddy B", "Dr Sanjana Gopal", "Dr Darsana G", "Dr Ramesh S K", 
  "Dr Sridutt Shekar", "Dr Anupama Hegde", "Dr Akshay Dhanda", 
  "Dr Barath Suresh", "Dr Jigyasa Thakur", "Dr Sangeetha G B", "Dr Surya J", 
  "Dr Tushara Jaiprakash", "Dr Sharat D Hegde", "Dr Sridhar G",
  "Dr Arun Gunavardhanan", "Dr Preethu P", "Dr Shobha Gudi", "Dr Ramesh T S", 
  "Nithya Iyer", "Dr Aashik Y S", 
]; 
 
const consultants = [ 
  { id: 1, name: "Dr Suresh Krishnamurthy", specialty: "Cardiology", qualifications: "MD, FMMC, FRCP (Edin.), FACC (USA); American Board Certified in Internal Medicine, Adult Cardiology, Echocardiography and Nuclear Cardiology", experience: "35 Years Experience", days: "By appointment", hours: "Call hospital", initials: "SK", slug: "dr-suresh-krishnamurthy", image: drSureshKrishnamurthyImage }, 
  { id: 2, name: "Dr Karthick Hunse", specialty: "Orthopedics", qualifications: "MBBS, DNB (Orthopaedics), MS (Orthopaedics), Fellowship in Arthroplasty", experience: "18 Years Experience", days: "Monday to Saturday", hours: "9:30 AM – 2:00 PM", initials: "KH", slug: "dr-karthick-hunse", image: drKarthickImage }, 
  { id: 3, name: "Dr Surya J", specialty: "Radiology", qualifications: "MDRD, MD Radiologist", experience: "2 Years Experience", days: "Monday to Saturday", hours: "9:00 AM – 4:00 PM", initials: "SJ", slug: "dr-surya-j", image: drSuryaImage }, 
  { id: 4, name: "Dr Abhijit Joshi", specialty: "Oral and Maxillofacial Surgery", qualifications: "MDS (OMFS), Fellow AOCMF - NHS Morriston Hospital, Wales, UK", experience: "19 Years Experience", days: "Every second Thursday of the month", hours: "By appointment", initials: "AJ", slug: "dr-abhijit-joshi", image: drAbhijitJoshiImage }, 
  { id: 5, name: "Dr Shivakumar S", specialty: "General & Laparoscopic Surgery", qualifications: "MBBS, DNB General Surgery, FNB, FMAS, FALS", experience: "18 Years Experience", days: "By appointment", hours: "Call hospital", initials: "SS", slug: "dr-shivakumar-s", image: drShivakumarSImage }, 
  { id: 6, name: "Dr P Lakshmi", specialty: "ENT (Otorhinolaryngology)", qualifications: "MS ENT, DLO (RCS), AASC", experience: "35 Years Experience", days: "By appointment", hours: "Call hospital", initials: "PL", slug: "p-lakshmi", image: drPLakshmiImage }, 
  { id: 7, name: "Dr Sridutt Shekar", specialty: "ENT (Otorhinolaryngology)", qualifications: "MBBS, MS ENT", experience: "9 Years Experience", days: "By appointment", hours: "Call hospital", initials: "SS", slug: "dr-sridutt-shekar", image: drSriduttShekarImage }, 
  { id: 8, name: "Dr Nagamani YS", specialty: "ENT (Otorhinolaryngology)", qualifications: "MS ENT, DNB ENT", experience: "14 Years Experience", days: "By appointment", hours: "Call hospital", initials: "NY", slug: "dr-nagamani-ys", image: drNagamaniYSImage }, 
  { id: 9, name: "Dr Prashanth Jain K", specialty: "Orthopedics", qualifications: "MBBS, D'Ortho, MS Ortho", experience: "16 Years Experience", days: "By appointment", hours: "Call hospital", initials: "PJ", slug: "dr-prashanth-jain-k", image: drPrashanthJainImage }, 
  { id: 10, name: "Dr Barath Suresh", specialty: "Orthopedics", qualifications: "MBBS, MS Orthopaedics, FIAS, ISAKOS Affiliated Fellowship", experience: "4 Years Experience", days: "By appointment", hours: "11:00 AM – 2:00 PM", initials: "BS", slug: "dr-barath-suresh", image: drBarathSureshImage }, 
  { id: 11, name: "Dr Ashwini GT", specialty: "General & Laparoscopic Surgery", qualifications: "MBBS, DNB (General Surgery)", experience: "15 Years Experience", days: "Monday to Saturday", hours: "5:00 PM – 6:00 PM", initials: "AG", slug: "dr-ashwini-gt", image: drAshwiniGTImage }, 
  { id: 12, name: "Dr Sujay B R", specialty: "General & Laparoscopic Surgery", qualifications: "MBBS, MS General Surgery, FMAS, FIAGES, EFIAGES, FALS", experience: "16 Years Experience", days: "By appointment", hours: "Call hospital", initials: "SB", slug: "dr-sujay-b-r", image: drSujayBRImage }, 
  { id: 13, name: "Dr Gurunathreddy B", specialty: "Vascular Surgery", qualifications: "MCh Vascular Surgery", experience: "14 Years Experience", days: "By appointment", hours: "5:00 PM – 7:00 PM", initials: "GB", slug: "dr-gurunathreddy-b", image: drGurunathImage }, 
  { id: 14, name: "Dr Lakshmi Shantharam", specialty: "ENT (Otorhinolaryngology)", qualifications: "MBBS, DLO, DNB (ENT), Mini Fellowship in Otology, Neurotology", experience: "21 Years Experience", days: "By appointment", hours: "Call hospital", initials: "LS", slug: "dr-lakshmi-shantharam", image: drLakshmiShantharamImage }, 
  { id: 15, name: "Dr Arun Gunavardhanan", specialty: "Nephrology", qualifications: "MBBS, MD General Medicine, DrNB Nephrology", experience: "Consultant Nephrologist", days: "Monday to Saturday", hours: "2:30 PM – 5:00 PM", initials: "AG", slug: "arun-gunavardhanan", image: drArunGunavardhananImage }, 
  { id: 16, name: "Dr Suma Prasanna Kumar", specialty: "Pulmonology", qualifications: "MBBS, MRCP, MD, CCST (UK), European Diploma in Respiratory Medicine", experience: "30 Years Experience", days: "Monday to Saturday", hours: "10:00 AM – 2:00 PM", initials: "SP", slug: "dr-suma-prasanna-kumar", image: drSumaPrasannaKumarImage }, 
  { id: 17, name: "Dr Roopa Suresh", specialty: "Geriatric Medicine", qualifications: "MBBS with Honors, American Board Certified in Internal Medicine and Geriatric Medicine", experience: "25 Years Experience", days: "By appointment", hours: "Call hospital", initials: "RS", slug: "dr-roopa-suresh", image: drRoopaSureshImage }, 
  { id: 18, name: "Dr Ramesh Ranganathan", specialty: "Neurosurgery", qualifications: "DNB Neurosurgery; MBBS, Mysore Medical College, 1983 batch", experience: "30 Years Experience", days: "By appointment", hours: "Call hospital", initials: "RR", slug: "dr-ramesh-ranganathan", image: drRameshRanganathanImage }, 
  { id: 19, name: "Dr Sandeep Dixit", specialty: "Orthopedics", qualifications: "MBBS, D Ortho, DNB Ortho; Fellowship in Joint Replacements (Germany)", experience: "21 Years Experience", days: "By appointment", hours: "Call hospital", initials: "SD", slug: null, image: drSandeepDixitImage }, 
  { id: 20, name: "Dr Srinivasa S", specialty: "Anaesthesiology, Critical Care & Palliative Care", qualifications: "MBBS, DA, FCEPC", experience: "22 Years Experience", days: "By appointment", hours: "Call hospital", initials: "SS", slug: null, image: drSrinivasaSImage }, 
  { id: 21, name: "Dr Anupama Hegde", specialty: "Internal Medicine", qualifications: "MBBS, MD", experience: "9 Years Experience", days: "By appointment", hours: "Call hospital", initials: "AH", slug: null, image: drAnupamaHegdeImage }, 
  { id: 22, name: "Dr Ramesh S K", specialty: "General & Laparoscopic Surgery", qualifications: "MBBS, MS (General Surgery), FIAGES, FMAS, FALS (Hernia)", experience: "10 Years Experience", days: "By appointment", hours: "Call hospital", initials: "RS", slug: null, image: drRameshSKImage }, 
  { id: 23, name: "Dr Sanjana Gopal", specialty: "Surgical Gastroenterology", qualifications: "MBBS, MS General Surgery, MCh Surgical Gastroenterology", experience: "14 Years Experience", days: "By appointment", hours: "Call hospital", initials: "SG", slug: null, image: drSanjanaGopalImage }, 
  { id: 24, name: "Dr Rashmi G R", specialty: "Diabetology", qualifications: "MBBS, DDM (Diploma in Diabetes), CCEBDM, CCMTD (Thyroid), CCMH (Hypertension), FEM (Royal Liverpool, London)", experience: "29 Years Experience", days: "By appointment", hours: "Call hospital", initials: "RG", slug: null, image: drRashmiGRImage }, 
  { id: 25, name: "Dr Govind Mittal", specialty: "Dermatology", qualifications: "MBBS, MD DYL, FRGUHS, FIADYL", experience: "16 Years Experience", days: "By appointment", hours: "Call hospital", initials: "GM", slug: null, image: drGovindMittalImage }, 
  { id: 26, name: "Dr Gopinath K S", specialty: "Surgical Oncology", qualifications: "MBBS, MS (Bombay), FRCS (Edin), MAMS, FICS, FAMS", experience: "51 Years Experience", days: "By appointment", hours: "Call hospital", initials: "GK", slug: null, image: drGopinathKSImage }, 
  { id: 27, name: "Dr Shivananda Swamy", specialty: "Oncology", qualifications: "MBBS, MS, FICS, DMAS", experience: "29 Years Experience", days: "By appointment", hours: "Call hospital", initials: "SS", slug: null, image: drShivanandaSwamyImage }, 
  { id: 28, name: "Dr Amarendra S", specialty: "Oncology", qualifications: "MBBS, MS (General Surgery), MCh (Surgical Oncology)", experience: "35 Years Experience", days: "By appointment", hours: "Call hospital", initials: "AS", slug: null, image: drAmarendraSImage }, 
  { id: 29, name: "Dr Lokanath D", specialty: "Medical Oncology", qualifications: "MBBS, MD, DM", experience: "41 Years Experience", days: "By appointment", hours: "Call hospital", initials: "LD", slug: null, image: drLokanathDImage }, 
  { id: 32, name: "Dr Jigyasa Thakur", specialty: "Psychology & Rehabilitation", qualifications: "MPsych, MA Clinical Psychology, CMFT, PFA", experience: "4 Years Experience", days: "By appointment", hours: "Call hospital", initials: "JT", slug: null, image: drJigyasaThakurImage }, 
  { id: 33, name: "Dr D Manjunath", specialty: "Cardiology", qualifications: "MBBS, MD (General Medicine), DM (Cardiology)", experience: "18 Years Experience", days: "By appointment", hours: "Call hospital", initials: "DM", slug: null, image: drDManjunathImage }, 
  { id: 34, name: "Dr Adithya G K", specialty: "Surgical Gastroenterology", qualifications: "MBBS, MS (General Surgery), DNB (Surgical Gastroenterology)", experience: "16 Years Experience", days: "By appointment", hours: "Call hospital", initials: "AG", slug: null, image: drAdithyaGKImage }, 
  { id: 35, name: "Dr Shobha Gudi", specialty: "Gynecology & Obstetrics", qualifications: "MD, DNB, CIMP, FICOG", days: "By appointment", hours: "Call hospital", initials: "SG", slug: null, image: drShobhaGudiImage }, 
  { id: 36, name: "Dr Ramesh T S", specialty: "General & Laparoscopic Surgery", qualifications: "MBBS, DNB (General Surgery), MRCS Ed. (UK), FMAS, FAIS", days: "By appointment", hours: "Call hospital", initials: "RT", slug: null, image: drRameshTSImage }, 
  { id: 37, name: "Nithya Iyer", specialty: "Yoga Therapy", qualifications: "PGD - Yoga Therapy", days: "By appointment", hours: "Call hospital", initials: "NI", slug: null, image: nithyaIyerImage }, 
  { id: 38, name: "Dr Darsana G", specialty: "Pulmonology", qualifications: "MBBS, DNB Respiratory Medicine, Fellowship in Allergy and Allergen-Specific Immunotherapy", experience: "11 Years Experience", days: "By appointment", hours: "Call hospital", initials: "DG", slug: null, image: drDarsanaGImage }, 
  { id: 39, name: "Dr Preethu P", specialty: "Pulmonology", qualifications: "MBBS, DNB Respiratory Medicine, EDARM", experience: "1 Year Experience", days: "By appointment", hours: "Call hospital", initials: "PP", slug: null, image: drPreethuImage }, 
  { id: 40, name: "Dr Rashmi Agarwal", specialty: "Dermatology", qualifications: "MBBS, MD (Dermatology), FRGUHS (Paediatric Dermatology)", experience: "15 Years Experience", days: "By appointment", hours: "Call hospital", initials: "RA", slug: null, image: drRashmiAgarwalImage }, 
  { id: 48, name: "Dr Tushara Jaiprakash", specialty: "Dermatology", qualifications: "MBBS, MD", experience: "1 Year Experience", days: "By appointment", hours: "7:00 PM – 8:30 PM", initials: "TJ", slug: "dr-tushara-jaiprakash", image: drTusharaJaiprakashImage },
  { id: 41, name: "Dr Sangeetha G B", specialty: "Internal Medicine", qualifications: "MBBS, MD (General Medicine)", experience: "4 Years Experience", days: "Monday to Saturday", hours: "11:00 AM – 1:30 PM", initials: "SG", slug: "dr-sangeetha-g-b", image: drSangeethaGBImage }, 
  { id: 49, name: "Dr Sharat D Hegde", specialty: "Internal Medicine", qualifications: "MBBS, DNB (General Medicine)", experience: "25 Years Experience", days: "By appointment", hours: "10:00 AM – 1:00 PM", initials: "SH", slug: "dr-sharat-d-hegde", image: drSharatDHegdeImage },
  { id: 50, name: "Dr Sridhar G", specialty: "Neurosurgery", qualifications: "MBBS, MS, MCh Neurosurgery", experience: "4.5 Years Experience", days: "By appointment", hours: "5:00 PM – 7:00 PM", initials: "SG", slug: "dr-sridhar-g", image: drSridharImage },
  { id: 42, name: "Dr Aashik Y S", specialty: "Medical Gastroenterologist and Hepatologist", qualifications: "MBBS, MD General Medicine, DNB General Medicine, DM Medical Gastroenterology", experience: "10 Years Experience", days: "By appointment", hours: "Call hospital", initials: "AY", slug: null, image: drAashikYSImage }, 
  { id: 43, name: "Dr Venkatesh G K", specialty: "Urology", qualifications: "MBBS, MS (General Surgery), MCh (Urology)", experience: "53 Years Experience", days: "By appointment", hours: "Call hospital", initials: "VG", slug: null, image: drVenkateshGKImage }, 
  { id: 44, name: "Dr Uday Bhaskar", specialty: "Urology", qualifications: "MBBS, MS, MCh (Urology), FMAS, Robotic Surgery", experience: "22 Years Experience", days: "By appointment", hours: "Call hospital", initials: "UB", slug: null, image: drUdayBhaskarImage }, 
  { id: 45, name: "Dr Sandhya Thumsi L", specialty: "Psychology & Rehabilitation", qualifications: "MBBS, MD (Pathology), MSc Anatomy, Master's in Social Sciences (Counselling)", experience: "34 Years Experience", days: "By appointment", hours: "Call hospital", initials: "ST", slug: null, image: drSandhyaThumsiLImage }, 
  { id: 46, name: "Dr Akshay Dhanda", specialty: "Orthopedics", qualifications: "MBBS, MS (Ortho), DNB (Ortho), MNAMS, FRUGHS (Sports), FIPM, FIAS (South Korea), Diploma in Football Medicine (FIFA)", experience: "9 Years Experience", days: "By appointment", hours: "Call hospital", initials: "AD", slug: null, image: drAkshayDhandaImage }, 
  { id: 47, name: "Dr HPC Khincha", specialty: "Orthopedics", qualifications: "FRCS (Edin), MCh (Ortho), FRCS Ed (Ortho), FASIF (Swiss)", experience: "47 Years Experience", days: "By appointment", hours: "Call hospital", initials: "HK", slug: null, image: drHPCKhinchaImage }, 
].sort((a, b) => { 
  const nameA = a.name.replace(/^Dr\s+/i, "").trim(); 
  const nameB = b.name.replace(/^Dr\s+/i, "").trim(); 
  return nameA.localeCompare(nameB, undefined, { sensitivity: "base" }); 
}); 
 
const filters = [
  "All",
  ...[
    "Cardiology", "Orthopedics", "Radiology", "Oral and Maxillofacial Surgery",
    "General & Laparoscopic Surgery", "ENT (Otorhinolaryngology)", "Vascular Surgery",
    "Nephrology", "Pulmonology", "Geriatric Medicine", "Neurosurgery",
    "Anaesthesiology, Critical Care & Palliative Care", "Internal Medicine",
    "Surgical Gastroenterology", "Diabetology", "Dermatology", "Oncology",
    "Medical Oncology", "Surgical Oncology", "Psychiatry", "Psychology & Rehabilitation",
    "Gynecology & Obstetrics", "Yoga Therapy",
    "Medical Gastroenterologist and Hepatologist", "Urology",
  ].sort((a, b) => a.localeCompare(b, undefined, { sensitivity: "base" })),
];
 
 
const commonSearchTerms = { 
  Cardiology: [ 
    "heart", "heart doctor", "cardiac", "cardiologist", "chest pain", 
    "palpitation", "bp", "blood pressure", "hypertension" 
  ], 
  Orthopedics: [ 
    "bone", "bone doctor", "joint", "joint pain", "knee", "knee pain", 
    "hip", "shoulder", "back pain", "fracture", "ortho", "orthopaedic" 
  ], 
  Radiology: [ 
    "scan", "xray", "x-ray", "ct scan", "mri", "ultrasound", "imaging" 
  ], 
  "Oral and Maxillofacial Surgery": [ 
    "jaw", "jaw doctor", "face surgery", "facial injury", "mouth surgery", 
    "oral surgery", "maxillofacial" 
  ], 
  "General & Laparoscopic Surgery": [ 
    "general surgeon", "surgery", "hernia", "gallbladder", "gallstone", 
    "appendix", "piles", "fissure", "fistula", "laparoscopy" 
  ], 
  "ENT (Otorhinolaryngology)": [ 
    "ent", "ear", "nose", "throat", "ear doctor", "sinus", "tonsil", 
    "hearing", "vertigo" 
  ], 
  "Vascular Surgery": [ 
    "vein", "veins", "artery", "vascular", "varicose veins", 
    "leg swelling", "blood vessel" 
  ], 
  Nephrology: [ 
    "kidney", "kidney doctor", "renal", "dialysis", "creatinine" 
  ], 
  Pulmonology: [ 
    "lung", "lungs", "lung doctor", "chest doctor", "breathing", 
    "breathlessness", "asthma", "cough", "copd", "respiratory" 
  ], 
  "Geriatric Medicine": [ 
    "elderly", "old age", "senior citizen", "geriatric", "ageing" 
  ], 
  Neurosurgery: [ 
    "brain surgery", "spine surgery", "neurosurgeon", "brain tumor", 
    "slip disc", "spine" 
  ], 
  "Anaesthesiology, Critical Care & Palliative Care": [ 
    "icu", "critical care", "pain relief", "palliative", "anaesthesia", 
    "anesthesia" 
  ], 
  "Internal Medicine": [ 
    "general physician", "physician", "fever", "infection", "general medicine", 
    "body pain" 
  ], 
  "Surgical Gastroenterology": [ 
    "stomach surgery", "intestinal surgery", "gut surgery", "liver surgery", 
    "gastro surgery" 
  ], 
  Diabetology: [ 
    "diabetes", "sugar", "sugar doctor", "high sugar", "diabetic" 
  ], 
  Dermatology: [ 
    "skin", "skin doctor", "hair", "hair fall", "acne", "rash", 
    "allergy", "dermatologist" 
  ], 
  Oncology: [ 
    "cancer", "cancer doctor", "oncologist", "tumor", "tumour" 
  ], 
  "Medical Oncology": [ 
    "cancer", "cancer medicine", "chemotherapy", "oncologist" 
  ], 
  "Surgical Oncology": [ 
    "cancer", "cancer surgery", "tumor surgery", "tumour surgery" 
  ], 
  Psychiatry: [ 
    "mental health", "depression", "anxiety", "stress", "sleep problem", 
    "psychiatrist" 
  ], 
  "Psychology & Rehabilitation": [ 
    "psychologist", "counselling", "counseling", "therapy", "mental health", 
    "stress", "anxiety", "depression", "rehabilitation" 
  ], 
  "Gynecology & Obstetrics": [ 
    "women doctor", "ladies doctor", "pregnancy", "pregnant", "period", 
    "periods", "pcod", "pcos", "gynecologist", "gynaecologist", "obgyn" 
  ], 
  "Yoga Therapy": [ 
    "yoga", "yoga therapy", "wellness", "breathing exercise" 
  ], 
  "Medical Gastroenterologist and Hepatologist": [ 
    "stomach", "stomach doctor", "gastric", "acidity", "digestion", 
    "digestive", "liver", "liver doctor", "gut", "gastro", "gastroenterologist", 
    "medical gastroenterologist", "hepatologist", "constipation" 
  ], 
  Urology: [ 
    "urine", "urinary", "urology", "prostate", "kidney stone", 
    "urine problem", "male urinary" 
  ], 
}; 
 
const normalizeSearchText = (value = "") => 
  value 
    .toLowerCase() 
    .replace(/[^a-z0-9\s]/g, " ") 
    .replace(/\s+/g, " ") 
    .trim(); 
 
const doctorMatchesCommonSearch = (doctor, query) => { 
  const normalizedQuery = normalizeSearchText(query); 
  if (!normalizedQuery) return true; 
 
  const specialtyTerms = commonSearchTerms[doctor.specialty] || []; 
  const searchableText = normalizeSearchText( 
    [ 
      doctor.name, 
      doctor.specialty, 
      doctor.qualifications, 
      ...specialtyTerms, 
    ].join(" ") 
  ); 
 
  return normalizedQuery 
    .split(" ") 
    .filter(Boolean) 
    .every((term) => searchableText.includes(term)); 
}; 
 
export default function ConsultantCards() { 
  const navigate = useNavigate(); 
  const [activeFilter, setActiveFilter] = useState("All"); 
  const [searchQuery, setSearchQuery] = useState(""); 
  const [appliedSearch, setAppliedSearch] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const [currentGroup, setCurrentGroup] = useState(0); 
  const [cardsPerView, setCardsPerView] = useState(4); 
  const [isAutoPaused, setIsAutoPaused] = useState(false); 
  const [slideDirection, setSlideDirection] = useState("next"); 
  const resumeTimerRef = useRef(null);
  const touchStartXRef = useRef(null);
  const touchStartYRef = useRef(null);
 
  useEffect(() => { 
    const mobileQuery = window.matchMedia("(max-width: 650px)"); 
    const tabletQuery = window.matchMedia("(min-width: 651px) and (max-width: 950px)"); 
    const laptopQuery = window.matchMedia("(min-width: 951px) and (max-width: 1199px)"); 
 
    const updateCardsPerView = () => { 
      if (mobileQuery.matches) setCardsPerView(1); 
      else if (tabletQuery.matches) setCardsPerView(1); 
      else if (laptopQuery.matches) setCardsPerView(2); 
      else setCardsPerView(2); 
    }; 
 
    updateCardsPerView(); 
    mobileQuery.addEventListener("change", updateCardsPerView); 
    tabletQuery.addEventListener("change", updateCardsPerView); 
    laptopQuery.addEventListener("change", updateCardsPerView); 
    return () => { 
      mobileQuery.removeEventListener("change", updateCardsPerView); 
      tabletQuery.removeEventListener("change", updateCardsPerView); 
      laptopQuery.removeEventListener("change", updateCardsPerView); 
    }; 
  }, []); 
 
  const filteredDoctors = useMemo(() => {
    const normalizedSearch = appliedSearch.trim().toLowerCase();
    let specialtyDoctors = consultants;

    if (activeFilter === "Oncology") {
      specialtyDoctors = consultants.filter((d) =>
        ["Oncology", "Medical Oncology", "Surgical Oncology"].includes(d.specialty)
      );
    } else if (activeFilter !== "All") {
      specialtyDoctors = consultants.filter((d) => d.specialty === activeFilter);
    }

    if (!normalizedSearch) return specialtyDoctors;
    return specialtyDoctors.filter((doctor) =>
      doctorMatchesCommonSearch(doctor, normalizedSearch)
    );
  }, [activeFilter, appliedSearch]);

  const autocompleteSuggestions = useMemo(() => {
    const query = normalizeSearchText(searchQuery);
    if (!query || query.length < 2) return [];

    const suggestions = [];
    const seenValues = new Set();

    const getMatchRank = (text) => {
      const normalized = normalizeSearchText(text);
      if (normalized === query) return 0;
      if (normalized.startsWith(query)) return 1;
      if (normalized.includes(query)) return 2;
      return 99;
    };

    const addSuggestion = (label, type, value = label, rank = 2) => {
      // Deduplicate by the actual search value, not by type/label.
      // Example: "cancer" may belong to multiple oncology specialties,
      // but should appear only once in autocomplete.
      const key = normalizeSearchText(value);
      if (!key || seenValues.has(key)) return;

      seenValues.add(key);
      suggestions.push({ label, type, value, rank });
    };

    // 1. Specialities
    filters
      .filter((item) => item !== "All")
      .map((item) => ({ item, rank: getMatchRank(item) }))
      .filter(({ rank }) => rank < 99)
      .sort((a, b) => a.rank - b.rank || a.item.localeCompare(b.item))
      .forEach(({ item, rank }) =>
        addSuggestion(item, "Speciality", item, rank)
      );

    // 2. Doctors
    consultants
      .map((doctor) => ({ doctor, rank: getMatchRank(doctor.name) }))
      .filter(({ rank }) => rank < 99)
      .sort((a, b) =>
        a.rank - b.rank || a.doctor.name.localeCompare(b.doctor.name)
      )
      .forEach(({ doctor, rank }) =>
        addSuggestion(doctor.name, "Doctor", doctor.name, rank)
      );

    // 3. Health concerns — flatten first, then deduplicate the term itself.
    const concernTerms = [];
    Object.values(commonSearchTerms).forEach((terms) => {
      terms.forEach((term) => {
        const rank = getMatchRank(term);
        if (rank < 99) concernTerms.push({ term, rank });
      });
    });

    concernTerms
      .sort((a, b) => a.rank - b.rank || a.term.localeCompare(b.term))
      .forEach(({ term, rank }) =>
        addSuggestion(term, "Health concern", term, rank)
      );

    // Keep the dropdown concise and avoid repeated-looking autofill options.
    return suggestions
      .sort((a, b) => a.rank - b.rank)
      .slice(0, 6);
  }, [searchQuery]);

  const applySearch = (value = searchQuery) => {
    const cleanValue = value.trim();
    setSearchQuery(cleanValue);
    setAppliedSearch(cleanValue);
    setSearchFocused(false);
    pauseAfterInteraction();
  };

  const groups = useMemo(() => { 
    const result = []; 
    for (let i = 0; i < filteredDoctors.length; i += cardsPerView) { 
      result.push(filteredDoctors.slice(i, i + cardsPerView)); 
    } 
    return result.length ? result : [[]]; 
  }, [filteredDoctors, cardsPerView]); 
 
  useEffect(() => setCurrentGroup(0), [activeFilter, appliedSearch, cardsPerView]); 
  useEffect(() => () => resumeTimerRef.current && window.clearTimeout(resumeTimerRef.current), []); 
 
  const pauseAfterInteraction = () => { 
    setIsAutoPaused(true); 
    if (resumeTimerRef.current) window.clearTimeout(resumeTimerRef.current); 
    resumeTimerRef.current = window.setTimeout(() => setIsAutoPaused(false), 8000); 
  }; 
  const pauseWhileInteracting = () => { 
    if (resumeTimerRef.current) window.clearTimeout(resumeTimerRef.current); 
    setIsAutoPaused(true); 
  }; 
  const resumeAutoScroll = () => { 
    if (resumeTimerRef.current) window.clearTimeout(resumeTimerRef.current); 
    setIsAutoPaused(false); 
  }; 
 
  const handlePrevious = () => { 
    if (groups.length <= 1) return; 
    pauseAfterInteraction(); 
    setSlideDirection("previous"); 
    setCurrentGroup((p) => (p - 1 + groups.length) % groups.length); 
  }; 
  const handleNext = () => { 
    if (groups.length <= 1) return; 
    pauseAfterInteraction(); 
    setSlideDirection("next"); 
    setCurrentGroup((p) => (p + 1) % groups.length); 
  };

  const handleTouchStart = (event) => {
    pauseWhileInteracting();

    const touch = event.touches?.[0];
    if (!touch) return;

    touchStartXRef.current = touch.clientX;
    touchStartYRef.current = touch.clientY;
  };

  const handleTouchEnd = (event) => {
    const touch = event.changedTouches?.[0];

    if (
      !touch ||
      touchStartXRef.current === null ||
      touchStartYRef.current === null
    ) {
      pauseAfterInteraction();
      return;
    }

    const deltaX = touch.clientX - touchStartXRef.current;
    const deltaY = touch.clientY - touchStartYRef.current;

    touchStartXRef.current = null;
    touchStartYRef.current = null;

    // Only treat the gesture as a carousel swipe when it is clearly horizontal.
    // Vertical gestures remain normal page scrolling.
    const isHorizontalSwipe =
      Math.abs(deltaX) > Math.abs(deltaY) &&
      Math.abs(deltaX) >= 45;

    if (isHorizontalSwipe && groups.length > 1) {
      if (deltaX < 0) {
        // Finger moves left -> show next doctor/card group.
        handleNext();
      } else {
        // Finger moves right -> show previous doctor/card group.
        handlePrevious();
      }
      return;
    }

    pauseAfterInteraction();
  };

  const handleTouchCancel = () => {
    touchStartXRef.current = null;
    touchStartYRef.current = null;
    pauseAfterInteraction();
  }; 
 
  useEffect(() => { 
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches; 
    if (isAutoPaused || groups.length <= 1 || prefersReducedMotion) return undefined; 
    const timer = window.setInterval(() => { 
      setSlideDirection("next"); 
      setCurrentGroup((p) => (p + 1) % groups.length); 
    }, 5000); 
    return () => window.clearInterval(timer); 
  }, [groups.length, isAutoPaused]); 
 
  const visibleDoctors = groups[currentGroup] || []; 
 
  
  // Preload current and next carousel images for faster transitions.
  useEffect(() => {
    if (!groups.length) return undefined;

    const nextGroupIndex =
      groups.length > 1 ? (currentGroup + 1) % groups.length : currentGroup;

    const imagesToPreload = [
      ...(groups[currentGroup] || []),
      ...(groups[nextGroupIndex] || []),
    ]
      .map((doctor) => doctor.image)
      .filter(Boolean);

    const uniqueImages = [...new Set(imagesToPreload)];

    uniqueImages.forEach((src) => {
      const img = new Image();
      img.decoding = "async";
      img.src = src;
    });

    return undefined;
  }, [groups, currentGroup]);

const formatExperience = (value = "") => { 
    if (!value || typeof value !== "string") return ""; 
    return value.replace(/\s+Years?\s+Experience$/i, " yrs experience"); 
  }; 
 
  const formatSpecialty = (value) => { 
    const shortLabels = { 
      "ENT (Otorhinolaryngology)": "ENT", 
      "Anaesthesiology, Critical Care & Palliative Care": "Anaesthesiology & Critical Care", 
      "Psychology & Rehabilitation": "Psychology & Rehab", 
      "Gynecology & Obstetrics": "Obstetrics & Gynecology", 
    }; 
    return shortLabels[value] || value; 
  }; 
 
  return ( 
    <> 
      <style>{` 
        .cc3-section, .cc3-section * { box-sizing: border-box; } 
 
        .cc3-section { 
          position: relative; 
          padding: 96px 24px; 
          background: #0D8182; 
          font-family: "DM Sans", Inter, Arial, sans-serif; 
        } 
 
        .cc3-container { width: min(1280px, 100%); margin: 0 auto; } 
 
        .cc3-heading-row { 
          display: grid; 
          grid-template-columns: minmax(0, 1fr) minmax(280px, 380px); 
          align-items: end; 
          gap: 48px; 
          margin-bottom: 44px; 
          padding-bottom: 32px; 
          border-bottom: 1px solid rgba(255, 255, 255, 0.16); 
        } 
 
        .cc3-kicker { 
          display: flex; 
          align-items: center; 
          gap: 10px; 
          margin: 0 0 14px; 
          color: #D7B56D; 
          font-size: 11px; 
          font-weight: 700; 
          letter-spacing: 0.18em; 
          text-transform: uppercase; 
        } 
        .cc3-kicker::before { content: ""; width: 30px; height: 1px; background: #D7B56D; } 
 
        .cc3-title { 
          margin: 0; 
          color: #ffffff; 
          font-family: "DM Serif Display", "Playfair Display", Georgia, serif; 
          font-size: clamp(36px, 4vw, 50px); 
          font-weight: 400; 
          line-height: 1.08; 
          letter-spacing: -0.02em; 
        } 
 
        .cc3-intro { margin: 0; color: rgba(255,255,255,0.72); font-size: 14.5px; line-height: 1.75; } 
 
        .cc3-toolbar { 
          display: flex; 
          align-items: center; 
          justify-content: space-between; 
          gap: 20px; 
          margin-bottom: 30px; 
        } 
 
        .cc3-filter-row { display: flex; gap: 8px; overflow-x: auto; scrollbar-width: none; } 
        .cc3-filter-row::-webkit-scrollbar { display: none; } 
 
        .cc3-filter { 
          flex-shrink: 0; 
          min-height: 36px; 
          padding: 0 15px; 
          border: 1px solid rgba(255,255,255,0.22); 
          border-radius: 3px; 
          background: transparent; 
          color: rgba(255,255,255,0.78); 
          cursor: pointer; 
          font-family: inherit; 
          font-size: 11px; 
          font-weight: 600; 
          letter-spacing: 0.03em; 
          transition: background 160ms ease, color 160ms ease, border-color 160ms ease; 
        } 
        .cc3-filter:hover, .cc3-filter.active { 
          background: #D7B56D; 
          border-color: #D7B56D; 
          color: #0D8182; 
        } 
 
        .cc3-arrows { display: flex; align-items: center; gap: 8px; flex-shrink: 0; } 
        .cc3-count { min-width: 40px; color: rgba(255,255,255,0.7); font-size: 11px; font-weight: 600; text-align: center; } 
        .cc3-arrow { 
          display: inline-flex; 
          align-items: center; 
          justify-content: center; 
          width: 38px; 
          height: 38px; 
          border: 1px solid rgba(255,255,255,0.24); 
          border-radius: 3px; 
          background: transparent; 
          color: #fff; 
          cursor: pointer; 
          font-size: 15px; 
          transition: background 160ms ease, border-color 160ms ease, color 160ms ease; 
        } 
        .cc3-arrow:hover { background: #D7B56D; border-color: #D7B56D; color: #0D8182; } 
        .cc3-arrow:disabled { opacity: 0.35; cursor: not-allowed; } 
 
        .cc3-carousel { overflow: hidden; padding: 4px 2px 8px; } 
 
        .cc3-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px; } 
        .cc3-grid--next { animation: cc3-next 480ms cubic-bezier(0.22,1,0.36,1) both; } 
        .cc3-grid--previous { animation: cc3-prev 480ms cubic-bezier(0.22,1,0.36,1) both; } 
        @keyframes cc3-next { from { opacity: 0.2; transform: translateX(20px);} to { opacity: 1; transform: translateX(0);} } 
        @keyframes cc3-prev { from { opacity: 0.2; transform: translateX(-20px);} to { opacity: 1; transform: translateX(0);} } 
 
        /* Card - horizontal editorial layout */ 
        .cc3-card { 
          display: grid; 
          grid-template-columns: 132px minmax(0, 1fr); 
          background: #ffffff; 
          border-radius: 6px; 
          overflow: hidden; 
          transition: transform 200ms ease, box-shadow 200ms ease; 
        } 
        .cc3-card:hover { transform: translateY(-3px); box-shadow: 0 18px 36px rgba(0,0,0,0.22); } 
 
        .cc3-media { 
          position: relative; 
          width: 100%; 
          height: 100%; 
          min-height: 190px; 
          background: linear-gradient(180deg, #EFF6F5 0%, #E4F1EF 100%); 
        } 
        .cc3-photo { width: 100%; height: 100%; object-fit: cover; object-position: center top; display: block; background: linear-gradient(180deg, #EFF6F5 0%, #E4F1EF 100%); } 
        .cc3-photo-fallback { width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; } 
        .cc3-photo-fallback span { 
          width: 52px; height: 52px; 
          display: flex; align-items: center; justify-content: center; 
          border-radius: 50%; 
          background: #0D8182; color: #fff; 
          font-size: 16px; font-weight: 700; 
        } 
 
        .cc3-body { display: flex; flex-direction: column; padding: 18px 18px 16px; min-width: 0; } 
 
        .cc3-name { 
          margin: 0 0 4px; 
          color: #0D8182; 
          font-family: "DM Serif Display", "Playfair Display", Georgia, serif; 
          font-size: 19px; 
          font-weight: 400; 
          line-height: 1.2; 
        } 
 
        .cc3-specialty { 
          margin: 0 0 10px; 
          padding-bottom: 10px; 
          border-bottom: 2px solid #D7B56D; 
          display: inline-block; 
          width: fit-content; 
          color: #0D8182; 
          font-size: 12px; 
          font-weight: 700; 
          letter-spacing: 0.03em; 
          text-transform: uppercase; 
        } 
 
        .cc3-qual { 
          margin: 0 0 12px; 
          color: #647773; 
          font-size: 11.5px; 
          line-height: 1.55; 
          display: -webkit-box; 
          -webkit-box-orient: vertical; 
          -webkit-line-clamp: 2; 
          overflow: hidden; 
        } 
 
        .cc3-experience { 
          margin: 0 0 14px; 
          color: #8A671B; 
          font-size: 11.5px; 
          font-weight: 700; 
        } 
 
        .cc3-actions { display: flex; gap: 14px; margin-top: auto; align-items: center; flex-wrap: wrap; } 
        .cc3-book { 
          border: none; 
          background: none; 
          padding: 0; 
          color: #0D8182; 
          cursor: pointer; 
          font-family: inherit; 
          font-size: 12px; 
          font-weight: 700; 
          letter-spacing: 0.02em; 
          border-bottom: 1px solid #0D8182; 
          transition: color 160ms ease, border-color 160ms ease; 
        } 
        .cc3-book:hover { color: #086D6E; } 
        .cc3-profile { 
          border: none; 
          background: none; 
          padding: 0; 
          color: #9A721E; 
          cursor: pointer; 
          font-family: inherit; 
          font-size: 12px; 
          font-weight: 700; 
          border-bottom: 1px solid #D7B56D; 
        } 
        .cc3-profile:hover { color: #7A5914; } 
 
        .cc3-bottom { display: flex; justify-content: center; margin-top: 40px; } 
        .cc3-view-all { 
          display: inline-flex; 
          align-items: center; 
          gap: 12px; 
          min-height: 50px; 
          padding: 0 26px; 
          border-radius: 999px; 
          background: #D7B56D; 
          color: #0D8182; 
          font-size: 12px; 
          font-weight: 700; 
          letter-spacing: 0.03em; 
          text-decoration: none; 
          transition: background 160ms ease, color 160ms ease; 
        } 
        .cc3-view-all:hover { background: #ffffff; } 
 
        @media (max-width: 950px) { 
          .cc3-heading-row { grid-template-columns: 1fr; gap: 14px; } 
        } 
        @media (max-width: 650px) { 
          .cc3-section { padding: 54px 14px; } 
          .cc3-toolbar { flex-direction: column; align-items: stretch; gap: 14px; } 
          .cc3-arrows { justify-content: space-between; } 
          .cc3-grid { grid-template-columns: 1fr; } 
          .cc3-card { grid-template-columns: 108px minmax(0, 1fr); } 
          .cc3-media { min-height: 160px; } 
          .cc3-view-all { width: 100%; justify-content: center; } 
        } 
        @media (max-width: 400px) { 
          .cc3-card { grid-template-columns: 92px minmax(0, 1fr); } 
        } 
 
 
        /* ========================================================= 
           ACCESSIBILITY TYPOGRAPHY OVERRIDE 
           Larger, clearer text for older users 
           ========================================================= */ 
 
        .cc3-kicker { 
          font-size: 14px !important; 
          line-height: 1.3 !important; 
        } 
 
        .cc3-title { 
          font-size: clamp(40px, 4.4vw, 56px) !important; 
          line-height: 1.08 !important; 
        } 
 
        .cc3-intro { 
          font-size: 17px !important; 
          line-height: 1.75 !important; 
        } 
 
        .cc3-filter { 
          min-height: 42px !important; 
          padding: 0 17px !important; 
          font-size: 14px !important; 
          font-weight: 700 !important; 
        } 
 
        .cc3-count { 
          font-size: 13px !important; 
        } 
 
        .cc3-arrow { 
          width: 42px !important; 
          height: 42px !important; 
          font-size: 20px !important; 
        } 
 
        .cc3-card { 
          grid-template-columns: 150px minmax(0, 1fr) !important; 
        } 
 
        .cc3-media { 
          min-height: 220px !important; 
        } 
 
        .cc3-body { 
          padding: 21px 20px 19px !important; 
        } 
 
        /* Speciality is the main visual title */ 
        .cc3-specialty { 
          order: 0 !important; 
          margin: 0 0 7px !important; 
          padding-bottom: 10px !important; 
          border-bottom: 2px solid #D7B56D !important; 
          color: #0D8182 !important; 
          font-family: "DM Sans", Inter, Arial, sans-serif !important; 
          font-size: 21px !important; 
          font-weight: 800 !important; 
          line-height: 1.25 !important; 
          letter-spacing: -0.01em !important; 
          text-transform: none !important; 
        } 
 
        /* Doctor name is also large and readable */ 
        .cc3-name { 
          order: 1 !important; 
          margin: 0 0 13px !important; 
          color: #173E39 !important; 
          font-family: "DM Sans", Inter, Arial, sans-serif !important; 
          font-size: 18px !important; 
          font-weight: 800 !important; 
          line-height: 1.3 !important; 
          letter-spacing: 0 !important; 
        } 
 
        /* Qualifications: biggest readability improvement */ 
        .cc3-qual { 
          order: 2 !important; 
          margin: 0 0 14px !important; 
          padding: 12px 13px !important; 
          border: 1px solid #DDE9E6 !important; 
          border-left: 4px solid #0D8182 !important; 
          border-radius: 8px !important; 
          background: #F7FBFA !important; 
          color: #334F4A !important; 
          font-family: "DM Sans", Inter, Arial, sans-serif !important; 
          font-size: 15px !important; 
          font-weight: 600 !important; 
          line-height: 1.6 !important; 
          -webkit-line-clamp: 3 !important; 
        } 
 
        .cc3-experience { 
          order: 3 !important; 
          margin: 0 0 16px !important; 
          color: #765A1C !important; 
          font-family: "DM Sans", Inter, Arial, sans-serif !important; 
          font-size: 15px !important; 
          font-weight: 800 !important; 
          line-height: 1.4 !important; 
        } 
 
        .cc3-actions { 
          order: 4 !important; 
          gap: 16px !important; 
        } 
 
        .cc3-book, 
        .cc3-profile { 
          font-size: 14px !important; 
          font-weight: 800 !important; 
          line-height: 1.35 !important; 
          padding-bottom: 2px !important; 
        } 
 
        .cc3-view-all { 
          min-height: 54px !important; 
          padding: 0 28px !important; 
          font-size: 15px !important; 
          font-weight: 800 !important; 
        } 
 
        @media (max-width: 950px) { 
          .cc3-card { 
            grid-template-columns: 138px minmax(0, 1fr) !important; 
          } 
 
          .cc3-media { 
            min-height: 210px !important; 
          } 
 
          .cc3-specialty { 
            font-size: 20px !important; 
          } 
 
          .cc3-name { 
            font-size: 17px !important; 
          } 
 
          .cc3-qual { 
            font-size: 14.5px !important; 
          } 
 
          .cc3-experience { 
            font-size: 14.5px !important; 
          } 
        } 
 
        @media (max-width: 650px) { 
          .cc3-section { 
            padding: 56px 14px !important; 
          } 
 
          .cc3-kicker { 
            font-size: 13px !important; 
          } 
 
          .cc3-title { 
            font-size: 38px !important; 
          } 
 
          .cc3-intro { 
            font-size: 16px !important; 
            line-height: 1.65 !important; 
          } 
 
          .cc3-filter { 
            min-height: 44px !important; 
            padding: 0 16px !important; 
            font-size: 14px !important; 
          } 
 
          .cc3-card { 
            grid-template-columns: 126px minmax(0, 1fr) !important; 
          } 
 
          .cc3-media { 
            min-height: 205px !important; 
          } 
 
          .cc3-body { 
            padding: 18px 16px 16px !important; 
          } 
 
          .cc3-specialty { 
            margin-bottom: 6px !important; 
            padding-bottom: 9px !important; 
            font-size: 19px !important; 
            line-height: 1.24 !important; 
          } 
 
          .cc3-name { 
            margin-bottom: 11px !important; 
            font-size: 17px !important; 
            line-height: 1.28 !important; 
          } 
 
          .cc3-qual { 
            margin-bottom: 13px !important; 
            padding: 10px 11px !important; 
            font-size: 14px !important; 
            line-height: 1.55 !important; 
            -webkit-line-clamp: 4 !important; 
          } 
 
          .cc3-experience { 
            margin-bottom: 14px !important; 
            font-size: 14px !important; 
          } 
 
          .cc3-book, 
          .cc3-profile { 
            font-size: 13.5px !important; 
          } 
 
          .cc3-view-all { 
            min-height: 52px !important; 
            font-size: 14.5px !important; 
          } 
        } 
 
        @media (max-width: 400px) { 
          .cc3-card { 
            grid-template-columns: 112px minmax(0, 1fr) !important; 
          } 
 
          .cc3-specialty { 
            font-size: 18px !important; 
          } 
 
          .cc3-name { 
            font-size: 16px !important; 
          } 
 
          .cc3-qual { 
            font-size: 13.5px !important; 
            line-height: 1.5 !important; 
          } 
 
          .cc3-experience { 
            font-size: 13.5px !important; 
          } 
 
          .cc3-book, 
          .cc3-profile { 
            font-size: 13px !important; 
          } 
        } 
 
 
 
        /* ========================================================= 
           FINAL UNIFORM TYPOGRAPHY SYSTEM 
           One font family everywhere: DM Sans 
           ========================================================= */ 
 
        .cc3-section, 
        .cc3-section *, 
        .cc3-title, 
        .cc3-kicker, 
        .cc3-intro, 
        .cc3-filter, 
        .cc3-count, 
        .cc3-arrow, 
        .cc3-name, 
        .cc3-specialty, 
        .cc3-qual, 
        .cc3-experience, 
        .cc3-book, 
        .cc3-profile, 
        .cc3-view-all { 
          font-family: "DM Sans", Inter, Arial, sans-serif !important; 
        } 
 
        .cc3-title { 
          font-weight: 800 !important; 
          letter-spacing: -0.02em !important; 
        } 
 
        .cc3-kicker, 
        .cc3-filter, 
        .cc3-count, 
        .cc3-book, 
        .cc3-profile, 
        .cc3-view-all { 
          font-weight: 700 !important; 
        } 
 
        .cc3-intro, 
        .cc3-qual { 
          font-weight: 500 !important; 
        } 
 
        .cc3-specialty { 
          font-weight: 800 !important; 
          letter-spacing: -0.01em !important; 
          text-transform: none !important; 
        } 
 
        .cc3-name { 
          font-weight: 800 !important; 
          letter-spacing: 0 !important; 
        } 
 
        .cc3-experience { 
          font-weight: 800 !important; 
          letter-spacing: 0 !important; 
        } 
 
        /* Keep the same visual language on mobile */ 
        @media (max-width: 650px) { 
          .cc3-section, 
          .cc3-section *, 
          .cc3-title, 
          .cc3-kicker, 
          .cc3-intro, 
          .cc3-filter, 
          .cc3-count, 
          .cc3-arrow, 
          .cc3-name, 
          .cc3-specialty, 
          .cc3-qual, 
          .cc3-experience, 
          .cc3-book, 
          .cc3-profile, 
          .cc3-view-all { 
            font-family: "DM Sans", Inter, Arial, sans-serif !important; 
          } 
        } 
 
 
 
        /* ========================================================= 
           NAME + SPECIALITY SAME COLOR 
           ========================================================= */ 
        .cc3-name, 
        .cc3-specialty { 
          color: #0D8182 !important; 
        } 
 
        @media (max-width: 650px) { 
          .cc3-name, 
          .cc3-specialty { 
            color: #0D8182 !important; 
          } 
        } 
 
 
 
        /* ========================================================= 
           STRONGER SPECIALITY + EXPERIENCE EMPHASIS 
           ========================================================= */ 
 
        .cc3-specialty { 
          display: inline-flex !important; 
          width: fit-content !important; 
          max-width: 100% !important; 
          margin: 0 0 10px !important; 
          padding: 8px 12px !important; 
          border: 1px solid rgba(13, 129, 130, 0.22) !important; 
          border-left: 4px solid #0D8182 !important; 
          border-bottom: 1px solid rgba(13, 129, 130, 0.22) !important; 
          border-radius: 8px !important; 
          background: #EEF8F7 !important; 
          color: #0D8182 !important; 
          font-size: 23px !important; 
          font-weight: 800 !important; 
          line-height: 1.22 !important; 
          letter-spacing: -0.01em !important; 
        } 
 
        .cc3-experience { 
          display: inline-flex !important; 
          align-items: center !important; 
          width: fit-content !important; 
          max-width: 100% !important; 
          margin: 0 0 16px !important; 
          padding: 8px 12px !important; 
          border: 1px solid rgba(215, 181, 109, 0.38) !important; 
          border-left: 4px solid #D7B56D !important; 
          border-radius: 8px !important; 
          background: #FBF6EA !important; 
          color: #7A5914 !important; 
          font-size: 17px !important; 
          font-weight: 800 !important; 
          line-height: 1.35 !important; 
        } 
 
        @media (max-width: 950px) { 
          .cc3-specialty { 
            font-size: 21px !important; 
          } 
 
          .cc3-experience { 
            font-size: 16px !important; 
          } 
        } 
 
        @media (max-width: 650px) { 
          .cc3-specialty { 
            width: 100% !important; 
            padding: 8px 10px !important; 
            font-size: 20px !important; 
          } 
 
          .cc3-experience { 
            width: 100% !important; 
            padding: 8px 10px !important; 
            font-size: 15.5px !important; 
          } 
        } 
 
        @media (max-width: 400px) { 
          .cc3-specialty { 
            font-size: 19px !important; 
          } 
 
          .cc3-experience { 
            font-size: 15px !important; 
          } 
        } 
 
 
 
        /* ========================================================= 
           SPECIALITY + EXPERIENCE EMPHASIS — NO BOXES 
           ========================================================= */ 
 
        .cc3-specialty { 
          display: inline-block !important; 
          width: fit-content !important; 
          max-width: 100% !important; 
          margin: 0 0 8px !important; 
          padding: 0 !important; 
          border: none !important; 
          border-radius: 0 !important; 
          background: transparent !important; 
          color: #0D8182 !important; 
          font-size: 23px !important; 
          font-weight: 800 !important; 
          line-height: 1.22 !important; 
          letter-spacing: -0.01em !important; 
        } 
 
        .cc3-experience { 
          display: block !important; 
          width: auto !important; 
          max-width: 100% !important; 
          margin: 0 0 16px !important; 
          padding: 0 !important; 
          border: none !important; 
          border-radius: 0 !important; 
          background: transparent !important; 
          color: #9A721E !important; 
          font-size: 17px !important; 
          font-weight: 800 !important; 
          line-height: 1.4 !important; 
        } 
 
        @media (max-width: 950px) { 
          .cc3-specialty { 
            font-size: 21px !important; 
          } 
 
          .cc3-experience { 
            font-size: 16px !important; 
          } 
        } 
 
        @media (max-width: 650px) { 
          .cc3-specialty { 
            width: auto !important; 
            padding: 0 !important; 
            font-size: 20px !important; 
          } 
 
          .cc3-experience { 
            width: auto !important; 
            padding: 0 !important; 
            font-size: 15.5px !important; 
          } 
        } 
 
        @media (max-width: 400px) { 
          .cc3-specialty { 
            font-size: 19px !important; 
          } 
 
          .cc3-experience { 
            font-size: 15px !important; 
          } 
        } 
 
 
 
        /* ========================================================= 
           FINAL REFERENCE CARD DESIGN 
           Based on the approved Pulmonology card reference 
           ========================================================= */ 
 
        .cc3-grid { 
          grid-template-columns: repeat(2, minmax(0, 1fr)) !important; 
          gap: 22px !important; 
        } 
 
        .cc3-card { 
          display: grid !important; 
          grid-template-columns: 38% 62% !important; 
          min-height: 340px !important; 
          overflow: hidden !important; 
          border: 1px solid rgba(255,255,255,0.62) !important; 
          border-radius: 14px !important; 
          background: #ffffff !important; 
          box-shadow: 0 14px 30px rgba(5, 58, 56, 0.16) !important; 
          transition: transform 180ms ease, box-shadow 180ms ease !important; 
        } 
 
        .cc3-card:hover { 
          transform: translateY(-4px) !important; 
          box-shadow: 0 20px 38px rgba(5, 58, 56, 0.22) !important; 
        } 
 
        .cc3-media { 
          position: relative !important; 
          width: 100% !important; 
          height: 100% !important; 
          min-height: 340px !important; 
          margin: 0 !important; 
          overflow: hidden !important; 
          border: 0 !important; 
          border-radius: 0 !important; 
          background: linear-gradient(180deg, #dcefed 0%, #eef7f6 100%) !important; 
        } 
 
        .cc3-media::after { 
          content: "" !important; 
          position: absolute !important; 
          inset: 0 !important; 
          pointer-events: none !important; 
          background: linear-gradient(90deg, transparent 82%, rgba(13,129,130,.08) 100%) !important; 
        } 
 
        .cc3-photo { 
          width: 100% !important; 
          height: 100% !important; 
          min-height: 340px !important; 
          object-fit: cover !important; 
          object-position: center 18% !important; 
          display: block !important; 
        } 
 
        .cc3-photo-fallback { 
          height: 100% !important; 
          min-height: 340px !important; 
        } 
 
        .cc3-body { 
          display: flex !important; 
          flex-direction: column !important; 
          min-width: 0 !important; 
          padding: 24px 24px 22px !important; 
          background: #ffffff !important; 
        } 
 
        /* Speciality + doctor name: SAME style / SAME color */ 
        .cc3-specialty, 
        .cc3-name { 
          width: auto !important; 
          padding: 0 !important; 
          border: 0 !important; 
          border-radius: 0 !important; 
          background: transparent !important; 
          color: #0D8182 !important; 
          font-family: "DM Sans", Inter, Arial, sans-serif !important; 
          font-weight: 800 !important; 
          letter-spacing: -0.02em !important; 
          text-transform: none !important; 
        } 
 
        .cc3-specialty { 
          display: block !important; 
          order: initial !important; 
          margin: 0 0 7px !important; 
          font-size: 28px !important; 
          line-height: 1.12 !important; 
        } 
 
        .cc3-specialty::after { 
          content: "" !important; 
          display: block !important; 
          width: 96px !important; 
          height: 3px !important; 
          margin-top: 10px !important; 
          border-radius: 999px !important; 
          background: linear-gradient(90deg, #0D8182 0 78%, #D7B56D 78% 100%) !important; 
        } 
 
        .cc3-name { 
          order: initial !important; 
          margin: 8px 0 16px !important; 
          font-size: 20px !important; 
          line-height: 1.25 !important; 
        } 
 
        /* Qualification panel */ 
        .cc3-qual { 
          order: initial !important; 
          display: grid !important; 
          grid-template-columns: 44px minmax(0, 1fr) !important; 
          align-items: center !important; 
          gap: 12px !important; 
          margin: 0 0 15px !important; 
          padding: 13px 14px !important; 
          overflow: visible !important; 
          border: 1px solid #cfe2df !important; 
          border-left: 4px solid #0D8182 !important; 
          border-radius: 9px !important; 
          background: #f5faf9 !important; 
          color: #334c48 !important; 
          font-family: "DM Sans", Inter, Arial, sans-serif !important; 
          -webkit-line-clamp: unset !important; 
        } 
 
        .cc3-qual-icon { 
          display: inline-flex !important; 
          align-items: center !important; 
          justify-content: center !important; 
          width: 42px !important; 
          height: 42px !important; 
          border-radius: 50% !important; 
          background: #0D8182 !important; 
          color: #ffffff !important; 
          flex: 0 0 42px !important; 
        } 
 
        .cc3-qual-icon svg { 
          width: 22px !important; 
          height: 22px !important; 
          stroke-width: 2 !important; 
        } 
 
        .cc3-qual p { 
          margin: 0 !important; 
          color: #334c48 !important; 
          font-size: 14.5px !important; 
          font-weight: 600 !important; 
          line-height: 1.5 !important; 
        } 
 
        /* Experience highlight */ 
        .cc3-experience { 
          order: initial !important; 
          display: flex !important; 
          align-items: center !important; 
          gap: 11px !important; 
          width: 100% !important; 
          margin: 0 0 18px !important; 
          padding: 10px 13px !important; 
          border: 1px solid rgba(215,181,109,.58) !important; 
          border-radius: 9px !important; 
          background: linear-gradient(90deg, #fffaf0 0%, #fbf3df 100%) !important; 
          color: #a87513 !important; 
        } 
 
        .cc3-exp-icon { 
          display: inline-flex !important; 
          align-items: center !important; 
          justify-content: center !important; 
          width: 38px !important; 
          height: 38px !important; 
          flex: 0 0 38px !important; 
          border-radius: 50% !important; 
          background: #D7B56D !important; 
          color: #ffffff !important; 
        } 
 
        .cc3-exp-icon svg { 
          width: 21px !important; 
          height: 21px !important; 
          stroke-width: 2.1 !important; 
        } 
 
        .cc3-experience strong { 
          color: #a87513 !important; 
          font-family: "DM Sans", Inter, Arial, sans-serif !important; 
          font-size: 20px !important; 
          font-weight: 800 !important; 
          line-height: 1.25 !important; 
          letter-spacing: -0.01em !important; 
        } 
 
        /* Buttons */ 
        .cc3-actions { 
          order: initial !important; 
          display: grid !important; 
          grid-template-columns: 1.25fr 1fr !important; 
          gap: 10px !important; 
          margin-top: 0 !important; 
          width: 100% !important; 
        } 
 
        .cc3-actions.single { 
          grid-template-columns: 1fr !important; 
        } 
 
        .cc3-book, 
        .cc3-profile { 
          display: inline-flex !important; 
          align-items: center !important; 
          justify-content: center !important; 
          min-height: 46px !important; 
          padding: 0 14px !important; 
          border-radius: 8px !important; 
          font-family: "DM Sans", Inter, Arial, sans-serif !important; 
          font-size: 14px !important; 
          font-weight: 800 !important; 
          line-height: 1.2 !important; 
          text-decoration: none !important; 
          cursor: pointer !important; 
        } 
 
        .cc3-book { 
          border: 1px solid #0D8182 !important; 
          background: #0D8182 !important; 
          color: #ffffff !important; 
        } 
 
        .cc3-book:hover { 
          background: #0a7071 !important; 
          color: #ffffff !important; 
        } 
 
        .cc3-profile { 
          border: 1px solid #0D8182 !important; 
          background: #ffffff !important; 
          color: #0D8182 !important; 
        } 
 
        .cc3-profile:hover { 
          background: #eef8f7 !important; 
          color: #0a7071 !important; 
        } 
 
        @media (max-width: 1199px) { 
          .cc3-grid { 
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important; 
          } 
 
          .cc3-card { 
            grid-template-columns: 36% 64% !important; 
          } 
 
          .cc3-specialty { 
            font-size: 25px !important; 
          } 
 
          .cc3-name { 
            font-size: 18px !important; 
          } 
 
          .cc3-qual p { 
            font-size: 13.5px !important; 
          } 
 
          .cc3-experience strong { 
            font-size: 18px !important; 
          } 
        } 
 
        @media (max-width: 950px) { 
          .cc3-grid { 
            grid-template-columns: 1fr !important; 
          } 
 
          .cc3-card { 
            grid-template-columns: 34% 66% !important; 
          } 
 
          .cc3-specialty { 
            font-size: 27px !important; 
          } 
 
          .cc3-name { 
            font-size: 20px !important; 
          } 
 
          .cc3-qual p { 
            font-size: 14.5px !important; 
          } 
 
          .cc3-experience strong { 
            font-size: 20px !important; 
          } 
        } 
 
        @media (max-width: 650px) { 
          .cc3-card { 
            grid-template-columns: 36% 64% !important; 
            min-height: 305px !important; 
            border-radius: 12px !important; 
          } 
 
          .cc3-media, 
          .cc3-photo, 
          .cc3-photo-fallback { 
            min-height: 305px !important; 
          } 
 
          .cc3-body { 
            padding: 17px 14px 15px !important; 
          } 
 
          .cc3-specialty { 
            font-size: 22px !important; 
            line-height: 1.15 !important; 
          } 
 
          .cc3-specialty::after { 
            width: 76px !important; 
            height: 2px !important; 
            margin-top: 7px !important; 
          } 
 
          .cc3-name { 
            margin: 6px 0 11px !important; 
            font-size: 16px !important; 
            line-height: 1.25 !important; 
          } 
 
          .cc3-qual { 
            grid-template-columns: 34px minmax(0, 1fr) !important; 
            gap: 8px !important; 
            padding: 9px 9px !important; 
            margin-bottom: 10px !important; 
            border-left-width: 3px !important; 
          } 
 
          .cc3-qual-icon { 
            width: 32px !important; 
            height: 32px !important; 
            flex-basis: 32px !important; 
          } 
 
          .cc3-qual-icon svg { 
            width: 17px !important; 
            height: 17px !important; 
          } 
 
          .cc3-qual p { 
            font-size: 12.5px !important; 
            line-height: 1.42 !important; 
          } 
 
          .cc3-experience { 
            gap: 8px !important; 
            padding: 8px 9px !important; 
            margin-bottom: 11px !important; 
          } 
 
          .cc3-exp-icon { 
            width: 31px !important; 
            height: 31px !important; 
            flex-basis: 31px !important; 
          } 
 
          .cc3-exp-icon svg { 
            width: 17px !important; 
            height: 17px !important; 
          } 
 
          .cc3-experience strong { 
            font-size: 16px !important; 
          } 
 
          .cc3-actions { 
            grid-template-columns: 1fr 1fr !important; 
            gap: 7px !important; 
          } 
 
          .cc3-book, 
          .cc3-profile { 
            min-height: 41px !important; 
            padding: 0 7px !important; 
            font-size: 12px !important; 
          } 
        } 
 
        @media (max-width: 430px) { 
          .cc3-card { 
            grid-template-columns: 34% 66% !important; 
          } 
 
          .cc3-specialty { 
            font-size: 20px !important; 
          } 
 
          .cc3-name { 
            font-size: 15px !important; 
          } 
 
          .cc3-qual p { 
            font-size: 12px !important; 
          } 
 
          .cc3-experience strong { 
            font-size: 15px !important; 
          } 
 
          .cc3-book, 
          .cc3-profile { 
            font-size: 11.5px !important; 
          } 
        } 
 
 
 
        /* ========================================================= 
           VERTICAL CARD LAYOUT 
           Image on top, information below 
           ========================================================= */ 
 
        .cc3-grid { 
          grid-template-columns: repeat(4, minmax(0, 1fr)) !important; 
          gap: 22px !important; 
        } 
 
        .cc3-card { 
          display: flex !important; 
          flex-direction: column !important; 
          min-height: 0 !important; 
          overflow: hidden !important; 
          border-radius: 14px !important; 
          background: #ffffff !important; 
        } 
 
        .cc3-media { 
          width: 100% !important; 
          height: 240px !important; 
          min-height: 240px !important; 
          margin: 0 !important; 
          border-radius: 0 !important; 
          overflow: hidden !important; 
          background: linear-gradient(180deg, #dcefed 0%, #eef7f6 100%) !important; 
        } 
 
        .cc3-photo { 
          width: 100% !important; 
          height: 100% !important; 
          min-height: 240px !important; 
          object-fit: cover !important; 
          object-position: center 18% !important; 
          display: block !important; 
        } 
 
        .cc3-photo-fallback { 
          width: 100% !important; 
          height: 240px !important; 
          min-height: 240px !important; 
        } 
 
        .cc3-body { 
          display: flex !important; 
          flex-direction: column !important; 
          flex: 1 !important; 
          padding: 20px 18px 18px !important; 
          background: #ffffff !important; 
        } 
 
        .cc3-specialty { 
          margin: 0 0 7px !important; 
          font-size: 25px !important; 
          line-height: 1.15 !important; 
        } 
 
        .cc3-specialty::after { 
          width: 82px !important; 
          height: 3px !important; 
          margin-top: 8px !important; 
        } 
 
        .cc3-name { 
          margin: 7px 0 14px !important; 
          font-size: 19px !important; 
          line-height: 1.28 !important; 
        } 
 
        .cc3-qual { 
          grid-template-columns: 40px minmax(0, 1fr) !important; 
          gap: 10px !important; 
          margin-bottom: 14px !important; 
          padding: 12px 12px !important; 
        } 
 
        .cc3-qual-icon { 
          width: 38px !important; 
          height: 38px !important; 
          flex-basis: 38px !important; 
        } 
 
        .cc3-qual-icon svg { 
          width: 20px !important; 
          height: 20px !important; 
        } 
 
        .cc3-qual p { 
          font-size: 14px !important; 
          line-height: 1.5 !important; 
        } 
 
        .cc3-experience { 
          margin-bottom: 17px !important; 
          padding: 9px 11px !important; 
        } 
 
        .cc3-exp-icon { 
          width: 35px !important; 
          height: 35px !important; 
          flex-basis: 35px !important; 
        } 
 
        .cc3-experience strong { 
          font-size: 18px !important; 
        } 
 
        .cc3-actions { 
          margin-top: 0 !important; 
          grid-template-columns: 1fr 1fr !important; 
          gap: 9px !important; 
        } 
 
        .cc3-book, 
        .cc3-profile { 
          min-height: 44px !important; 
          padding: 0 10px !important; 
          font-size: 13px !important; 
        } 
 
        @media (min-width: 951px) and (max-width: 1199px) { 
          .cc3-grid { 
            grid-template-columns: repeat(3, minmax(0, 1fr)) !important; 
          } 
        } 
 
        @media (min-width: 651px) and (max-width: 950px) { 
          .cc3-grid { 
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important; 
          } 
 
          .cc3-media, 
          .cc3-photo, 
          .cc3-photo-fallback { 
            height: 250px !important; 
            min-height: 250px !important; 
          } 
        } 
 
        @media (max-width: 650px) { 
          .cc3-grid { 
            grid-template-columns: 1fr !important; 
            gap: 16px !important; 
          } 
 
          .cc3-card { 
            display: flex !important; 
            flex-direction: column !important; 
            border-radius: 13px !important; 
          } 
 
          .cc3-media, 
          .cc3-photo, 
          .cc3-photo-fallback { 
            width: 100% !important; 
            height: 300px !important; 
            min-height: 300px !important; 
          } 
 
          .cc3-body { 
            padding: 18px 16px 16px !important; 
          } 
 
          .cc3-specialty { 
            font-size: 24px !important; 
          } 
 
          .cc3-name { 
            font-size: 18px !important; 
          } 
 
          .cc3-qual { 
            grid-template-columns: 36px minmax(0, 1fr) !important; 
            padding: 11px !important; 
          } 
 
          .cc3-qual-icon { 
            width: 34px !important; 
            height: 34px !important; 
            flex-basis: 34px !important; 
          } 
 
          .cc3-qual p { 
            font-size: 13.5px !important; 
          } 
 
          .cc3-experience strong { 
            font-size: 17px !important; 
          } 
 
          .cc3-book, 
          .cc3-profile { 
            min-height: 45px !important; 
            font-size: 13px !important; 
          } 
        } 
 
        @media (max-width: 380px) { 
          .cc3-media, 
          .cc3-photo, 
          .cc3-photo-fallback { 
            height: 270px !important; 
            min-height: 270px !important; 
          } 
 
          .cc3-specialty { 
            font-size: 22px !important; 
          } 
 
          .cc3-name { 
            font-size: 17px !important; 
          } 
 
          .cc3-qual p { 
            font-size: 13px !important; 
          } 
 
          .cc3-experience strong { 
            font-size: 16px !important; 
          } 
 
          .cc3-book, 
          .cc3-profile { 
            font-size: 12.5px !important; 
          } 
        } 
 
 
 
        /* ========================================================= 
           FINAL EXACT STYLE OVERRIDE 
           Match the supplied reference style as closely as possible 
           ========================================================= */ 
 
        .cc3-grid { 
          grid-template-columns: repeat(2, minmax(0, 1fr)) !important; 
          gap: 24px !important; 
        } 
 
        .cc3-card { 
          display: grid !important; 
          grid-template-columns: minmax(240px, 34%) minmax(0, 1fr) !important; 
          align-items: start !important; 
          min-height: 370px !important; 
          overflow: hidden !important; 
          border: 4px solid rgba(255,255,255,0.85) !important; 
          border-radius: 18px !important; 
          background: #ffffff !important; 
          box-shadow: 0 18px 40px rgba(3, 46, 45, 0.16) !important; 
        } 
 
        .cc3-card:hover { 
          transform: translateY(-4px) !important; 
          box-shadow: 0 24px 48px rgba(3, 46, 45, 0.22) !important; 
        } 
 
        .cc3-media { 
          position: relative !important; 
          width: 100% !important; 
          height: 100% !important; 
          min-height: 370px !important; 
          margin: 0 !important; 
          overflow: hidden !important; 
          border: 0 !important; 
          border-radius: 0 !important; 
          background: 
            linear-gradient(180deg, #cfe8e6 0%, #f3f8f7 100%) !important; 
        } 
 
        .cc3-media::before { 
          content: "" !important; 
          position: absolute !important; 
          inset: 0 !important; 
          background: 
            linear-gradient(90deg, rgba(13,129,130,0.06), rgba(13,129,130,0) 24%) !important; 
          pointer-events: none !important; 
        } 
 
        .cc3-photo, 
        .cc3-photo-fallback { 
          width: 100% !important; 
          height: 100% !important; 
          min-height: 370px !important; 
          display: block !important; 
        } 
 
        .cc3-photo { 
          object-fit: cover !important; 
          object-position: center 18% !important; 
        } 
 
        .cc3-body { 
          display: flex !important; 
          flex-direction: column !important; 
          min-width: 0 !important; 
          padding: 26px 26px 22px !important; 
          background: #ffffff !important; 
        } 
 
        /* Headings */ 
        .cc3-specialty, 
        .cc3-name { 
          display: block !important; 
          width: auto !important; 
          padding: 0 !important; 
          border: 0 !important; 
          border-radius: 0 !important; 
          background: transparent !important; 
          color: #0D8182 !important; 
          font-family: "DM Sans", Inter, Arial, sans-serif !important; 
          font-weight: 800 !important; 
          letter-spacing: -0.025em !important; 
          text-transform: none !important; 
        } 
 
        .cc3-specialty { 
          margin: 0 0 8px !important; 
          font-size: 44px !important; 
          line-height: 0.98 !important; 
        } 
 
        .cc3-specialty::after { 
          content: "" !important; 
          display: block !important; 
          width: 108px !important; 
          height: 4px !important; 
          margin-top: 14px !important; 
          border-radius: 999px !important; 
          background: 
            linear-gradient(90deg, #0D8182 0 80%, #D7B56D 80% 100%) !important; 
        } 
 
        .cc3-name { 
          margin: 10px 0 18px !important; 
          font-size: 26px !important; 
          line-height: 1.12 !important; 
        } 
 
        /* Qualification panel */ 
        .cc3-qual { 
          display: grid !important; 
          grid-template-columns: 82px minmax(0, 1fr) !important; 
          align-items: center !important; 
          gap: 18px !important; 
          margin: 0 0 18px !important; 
          padding: 18px 18px !important; 
          overflow: visible !important; 
          border: 1.5px solid #c7dedb !important; 
          border-radius: 14px !important; 
          background: #f5faf9 !important; 
          -webkit-line-clamp: unset !important; 
        } 
 
        .cc3-qual::before { 
          content: "" !important; 
          position: absolute !important; 
          display: none !important; 
        } 
 
        .cc3-qual-icon { 
          display: inline-flex !important; 
          align-items: center !important; 
          justify-content: center !important; 
          width: 72px !important; 
          height: 72px !important; 
          border: 2px solid #0D8182 !important; 
          border-radius: 50% !important; 
          background: transparent !important; 
          color: #0D8182 !important; 
          flex: 0 0 72px !important; 
        } 
 
        .cc3-qual-icon svg { 
          width: 38px !important; 
          height: 38px !important; 
          stroke-width: 1.8 !important; 
        } 
 
        .cc3-qual p { 
          margin: 0 !important; 
          padding-left: 18px !important; 
          border-left: 1px solid rgba(13,129,130,0.26) !important; 
          color: #2c3a3a !important; 
          font-family: "DM Sans", Inter, Arial, sans-serif !important; 
          font-size: 20px !important; 
          font-weight: 500 !important; 
          line-height: 1.45 !important; 
          display: block !important; 
          overflow: visible !important; 
          -webkit-line-clamp: unset !important; 
        } 
 
        /* Experience band */ 
        .cc3-experience { 
          display: flex !important; 
          align-items: center !important; 
          gap: 18px !important; 
          width: 100% !important; 
          margin: 0 0 22px !important; 
          padding: 18px 18px !important; 
          border: 0 !important; 
          border-radius: 14px !important; 
          background: linear-gradient(90deg, #056f72 0%, #0D8182 100%) !important; 
          color: #f3c561 !important; 
        } 
 
        .cc3-exp-icon { 
          display: inline-flex !important; 
          align-items: center !important; 
          justify-content: center !important; 
          width: 72px !important; 
          height: 72px !important; 
          flex: 0 0 72px !important; 
          border: 2px solid #d7b56d !important; 
          border-radius: 50% !important; 
          background: transparent !important; 
          color: #d7b56d !important; 
        } 
 
        .cc3-exp-icon svg { 
          width: 34px !important; 
          height: 34px !important; 
          stroke-width: 1.9 !important; 
        } 
 
        .cc3-experience strong { 
          display: block !important; 
          color: #f3c561 !important; 
          font-family: "DM Sans", Inter, Arial, sans-serif !important; 
          font-size: 28px !important; 
          font-weight: 800 !important; 
          line-height: 1.15 !important; 
          letter-spacing: -0.02em !important; 
        } 
 
        /* Divider + actions */ 
        .cc3-actions-wrap { 
          margin-top: 0 !important; 
        } 
 
        .cc3-action-divider { 
          display: grid !important; 
          grid-template-columns: 1fr auto 1fr !important; 
          align-items: center !important; 
          gap: 18px !important; 
          margin: 2px 0 16px !important; 
        } 
 
        .cc3-action-line { 
          display: block !important; 
          height: 2px !important; 
          background: #d7b56d !important; 
          opacity: 0.9 !important; 
          border-radius: 999px !important; 
        } 
 
        .cc3-action-heart { 
          width: 34px !important; 
          height: 34px !important; 
          color: #b98417 !important; 
          stroke-width: 1.8 !important; 
          flex: 0 0 34px !important; 
        } 
 
        .cc3-actions { 
          display: grid !important; 
          grid-template-columns: 1fr 1fr !important; 
          gap: 14px !important; 
          margin-top: 0 !important; 
          align-items: start !important; 
          width: 100% !important; 
        } 
 
        .cc3-actions.single { 
          grid-template-columns: 1fr !important; 
        } 
 
        .cc3-book, 
        .cc3-profile { 
          display: inline-flex !important; 
          align-items: center !important; 
          justify-content: center !important; 
          gap: 12px !important; 
          min-height: 52px !important; 
          padding: 0 14px !important; 
          border: 0 !important; 
          border-radius: 0 !important; 
          background: transparent !important; 
          color: #0D8182 !important; 
          font-family: "DM Sans", Inter, Arial, sans-serif !important; 
          font-size: 20px !important; 
          font-weight: 700 !important; 
          line-height: 1.2 !important; 
          text-decoration: underline !important; 
          text-decoration-thickness: 2px !important; 
          text-underline-offset: 8px !important; 
          box-shadow: none !important; 
        } 
 
        .cc3-profile { 
          color: #b98417 !important; 
        } 
 
        .cc3-book:hover { 
          color: #086d6e !important; 
          background: transparent !important; 
        } 
 
        .cc3-profile:hover { 
          color: #8f6913 !important; 
          background: transparent !important; 
        } 
 
        .cc3-btn-icon { 
          width: 22px !important; 
          height: 22px !important; 
          flex: 0 0 22px !important; 
          stroke-width: 2.1 !important; 
        } 
 
        /* Layout per viewport */ 
        @media (min-width: 1200px) { 
          .cc3-grid { 
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important; 
          } 
        } 
 
        @media (min-width: 951px) and (max-width: 1199px) { 
          .cc3-grid { 
            grid-template-columns: 1fr !important; 
          } 
 
          .cc3-specialty { 
            font-size: 40px !important; 
          } 
 
          .cc3-name { 
            font-size: 24px !important; 
          } 
        } 
 
        @media (min-width: 651px) and (max-width: 950px) { 
          .cc3-grid { 
            grid-template-columns: 1fr !important; 
          } 
 
          .cc3-card { 
            grid-template-columns: minmax(220px, 34%) minmax(0, 1fr) !important; 
          } 
 
          .cc3-specialty { 
            font-size: 36px !important; 
          } 
 
          .cc3-name { 
            font-size: 23px !important; 
          } 
 
          .cc3-qual p { 
            font-size: 18px !important; 
          } 
 
          .cc3-experience strong { 
            font-size: 24px !important; 
          } 
 
          .cc3-book, 
          .cc3-profile { 
            font-size: 18px !important; 
          } 
        } 
 
        @media (max-width: 650px) { 
          .cc3-grid { 
            grid-template-columns: 1fr !important; 
            gap: 16px !important; 
          } 
 
          .cc3-card { 
            display: flex !important; 
            flex-direction: column !important; 
            min-height: 0 !important; 
            border-width: 3px !important; 
            border-radius: 16px !important; 
          } 
 
          .cc3-media, 
          .cc3-photo, 
          .cc3-photo-fallback { 
            width: 100% !important; 
            height: 300px !important; 
            min-height: 300px !important; 
          } 
 
          .cc3-body { 
            padding: 18px 16px 18px !important; 
          } 
 
          .cc3-specialty { 
            font-size: 32px !important; 
            line-height: 1.02 !important; 
          } 
 
          .cc3-specialty::after { 
            width: 88px !important; 
            height: 3px !important; 
            margin-top: 10px !important; 
          } 
 
          .cc3-name { 
            margin: 9px 0 15px !important; 
            font-size: 22px !important; 
            line-height: 1.15 !important; 
          } 
 
          .cc3-qual { 
            grid-template-columns: 58px minmax(0, 1fr) !important; 
            gap: 12px !important; 
            padding: 14px 12px !important; 
            margin-bottom: 14px !important; 
            border-radius: 12px !important; 
          } 
 
          .cc3-qual-icon { 
            width: 54px !important; 
            height: 54px !important; 
            flex-basis: 54px !important; 
          } 
 
          .cc3-qual-icon svg { 
            width: 28px !important; 
            height: 28px !important; 
          } 
 
          .cc3-qual p { 
            padding-left: 12px !important; 
            font-size: 15.5px !important; 
            line-height: 1.42 !important; 
          } 
 
          .cc3-experience { 
            gap: 12px !important; 
            margin-bottom: 16px !important; 
            padding: 14px 12px !important; 
            border-radius: 12px !important; 
          } 
 
          .cc3-exp-icon { 
            width: 54px !important; 
            height: 54px !important; 
            flex-basis: 54px !important; 
          } 
 
          .cc3-exp-icon svg { 
            width: 24px !important; 
            height: 24px !important; 
          } 
 
          .cc3-experience strong { 
            font-size: 21px !important; 
            line-height: 1.14 !important; 
          } 
 
          .cc3-action-divider { 
            gap: 12px !important; 
            margin-bottom: 12px !important; 
          } 
 
          .cc3-action-heart { 
            width: 28px !important; 
            height: 28px !important; 
            flex-basis: 28px !important; 
          } 
 
          .cc3-actions { 
            grid-template-columns: 1fr 1fr !important; 
            gap: 8px !important; 
          } 
 
          .cc3-book, 
          .cc3-profile { 
            min-height: 44px !important; 
            gap: 8px !important; 
            padding: 0 4px !important; 
            font-size: 14px !important; 
            text-underline-offset: 6px !important; 
          } 
 
          .cc3-btn-icon { 
            width: 18px !important; 
            height: 18px !important; 
            flex-basis: 18px !important; 
          } 
        } 
 
        @media (max-width: 390px) { 
          .cc3-specialty { 
            font-size: 28px !important; 
          } 
 
          .cc3-name { 
            font-size: 19px !important; 
          } 
 
          .cc3-qual p { 
            font-size: 14px !important; 
          } 
 
          .cc3-experience strong { 
            font-size: 19px !important; 
          } 
 
          .cc3-actions { 
            grid-template-columns: 1fr !important; 
          } 
 
          .cc3-book, 
          .cc3-profile { 
            justify-content: flex-start !important; 
            font-size: 14px !important; 
          } 
        } 
 
 
 
        /* ========================================================= 
           PROFESSIONAL CTA AREA — FINAL OVERRIDE 
           Clean buttons, no underline/divider decoration 
           ========================================================= */ 
 
        .cc3-actions { 
          display: grid !important; 
          grid-template-columns: 1.15fr 0.85fr !important; 
          align-items: start !important; 
          gap: 12px !important; 
          width: 100% !important; 
          margin-top: 0 !important; 
          padding-top: 4px !important; 
        } 
 
        .cc3-actions.single { 
          grid-template-columns: 1fr !important; 
        } 
 
        .cc3-book, 
        .cc3-profile { 
          appearance: none !important; 
          -webkit-appearance: none !important; 
          display: inline-flex !important; 
          align-items: center !important; 
          justify-content: center !important; 
          gap: 9px !important; 
          width: 100% !important; 
          min-width: 0 !important; 
          min-height: 52px !important; 
          margin: 0 !important; 
          padding: 0 14px !important; 
          border-radius: 10px !important; 
          font-family: "DM Sans", Inter, Arial, sans-serif !important; 
          font-size: 14px !important; 
          font-weight: 800 !important; 
          line-height: 1.15 !important; 
          letter-spacing: 0 !important; 
          text-align: center !important; 
          text-decoration: none !important; 
          white-space: nowrap !important; 
          cursor: pointer !important; 
          box-shadow: none !important; 
          transition: 
            transform 160ms ease, 
            background 160ms ease, 
            border-color 160ms ease, 
            color 160ms ease, 
            box-shadow 160ms ease !important; 
        } 
 
        .cc3-book { 
          border: 1.5px solid #0D8182 !important; 
          background: #0D8182 !important; 
          color: #ffffff !important; 
          box-shadow: 0 7px 16px rgba(13,129,130,0.16) !important; 
        } 
 
        .cc3-book:hover { 
          transform: translateY(-1px) !important; 
          border-color: #086d6e !important; 
          background: #086d6e !important; 
          color: #ffffff !important; 
          box-shadow: 0 9px 20px rgba(13,129,130,0.22) !important; 
        } 
 
        .cc3-profile { 
          border: 1.5px solid #D7B56D !important; 
          background: #fffdf8 !important; 
          color: #936c16 !important; 
        } 
 
        .cc3-profile:hover { 
          transform: translateY(-1px) !important; 
          border-color: #c59839 !important; 
          background: #fbf4e4 !important; 
          color: #765511 !important; 
        } 
 
        .cc3-book:focus-visible, 
        .cc3-profile:focus-visible { 
          outline: 3px solid rgba(255,255,255,0.92) !important; 
          outline-offset: 3px !important; 
        } 
 
        .cc3-btn-icon { 
          width: 19px !important; 
          height: 19px !important; 
          min-width: 19px !important; 
          flex: 0 0 19px !important; 
          stroke-width: 2 !important; 
        } 
 
        .cc3-book span, 
        .cc3-profile span { 
          display: block !important; 
          min-width: 0 !important; 
          overflow: hidden !important; 
          text-overflow: ellipsis !important; 
        } 
 
        /* Remove any old decorative CTA divider rules if they remain */ 
        .cc3-actions-wrap, 
        .cc3-action-divider { 
          margin-top: 0 !important; 
        } 
 
        .cc3-action-divider, 
        .cc3-action-line, 
        .cc3-action-heart { 
          display: none !important; 
        } 
 
        @media (max-width: 950px) { 
          .cc3-actions { 
            grid-template-columns: 1.1fr 0.9fr !important; 
            gap: 10px !important; 
          } 
 
          .cc3-book, 
          .cc3-profile { 
            min-height: 50px !important; 
            padding: 0 12px !important; 
            font-size: 13.5px !important; 
          } 
        } 
 
        @media (max-width: 650px) { 
          .cc3-actions { 
            grid-template-columns: 1fr 1fr !important; 
            gap: 10px !important; 
            padding-top: 2px !important; 
          } 
 
          .cc3-book, 
          .cc3-profile { 
            min-height: 48px !important; 
            padding: 0 9px !important; 
            border-radius: 9px !important; 
            font-size: 13px !important; 
            white-space: normal !important; 
          } 
 
          .cc3-btn-icon { 
            width: 18px !important; 
            height: 18px !important; 
            min-width: 18px !important; 
            flex-basis: 18px !important; 
          } 
 
          .cc3-book span, 
          .cc3-profile span { 
            overflow: visible !important; 
            text-overflow: clip !important; 
            line-height: 1.15 !important; 
          } 
        } 
 
        @media (max-width: 390px) { 
          .cc3-actions { 
            grid-template-columns: 1fr !important; 
            gap: 8px !important; 
          } 
 
          .cc3-book, 
          .cc3-profile { 
            justify-content: center !important; 
            min-height: 46px !important; 
            font-size: 13px !important; 
            white-space: nowrap !important; 
          } 
        } 
 
 
 
        /* ========================================================= 
           FINAL CIRCULAR PROFILE CARD DESIGN 
           Teal header + overlapping round portrait + centered details 
           ========================================================= */ 
 
        .cc3-grid { 
          display: grid !important; 
          grid-template-columns: repeat(3, minmax(0, 1fr)) !important; 
          gap: 24px !important; 
          align-items: start !important; 
        } 
 
        .cc3-card { 
          position: relative !important; 
          display: flex !important; 
          flex-direction: column !important; 
          min-width: 0 !important; 
          min-height: 600px !important; 
          overflow: hidden !important; 
          border: 1px solid rgba(13,129,130,0.13) !important; 
          border-radius: 22px !important; 
          background: #ffffff !important; 
          box-shadow: 0 12px 30px rgba(5,55,54,0.13) !important; 
          transition: 
            transform 180ms ease, 
            box-shadow 180ms ease, 
            border-color 180ms ease !important; 
        } 
 
        .cc3-card:hover { 
          transform: translateY(-5px) !important; 
          border-color: rgba(215,181,109,0.58) !important; 
          box-shadow: 0 20px 42px rgba(5,55,54,0.19) !important; 
        } 
 
        /* Teal top panel */ 
        .cc3-media { 
          position: relative !important; 
          width: 100% !important; 
          height: 175px !important; 
          min-height: 175px !important; 
          margin: 0 !important; 
          overflow: visible !important; 
          border: 0 !important; 
          border-radius: 0 !important; 
          background: 
            radial-gradient(circle at 88% 25%, rgba(255,255,255,0.08) 0 4px, transparent 5px) 0 0/24px 24px, 
            linear-gradient(145deg, #0D8182 0%, #086d6e 100%) !important; 
        } 
 
        /* Curved lower edge */ 
        .cc3-media::after { 
          content: "" !important; 
          position: absolute !important; 
          left: -8% !important; 
          right: -8% !important; 
          bottom: -34px !important; 
          height: 74px !important; 
          border-radius: 0 0 50% 50% / 0 0 100% 100% !important; 
          background: #ffffff !important; 
          border-top: 4px solid #D7B56D !important; 
          pointer-events: none !important; 
          z-index: 1 !important; 
        } 
 
        /* Circular doctor portrait */ 
        .cc3-photo, 
        .cc3-photo-fallback { 
          position: absolute !important; 
          left: 50% !important; 
          bottom: -72px !important; 
          z-index: 3 !important; 
          width: 154px !important; 
          height: 154px !important; 
          min-height: 154px !important; 
          transform: translateX(-50%) !important; 
          border: 5px solid #ffffff !important; 
          outline: 3px solid #D7B56D !important; 
          border-radius: 50% !important; 
          background: #eef7f6 !important; 
          box-shadow: 0 10px 24px rgba(6,72,70,0.2) !important; 
        } 
 
        .cc3-photo { 
          object-fit: cover !important; 
          object-position: center 18% !important; 
        } 
 
        .cc3-photo-fallback { 
          display: flex !important; 
          align-items: center !important; 
          justify-content: center !important; 
        } 
 
        .cc3-photo-fallback span { 
          width: 100% !important; 
          height: 100% !important; 
          display: flex !important; 
          align-items: center !important; 
          justify-content: center !important; 
          border-radius: 50% !important; 
          background: #0D8182 !important; 
          color: #ffffff !important; 
          font-size: 30px !important; 
          font-weight: 800 !important; 
        } 
 
        .cc3-body { 
          position: relative !important; 
          z-index: 2 !important; 
          display: flex !important; 
          flex: 1 !important; 
          flex-direction: column !important; 
          align-items: center !important; 
          min-width: 0 !important; 
          padding: 92px 20px 20px !important; 
          border-radius: 0 !important; 
          background: #ffffff !important; 
          text-align: center !important; 
        } 
 
        /* Speciality */ 
        .cc3-specialty { 
          display: block !important; 
          width: auto !important; 
          max-width: 100% !important; 
          margin: 0 0 7px !important; 
          padding: 0 !important; 
          border: 0 !important; 
          border-radius: 0 !important; 
          background: transparent !important; 
          color: #0D8182 !important; 
          font-family: "DM Sans", Inter, Arial, sans-serif !important; 
          font-size: 26px !important; 
          font-weight: 800 !important; 
          line-height: 1.12 !important; 
          letter-spacing: -0.025em !important; 
          text-transform: none !important; 
          text-align: center !important; 
        } 
 
        .cc3-specialty::after { 
          content: "" !important; 
          display: block !important; 
          width: 72px !important; 
          height: 3px !important; 
          margin: 9px auto 0 !important; 
          border-radius: 999px !important; 
          background: linear-gradient( 
            90deg, 
            #0D8182 0 76%, 
            #D7B56D 76% 100% 
          ) !important; 
        } 
 
        /* Doctor name */ 
        .cc3-name { 
          display: block !important; 
          width: 100% !important; 
          margin: 6px 0 16px !important; 
          padding: 0 !important; 
          border: 0 !important; 
          background: transparent !important; 
          color: #1e3532 !important; 
          font-family: "DM Sans", Inter, Arial, sans-serif !important; 
          font-size: 18px !important; 
          font-weight: 800 !important; 
          line-height: 1.3 !important; 
          letter-spacing: -0.01em !important; 
          text-align: center !important; 
        } 
 
        /* Qualification panel */ 
        .cc3-qual { 
          display: grid !important; 
          grid-template-columns: 48px minmax(0, 1fr) !important; 
          align-items: center !important; 
          gap: 12px !important; 
          width: 100% !important; 
          min-height: 96px !important; 
          margin: 0 0 14px !important; 
          padding: 13px 14px !important; 
          overflow: visible !important; 
          border: 1.5px solid #bedbd7 !important; 
          border-radius: 13px !important; 
          background: #f8fbfb !important; 
          color: #354b47 !important; 
          text-align: left !important; 
          -webkit-line-clamp: unset !important; 
        } 
 
        .cc3-qual-icon { 
          display: inline-flex !important; 
          align-items: center !important; 
          justify-content: center !important; 
          width: 46px !important; 
          height: 46px !important; 
          flex: 0 0 46px !important; 
          border-radius: 50% !important; 
          background: #0D8182 !important; 
          color: #ffffff !important; 
        } 
 
        .cc3-qual-icon svg { 
          width: 23px !important; 
          height: 23px !important; 
          stroke-width: 2 !important; 
        } 
 
        .cc3-qual p { 
          display: block !important; 
          margin: 0 !important; 
          padding: 0 !important; 
          border: 0 !important; 
          color: #354b47 !important; 
          font-family: "DM Sans", Inter, Arial, sans-serif !important; 
          font-size: 14px !important; 
          font-weight: 600 !important; 
          line-height: 1.5 !important; 
          overflow: visible !important; 
          -webkit-line-clamp: unset !important; 
        } 
 
        /* Experience */ 
        .cc3-experience { 
          display: inline-flex !important; 
          align-items: center !important; 
          justify-content: center !important; 
          gap: 10px !important; 
          width: auto !important; 
          max-width: 100% !important; 
          margin: 0 auto 18px !important; 
          padding: 9px 14px !important; 
          border: 1px solid rgba(215,181,109,0.35) !important; 
          border-radius: 999px !important; 
          background: linear-gradient(90deg, #fffaf0, #fbf1dd) !important; 
          color: #a97510 !important; 
        } 
 
        .cc3-exp-icon { 
          display: inline-flex !important; 
          align-items: center !important; 
          justify-content: center !important; 
          width: 34px !important; 
          height: 34px !important; 
          flex: 0 0 34px !important; 
          border: 1.5px solid #D7B56D !important; 
          border-radius: 50% !important; 
          background: #ffffff !important; 
          color: #b98516 !important; 
        } 
 
        .cc3-exp-icon svg { 
          width: 18px !important; 
          height: 18px !important; 
          stroke-width: 2 !important; 
        } 
 
        .cc3-experience strong { 
          color: #a97510 !important; 
          font-family: "DM Sans", Inter, Arial, sans-serif !important; 
          font-size: 17px !important; 
          font-weight: 800 !important; 
          line-height: 1.2 !important; 
          letter-spacing: -0.01em !important; 
          white-space: nowrap !important; 
        } 
 
        /* CTA area */ 
        .cc3-actions-wrap { 
          width: 100% !important; 
          margin-top: 0 !important; 
        } 
 
        .cc3-actions { 
          display: grid !important; 
          grid-template-columns: 1fr 1fr !important; 
          gap: 10px !important; 
          width: 100% !important; 
          margin-top: 0 !important; 
        } 
 
        .cc3-actions.single { 
          grid-template-columns: 1fr !important; 
        } 
 
        .cc3-book, 
        .cc3-profile { 
          appearance: none !important; 
          -webkit-appearance: none !important; 
          display: inline-flex !important; 
          align-items: center !important; 
          justify-content: center !important; 
          gap: 8px !important; 
          width: 100% !important; 
          min-height: 46px !important; 
          margin: 0 !important; 
          padding: 0 10px !important; 
          border-radius: 8px !important; 
          font-family: "DM Sans", Inter, Arial, sans-serif !important; 
          font-size: 12.5px !important; 
          font-weight: 800 !important; 
          line-height: 1.15 !important; 
          text-decoration: none !important; 
          white-space: nowrap !important; 
          cursor: pointer !important; 
          transition: 
            transform 160ms ease, 
            background 160ms ease, 
            color 160ms ease, 
            border-color 160ms ease !important; 
        } 
 
        .cc3-book { 
          border: 1.5px solid #0D8182 !important; 
          background: #0D8182 !important; 
          color: #ffffff !important; 
        } 
 
        .cc3-book:hover { 
          transform: translateY(-1px) !important; 
          background: #086d6e !important; 
          border-color: #086d6e !important; 
          color: #ffffff !important; 
        } 
 
        .cc3-profile { 
          border: 1.5px solid #0D8182 !important; 
          background: #ffffff !important; 
          color: #0D8182 !important; 
        } 
 
        .cc3-profile:hover { 
          transform: translateY(-1px) !important; 
          background: #eef8f7 !important; 
          color: #086d6e !important; 
        } 
 
        .cc3-btn-icon { 
          width: 17px !important; 
          height: 17px !important; 
          flex: 0 0 17px !important; 
          stroke-width: 2.1 !important; 
        } 
 
        /* Laptop */ 
        @media (min-width: 951px) and (max-width: 1199px) { 
          .cc3-grid { 
            grid-template-columns: repeat(3, minmax(0, 1fr)) !important; 
            gap: 18px !important; 
          } 
 
          .cc3-specialty { 
            font-size: 23px !important; 
          } 
 
          .cc3-name { 
            font-size: 17px !important; 
          } 
 
          .cc3-qual p { 
            font-size: 13px !important; 
          } 
 
          .cc3-book, 
          .cc3-profile { 
            font-size: 11.5px !important; 
          } 
        } 
 
        /* Tablet */ 
        @media (min-width: 651px) and (max-width: 950px) { 
          .cc3-grid { 
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important; 
            gap: 18px !important; 
          } 
 
          .cc3-card { 
            min-height: 590px !important; 
          } 
 
          .cc3-specialty { 
            font-size: 25px !important; 
          } 
 
          .cc3-name { 
            font-size: 18px !important; 
          } 
 
          .cc3-qual p { 
            font-size: 14px !important; 
          } 
        } 
 
        /* Mobile */ 
        @media (max-width: 650px) { 
          .cc3-section { 
            padding: 52px 14px !important; 
          } 
 
          .cc3-grid { 
            grid-template-columns: 1fr !important; 
            gap: 18px !important; 
          } 
 
          .cc3-card { 
            width: min(100%, 420px) !important; 
            min-height: 0 !important; 
            margin: 0 auto !important; 
            border-radius: 20px !important; 
          } 
 
          .cc3-media { 
            height: 160px !important; 
            min-height: 160px !important; 
          } 
 
          .cc3-media::after { 
            bottom: -30px !important; 
            height: 66px !important; 
          } 
 
          .cc3-photo, 
          .cc3-photo-fallback { 
            width: 144px !important; 
            height: 144px !important; 
            min-height: 144px !important; 
            bottom: -68px !important; 
          } 
 
          .cc3-body { 
            padding: 86px 16px 16px !important; 
          } 
 
          .cc3-specialty { 
            font-size: 27px !important; 
          } 
 
          .cc3-name { 
            font-size: 18px !important; 
            margin-bottom: 15px !important; 
          } 
 
          .cc3-qual { 
            grid-template-columns: 46px minmax(0, 1fr) !important; 
            gap: 10px !important; 
            min-height: 0 !important; 
            padding: 12px !important; 
          } 
 
          .cc3-qual-icon { 
            width: 42px !important; 
            height: 42px !important; 
            flex-basis: 42px !important; 
          } 
 
          .cc3-qual-icon svg { 
            width: 21px !important; 
            height: 21px !important; 
          } 
 
          .cc3-qual p { 
            font-size: 14px !important; 
            line-height: 1.45 !important; 
          } 
 
          .cc3-experience { 
            padding: 8px 13px !important; 
          } 
 
          .cc3-experience strong { 
            font-size: 17px !important; 
          } 
 
          .cc3-actions { 
            gap: 9px !important; 
          } 
 
          .cc3-book, 
          .cc3-profile { 
            min-height: 46px !important; 
            padding: 0 9px !important; 
            font-size: 12.5px !important; 
          } 
        } 
 
        @media (max-width: 380px) { 
          .cc3-photo, 
          .cc3-photo-fallback { 
            width: 132px !important; 
            height: 132px !important; 
            min-height: 132px !important; 
            bottom: -62px !important; 
          } 
 
          .cc3-body { 
            padding-top: 78px !important; 
          } 
 
          .cc3-specialty { 
            font-size: 24px !important; 
          } 
 
          .cc3-name { 
            font-size: 17px !important; 
          } 
 
          .cc3-qual p { 
            font-size: 13.5px !important; 
          } 
 
          .cc3-experience strong { 
            font-size: 16px !important; 
          } 
 
          .cc3-actions { 
            grid-template-columns: 1fr !important; 
          } 
 
          .cc3-book, 
          .cc3-profile { 
            font-size: 13px !important; 
          } 
        } 
 
 
 
        /* ========================================================= 
           FINAL OVERLAPPING SPECIALITY CARD DESIGN 
           Based on latest approved reference 
           ========================================================= */ 
 
        .cc3-grid { 
          display: grid !important; 
          grid-template-columns: repeat(3, minmax(0, 1fr)) !important; 
          gap: 24px !important; 
          align-items: start !important; 
        } 
 
        .cc3-card { 
          position: relative !important; 
          display: flex !important; 
          flex-direction: column !important; 
          min-height: 560px !important; 
          overflow: hidden !important; 
          border: 1px solid rgba(13,129,130,0.14) !important; 
          border-radius: 18px !important; 
          background: #ffffff !important; 
          box-shadow: 0 12px 30px rgba(5,55,54,0.14) !important; 
          transition: transform 180ms ease, box-shadow 180ms ease !important; 
        } 
 
        .cc3-card:hover { 
          transform: translateY(-5px) !important; 
          box-shadow: 0 20px 42px rgba(5,55,54,0.20) !important; 
        } 
 
        /* Teal image section */ 
        .cc3-media { 
          position: relative !important; 
          width: 100% !important; 
          height: 265px !important; 
          min-height: 265px !important; 
          margin: 0 !important; 
          overflow: hidden !important; 
          border: 0 !important; 
          border-radius: 0 !important; 
          background: 
            radial-gradient(circle at 8% 12%, rgba(255,255,255,0.07) 0 3px, transparent 4px) 0 0/18px 18px, 
            linear-gradient(145deg, #0D8182 0%, #086d6e 100%) !important; 
        } 
 
        .cc3-media::after { 
          content: "" !important; 
          position: absolute !important; 
          right: 18px !important; 
          bottom: 18px !important; 
          width: 84px !important; 
          height: 84px !important; 
          border: 1px solid rgba(255,255,255,0.08) !important; 
          border-radius: 50% !important; 
          box-shadow: 
            0 0 0 12px rgba(255,255,255,0.025), 
            0 0 0 24px rgba(255,255,255,0.018) !important; 
          pointer-events: none !important; 
        } 
 
        .cc3-photo, 
        .cc3-photo-fallback { 
          position: absolute !important; 
          left: 50% !important; 
          bottom: 0 !important; 
          transform: translateX(-50%) !important; 
          width: 78% !important; 
          height: 94% !important; 
          min-height: 0 !important; 
          display: block !important; 
          border: 0 !important; 
          border-radius: 0 !important; 
          outline: none !important; 
          box-shadow: none !important; 
          background: transparent !important; 
        } 
 
        .cc3-photo { 
          object-fit: contain !important; 
          object-position: center bottom !important; 
        } 
 
        .cc3-photo-fallback { 
          align-items: center !important; 
          justify-content: center !important; 
        } 
 
        .cc3-photo-fallback span { 
          width: 108px !important; 
          height: 108px !important; 
          display: flex !important; 
          align-items: center !important; 
          justify-content: center !important; 
          border-radius: 50% !important; 
          background: rgba(255,255,255,0.16) !important; 
          color: #ffffff !important; 
          font-size: 28px !important; 
          font-weight: 800 !important; 
        } 
 
        .cc3-body { 
          position: relative !important; 
          display: flex !important; 
          flex: 1 !important; 
          flex-direction: column !important; 
          align-items: center !important; 
          min-width: 0 !important; 
          padding: 44px 18px 18px !important; 
          background: #ffffff !important; 
          text-align: center !important; 
        } 
 
        /* Overlapping speciality pill */ 
        .cc3-specialty { 
          position: absolute !important; 
          top: -28px !important; 
          left: 50% !important; 
          transform: translateX(-50%) !important; 
          z-index: 4 !important; 
          display: inline-flex !important; 
          align-items: center !important; 
          justify-content: center !important; 
          width: auto !important; 
          max-width: calc(100% - 36px) !important; 
          min-height: 52px !important; 
          margin: 0 !important; 
          padding: 10px 24px !important; 
          border: 2px solid #D7B56D !important; 
          border-radius: 999px !important; 
          background: linear-gradient(180deg, #0D8182 0%, #086d6e 100%) !important; 
          color: #ffffff !important; 
          box-shadow: 0 8px 18px rgba(13,129,130,0.24) !important; 
          font-family: "DM Sans", Inter, Arial, sans-serif !important; 
          font-size: 21px !important; 
          font-weight: 800 !important; 
          line-height: 1.15 !important; 
          letter-spacing: -0.01em !important; 
          text-transform: none !important; 
          text-align: center !important; 
          white-space: normal !important; 
        } 
 
        .cc3-specialty::after { 
          display: none !important; 
        } 
 
        .cc3-name { 
          width: 100% !important; 
          margin: 0 0 12px !important; 
          padding: 0 !important; 
          border: 0 !important; 
          background: transparent !important; 
          color: #213531 !important; 
          font-family: "DM Sans", Inter, Arial, sans-serif !important; 
          font-size: 18px !important; 
          font-weight: 800 !important; 
          line-height: 1.25 !important; 
          letter-spacing: -0.01em !important; 
          text-align: center !important; 
        } 
 
        .cc3-qual { 
          display: grid !important; 
          grid-template-columns: 34px minmax(0, 1fr) !important; 
          align-items: start !important; 
          gap: 10px !important; 
          width: 100% !important; 
          min-height: 0 !important; 
          margin: 0 0 14px !important; 
          padding: 0 4px !important; 
          border: 0 !important; 
          border-radius: 0 !important; 
          background: transparent !important; 
          color: #465b57 !important; 
          text-align: left !important; 
          overflow: visible !important; 
          -webkit-line-clamp: unset !important; 
        } 
 
        .cc3-qual-icon { 
          display: inline-flex !important; 
          align-items: center !important; 
          justify-content: center !important; 
          width: 32px !important; 
          height: 32px !important; 
          flex: 0 0 32px !important; 
          border-radius: 50% !important; 
          background: #eef8f7 !important; 
          color: #0D8182 !important; 
        } 
 
        .cc3-qual-icon svg { 
          width: 17px !important; 
          height: 17px !important; 
          stroke-width: 2 !important; 
        } 
 
        .cc3-qual p { 
          margin: 0 !important; 
          padding: 0 !important; 
          border: 0 !important; 
          color: #465b57 !important; 
          font-family: "DM Sans", Inter, Arial, sans-serif !important; 
          font-size: 13.5px !important; 
          font-weight: 600 !important; 
          line-height: 1.46 !important; 
          text-align: left !important; 
          overflow: visible !important; 
          -webkit-line-clamp: unset !important; 
        } 
 
        /* Experience strongly highlighted */ 
        .cc3-experience { 
          display: inline-flex !important; 
          align-items: center !important; 
          justify-content: center !important; 
          gap: 10px !important; 
          width: auto !important; 
          max-width: 100% !important; 
          margin: 0 auto 14px !important; 
          padding: 8px 14px !important; 
          border: 1.5px solid rgba(215,181,109,0.65) !important; 
          border-radius: 999px !important; 
          background: linear-gradient(90deg, #fff8e9 0%, #fbefd3 100%) !important; 
          color: #a97510 !important; 
          box-shadow: 0 4px 10px rgba(215,181,109,0.10) !important; 
        } 
 
        .cc3-exp-icon { 
          display: inline-flex !important; 
          align-items: center !important; 
          justify-content: center !important; 
          width: 34px !important; 
          height: 34px !important; 
          flex: 0 0 34px !important; 
          border-radius: 50% !important; 
          background: #D7B56D !important; 
          color: #ffffff !important; 
        } 
 
        .cc3-exp-icon svg { 
          width: 18px !important; 
          height: 18px !important; 
          stroke-width: 2 !important; 
        } 
 
        .cc3-experience strong { 
          color: #a97510 !important; 
          font-family: "DM Sans", Inter, Arial, sans-serif !important; 
          font-size: 18px !important; 
          font-weight: 800 !important; 
          line-height: 1.2 !important; 
          letter-spacing: -0.01em !important; 
          white-space: nowrap !important; 
        } 
 
        .cc3-actions-wrap { 
          width: 100% !important; 
          margin-top: 0 !important; 
        } 
 
        .cc3-actions { 
          display: grid !important; 
          grid-template-columns: 1fr 1fr !important; 
          gap: 10px !important; 
          width: 100% !important; 
          margin-top: 0 !important; 
        } 
 
        .cc3-actions.single { 
          grid-template-columns: 1fr !important; 
        } 
 
        .cc3-book, 
        .cc3-profile { 
          appearance: none !important; 
          -webkit-appearance: none !important; 
          display: inline-flex !important; 
          align-items: center !important; 
          justify-content: center !important; 
          gap: 7px !important; 
          width: 100% !important; 
          min-height: 44px !important; 
          padding: 0 9px !important; 
          border-radius: 8px !important; 
          font-family: "DM Sans", Inter, Arial, sans-serif !important; 
          font-size: 12px !important; 
          font-weight: 800 !important; 
          line-height: 1.15 !important; 
          text-decoration: none !important; 
          white-space: nowrap !important; 
          cursor: pointer !important; 
        } 
 
        .cc3-book { 
          border: 1.5px solid #0D8182 !important; 
          background: #0D8182 !important; 
          color: #ffffff !important; 
        } 
 
        .cc3-book:hover { 
          background: #086d6e !important; 
          border-color: #086d6e !important; 
          color: #ffffff !important; 
        } 
 
        .cc3-profile { 
          border: 1.5px solid #0D8182 !important; 
          background: #ffffff !important; 
          color: #0D8182 !important; 
        } 
 
        .cc3-profile:hover { 
          background: #eef8f7 !important; 
          color: #086d6e !important; 
        } 
 
        .cc3-btn-icon { 
          width: 16px !important; 
          height: 16px !important; 
          flex: 0 0 16px !important; 
          stroke-width: 2 !important; 
        } 
 
        @media (min-width: 951px) and (max-width: 1199px) { 
          .cc3-grid { 
            grid-template-columns: repeat(3, minmax(0, 1fr)) !important; 
            gap: 18px !important; 
          } 
 
          .cc3-specialty { 
            font-size: 19px !important; 
            padding-inline: 18px !important; 
          } 
 
          .cc3-name { 
            font-size: 17px !important; 
          } 
 
          .cc3-qual p { 
            font-size: 12.5px !important; 
          } 
        } 
 
        @media (min-width: 651px) and (max-width: 950px) { 
          .cc3-grid { 
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important; 
            gap: 18px !important; 
          } 
 
          .cc3-media { 
            height: 250px !important; 
            min-height: 250px !important; 
          } 
 
          .cc3-specialty { 
            font-size: 20px !important; 
          } 
 
          .cc3-experience strong { 
            font-size: 17px !important; 
          } 
        } 
 
        @media (max-width: 650px) { 
          .cc3-section { 
            padding: 52px 14px !important; 
          } 
 
          .cc3-grid { 
            grid-template-columns: 1fr !important; 
            gap: 18px !important; 
          } 
 
          .cc3-card { 
            width: min(100%, 420px) !important; 
            min-height: 0 !important; 
            margin: 0 auto !important; 
          } 
 
          .cc3-media { 
            height: 255px !important; 
            min-height: 255px !important; 
          } 
 
          .cc3-photo, 
          .cc3-photo-fallback { 
            width: 80% !important; 
            height: 95% !important; 
          } 
 
          .cc3-body { 
            padding: 42px 16px 16px !important; 
          } 
 
          .cc3-specialty { 
            top: -27px !important; 
            min-height: 50px !important; 
            padding: 9px 20px !important; 
            font-size: 21px !important; 
          } 
 
          .cc3-name { 
            font-size: 18px !important; 
            margin-bottom: 11px !important; 
          } 
 
          .cc3-qual { 
            grid-template-columns: 32px minmax(0, 1fr) !important; 
            gap: 9px !important; 
          } 
 
          .cc3-qual-icon { 
            width: 30px !important; 
            height: 30px !important; 
            flex-basis: 30px !important; 
          } 
 
          .cc3-qual p { 
            font-size: 13.5px !important; 
          } 
 
          .cc3-experience { 
            padding: 9px 14px !important; 
          } 
 
          .cc3-experience strong { 
            font-size: 17px !important; 
          } 
 
          .cc3-book, 
          .cc3-profile { 
            min-height: 45px !important; 
            font-size: 12.5px !important; 
          } 
        } 
 
        @media (max-width: 380px) { 
          .cc3-media { 
            height: 235px !important; 
            min-height: 235px !important; 
          } 
 
          .cc3-specialty { 
            font-size: 19px !important; 
            padding-inline: 16px !important; 
          } 
 
          .cc3-name { 
            font-size: 17px !important; 
          } 
 
          .cc3-qual p { 
            font-size: 13px !important; 
          } 
 
          .cc3-experience strong { 
            font-size: 16px !important; 
          } 
 
          .cc3-actions { 
            grid-template-columns: 1fr !important; 
          } 
        } 
 
 
 
        /* ========================================================= 
           FINAL FIX — overlap, spacing, card height, CTA placement 
           ========================================================= */ 
 
        .cc3-grid { 
          align-items: start !important; 
        } 
 
        .cc3-card { 
          min-height: 0 !important; 
          height: auto !important; 
          align-self: start !important; 
          overflow: hidden !important; 
        } 
 
        .cc3-media { 
          position: relative !important; 
          z-index: 1 !important; 
          height: 255px !important; 
          min-height: 255px !important; 
          overflow: hidden !important; 
        } 
 
        .cc3-photo, 
        .cc3-photo-fallback { 
          width: 82% !important; 
          height: 94% !important; 
          max-height: 94% !important; 
          bottom: 0 !important; 
          object-fit: contain !important; 
          object-position: center bottom !important; 
        } 
 
        .cc3-body { 
          position: relative !important; 
          z-index: 3 !important; 
          overflow: visible !important; 
          flex: 0 0 auto !important; 
          padding: 38px 18px 18px !important; 
          min-height: 0 !important; 
        } 
 
        /* Fully visible speciality pill */ 
        .cc3-specialty { 
          top: 0 !important; 
          left: 50% !important; 
          transform: translate(-50%, -50%) !important; 
          z-index: 10 !important; 
          min-height: 52px !important; 
          max-width: calc(100% - 42px) !important; 
          padding: 10px 24px !important; 
          overflow: visible !important; 
          white-space: normal !important; 
          text-wrap: balance !important; 
          line-height: 1.08 !important; 
          box-shadow: 0 9px 20px rgba(13,129,130,0.24) !important; 
        } 
 
        .cc3-name { 
          margin: 2px 0 12px !important; 
        } 
 
        .cc3-qual { 
          margin-bottom: 12px !important; 
        } 
 
        .cc3-experience { 
          margin: 0 auto 14px !important; 
          padding: 9px 15px !important; 
        } 
 
        .cc3-actions-wrap { 
          margin-top: 0 !important; 
        } 
 
        .cc3-actions { 
          margin-top: 0 !important; 
        } 
 
        .cc3-book, 
        .cc3-profile { 
          min-height: 48px !important; 
        } 
 
        /* Keep single CTA from looking too wide and empty */ 
        .cc3-actions.single { 
          grid-template-columns: 1fr !important; 
        } 
 
        .cc3-actions.single .cc3-book { 
          max-width: 100% !important; 
        } 
 
        @media (min-width: 951px) { 
          .cc3-card { 
            min-height: 0 !important; 
          } 
 
          .cc3-body { 
            padding-bottom: 18px !important; 
          } 
        } 
 
        @media (min-width: 651px) and (max-width: 950px) { 
          .cc3-media { 
            height: 245px !important; 
            min-height: 245px !important; 
          } 
 
          .cc3-body { 
            padding-top: 38px !important; 
          } 
        } 
 
        @media (max-width: 650px) { 
          .cc3-card { 
            width: min(100%, 410px) !important; 
          } 
 
          .cc3-media { 
            height: 245px !important; 
            min-height: 245px !important; 
          } 
 
          .cc3-photo, 
          .cc3-photo-fallback { 
            width: 84% !important; 
            height: 94% !important; 
          } 
 
          .cc3-body { 
            padding: 38px 15px 16px !important; 
          } 
 
          .cc3-specialty { 
            min-height: 50px !important; 
            max-width: calc(100% - 30px) !important; 
            padding: 9px 18px !important; 
            font-size: 20px !important; 
          } 
 
          .cc3-experience { 
            margin-bottom: 13px !important; 
          } 
 
          .cc3-actions { 
            gap: 8px !important; 
          } 
 
          .cc3-book, 
          .cc3-profile { 
            min-height: 46px !important; 
          } 
        } 
 
        @media (max-width: 380px) { 
          .cc3-specialty { 
            font-size: 18px !important; 
            padding-inline: 14px !important; 
          } 
        } 
 
 
 
        /* ========================================================= 
           FINAL DESIGN — IMAGE TOP + CENTERED SPECIALITY PILL 
           No repeated speciality text 
           ========================================================= */ 
 
        .cc3-grid { 
          display: grid !important; 
          grid-template-columns: repeat(3, minmax(0, 1fr)) !important; 
          gap: 24px !important; 
          align-items: start !important; 
        } 
 
        .cc3-card { 
          position: relative !important; 
          display: flex !important; 
          flex-direction: column !important; 
          min-height: 0 !important; 
          overflow: hidden !important; 
          border: 1px solid rgba(13,129,130,0.14) !important; 
          border-radius: 18px !important; 
          background: #ffffff !important; 
          box-shadow: 0 12px 30px rgba(5,55,54,0.14) !important; 
        } 
 
        .cc3-media { 
          position: relative !important; 
          width: 100% !important; 
          height: 300px !important; 
          min-height: 300px !important; 
          margin: 0 !important; 
          overflow: hidden !important; 
          border: 0 !important; 
          border-radius: 0 !important; 
          background: #eaf4f3 !important; 
        } 
 
        .cc3-photo, 
        .cc3-photo-fallback { 
          position: static !important; 
          width: 100% !important; 
          height: 100% !important; 
          min-height: 300px !important; 
          transform: none !important; 
          border: 0 !important; 
          border-radius: 0 !important; 
          outline: none !important; 
          box-shadow: none !important; 
        } 
 
        .cc3-photo { 
          display: block !important; 
          object-fit: cover !important; 
          object-position: center 18% !important; 
        } 
 
        .cc3-photo-fallback { 
          display: flex !important; 
          align-items: center !important; 
          justify-content: center !important; 
          background: linear-gradient(145deg, #0D8182, #086d6e) !important; 
        } 
 
        .cc3-photo-fallback span { 
          width: 96px !important; 
          height: 96px !important; 
          display: flex !important; 
          align-items: center !important; 
          justify-content: center !important; 
          border-radius: 50% !important; 
          background: rgba(255,255,255,0.15) !important; 
          color: #ffffff !important; 
          font-size: 28px !important; 
          font-weight: 800 !important; 
        } 
 
        .cc3-body { 
          position: relative !important; 
          display: flex !important; 
          flex-direction: column !important; 
          align-items: start !important; 
          min-width: 0 !important; 
          padding: 42px 18px 18px !important; 
          overflow: visible !important; 
          background: #ffffff !important; 
          text-align: left !important; 
        } 
 
        /* Only one speciality element — centered between image and content */ 
        .cc3-specialty { 
          position: absolute !important; 
          top: 0 !important; 
          left: 50% !important; 
          z-index: 10 !important; 
          transform: translate(-50%, -50%) !important; 
          display: inline-flex !important; 
          align-items: center !important; 
          justify-content: center !important; 
          width: auto !important; 
          max-width: calc(100% - 44px) !important; 
          min-height: 52px !important; 
          margin: 0 !important; 
          padding: 10px 26px !important; 
          border: 2px solid #D7B56D !important; 
          border-radius: 999px !important; 
          background: #0D8182 !important; 
          color: #ffffff !important; 
          box-shadow: 0 8px 18px rgba(13,129,130,0.24) !important; 
          font-family: "DM Sans", Inter, Arial, sans-serif !important; 
          font-size: 21px !important; 
          font-weight: 800 !important; 
          line-height: 1.15 !important; 
          letter-spacing: -0.01em !important; 
          text-align: center !important; 
          text-transform: none !important; 
          white-space: normal !important; 
        } 
 
        .cc3-specialty::after { 
          display: none !important; 
          content: none !important; 
        } 
 
        .cc3-name { 
          margin: 0 0 14px !important; 
          padding: 0 !important; 
          color: #0D8182 !important; 
          font-family: "DM Sans", Inter, Arial, sans-serif !important; 
          font-size: 20px !important; 
          font-weight: 800 !important; 
          line-height: 1.25 !important; 
          letter-spacing: -0.01em !important; 
          text-align: left !important; 
        } 
 
        .cc3-qual { 
          display: grid !important; 
          grid-template-columns: 42px minmax(0, 1fr) !important; 
          align-items: center !important; 
          gap: 11px !important; 
          width: 100% !important; 
          margin: 0 0 14px !important; 
          padding: 12px 13px !important; 
          border: 1px solid #d4e5e2 !important; 
          border-left: 3px solid #0D8182 !important; 
          border-radius: 10px !important; 
          background: #f7fbfa !important; 
          overflow: visible !important; 
        } 
 
        .cc3-qual-icon { 
          display: inline-flex !important; 
          align-items: center !important; 
          justify-content: center !important; 
          width: 40px !important; 
          height: 40px !important; 
          flex: 0 0 40px !important; 
          border-radius: 50% !important; 
          background: #0D8182 !important; 
          color: #ffffff !important; 
        } 
 
        .cc3-qual-icon svg { 
          width: 20px !important; 
          height: 20px !important; 
        } 
 
        .cc3-qual p { 
          margin: 0 !important; 
          color: #425b57 !important; 
          font-family: "DM Sans", Inter, Arial, sans-serif !important; 
          font-size: 13.5px !important; 
          font-weight: 600 !important; 
          line-height: 1.42 !important; 
        } 
 
        .cc3-experience { 
          display: flex !important; 
          align-items: center !important; 
          gap: 10px !important; 
          width: 100% !important; 
          margin: 0 0 16px !important; 
          padding: 11px 13px !important; 
          border: 1px solid rgba(215,181,109,0.58) !important; 
          border-radius: 10px !important; 
          background: #fff8e9 !important; 
          color: #a97510 !important; 
        } 
 
        .cc3-exp-icon { 
          display: inline-flex !important; 
          align-items: center !important; 
          justify-content: center !important; 
          width: 38px !important; 
          height: 38px !important; 
          flex: 0 0 38px !important; 
          border-radius: 50% !important; 
          background: #D7B56D !important; 
          color: #ffffff !important; 
        } 
 
        .cc3-exp-icon svg { 
          width: 19px !important; 
          height: 19px !important; 
        } 
 
        .cc3-experience strong { 
          color: #a97510 !important; 
          font-family: "DM Sans", Inter, Arial, sans-serif !important; 
          font-size: 18px !important; 
          font-weight: 800 !important; 
          line-height: 1.2 !important; 
        } 
 
        .cc3-actions-wrap { 
          width: 100% !important; 
          margin-top: 0 !important; 
        } 
 
        .cc3-actions { 
          display: grid !important; 
          grid-template-columns: 1fr 1fr !important; 
          gap: 10px !important; 
          width: 100% !important; 
        } 
 
        .cc3-actions.single { 
          grid-template-columns: 1fr !important; 
        } 
 
        .cc3-book, 
        .cc3-profile { 
          display: inline-flex !important; 
          align-items: center !important; 
          justify-content: center !important; 
          gap: 8px !important; 
          min-height: 46px !important; 
          padding: 0 10px !important; 
          border-radius: 8px !important; 
          font-family: "DM Sans", Inter, Arial, sans-serif !important; 
          font-size: 12.5px !important; 
          font-weight: 800 !important; 
          text-decoration: none !important; 
          white-space: nowrap !important; 
        } 
 
        .cc3-book { 
          border: 1.5px solid #0D8182 !important; 
          background: #0D8182 !important; 
          color: #ffffff !important; 
        } 
 
        .cc3-profile { 
          border: 1.5px solid #0D8182 !important; 
          background: #ffffff !important; 
          color: #0D8182 !important; 
        } 
 
        .cc3-btn-icon { 
          width: 17px !important; 
          height: 17px !important; 
          flex: 0 0 17px !important; 
        } 
 
        @media (min-width: 651px) and (max-width: 950px) { 
          .cc3-grid { 
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important; 
          } 
        } 
 
        @media (max-width: 650px) { 
          .cc3-grid { 
            grid-template-columns: 1fr !important; 
            gap: 18px !important; 
          } 
 
          .cc3-card { 
            width: min(100%, 420px) !important; 
            margin: 0 auto !important; 
          } 
 
          .cc3-media, 
          .cc3-photo, 
          .cc3-photo-fallback { 
            height: 290px !important; 
            min-height: 290px !important; 
          } 
 
          .cc3-body { 
            padding: 40px 16px 16px !important; 
          } 
 
          .cc3-specialty { 
            max-width: calc(100% - 30px) !important; 
            min-height: 50px !important; 
            padding: 9px 20px !important; 
            font-size: 20px !important; 
          } 
 
          .cc3-name { 
            font-size: 18px !important; 
          } 
 
          .cc3-qual p { 
            font-size: 13.5px !important; 
          } 
 
          .cc3-experience strong { 
            font-size: 17px !important; 
          } 
 
          .cc3-book, 
          .cc3-profile { 
            min-height: 45px !important; 
            font-size: 12.5px !important; 
          } 
        } 
 
        @media (max-width: 380px) { 
          .cc3-media, 
          .cc3-photo, 
          .cc3-photo-fallback { 
            height: 265px !important; 
            min-height: 265px !important; 
          } 
 
          .cc3-specialty { 
            font-size: 18px !important; 
            padding-inline: 16px !important; 
          } 
 
          .cc3-actions { 
            grid-template-columns: 1fr !important; 
          } 
        } 
 
 
 
        /* ========================================================= 
           FINAL COMPACT SPLIT CARD 
           Photo left + info right + highlighted experience 
           ========================================================= */ 
 
        .cc3-grid { display:grid !important; grid-template-columns:repeat(3,minmax(0,1fr)) !important; gap:20px !important; align-items:stretch !important; } 
        .cc3-card { display:grid !important; grid-template-columns:38% 62% !important; min-height:300px !important; overflow:hidden !important; border:1px solid rgba(13,129,130,.18) !important; border-radius:12px !important; background:#fff !important; box-shadow:0 10px 24px rgba(5,55,54,.12) !important; transition:transform 180ms ease,box-shadow 180ms ease !important; } 
        .cc3-card:hover { transform:translateY(-3px) !important; box-shadow:0 16px 32px rgba(5,55,54,.17) !important; } 
 
        .cc3-media { width:100% !important; height:100% !important; min-height:300px !important; overflow:hidden !important; background:#eaf5f3 !important; } 
        .cc3-photo,.cc3-photo-fallback { position:static !important; width:100% !important; height:100% !important; min-height:300px !important; transform:none !important; border:0 !important; border-radius:0 !important; outline:none !important; box-shadow:none !important; } 
        .cc3-photo { object-fit:cover !important; object-position:center top !important; display:block !important; } 
        .cc3-photo-fallback { display:flex !important; align-items:center !important; justify-content:center !important; background:linear-gradient(145deg,#0D8182,#086d6e) !important; } 
 
        .cc3-body { display:flex !important; flex-direction:column !important; min-width:0 !important; padding:18px 18px 16px !important; background:#fff !important; text-align:left !important; } 
 
        .cc3-specialty { position:static !important; transform:none !important; display:inline-block !important; width:fit-content !important; max-width:100% !important; min-height:0 !important; margin:0 0 7px !important; padding:0 0 8px !important; border:0 !important; border-bottom:3px solid #D7B56D !important; border-radius:0 !important; background:transparent !important; color:#0D8182 !important; box-shadow:none !important; font-family:"DM Sans",Inter,Arial,sans-serif !important; font-size:22px !important; font-weight:800 !important; line-height:1.15 !important; text-align:left !important; white-space:normal !important; } 
        .cc3-specialty::after { display:none !important; content:none !important; } 
 
        .cc3-name { margin:0 0 12px !important; color:#213531 !important; font-family:"DM Sans",Inter,Arial,sans-serif !important; font-size:17px !important; font-weight:800 !important; line-height:1.3 !important; } 
 
        .cc3-qual { display:grid !important; grid-template-columns:34px minmax(0,1fr) !important; align-items:start !important; gap:9px !important; width:100% !important; margin:0 0 12px !important; padding:10px 11px !important; border:1px solid #d7e6e3 !important; border-left:3px solid #0D8182 !important; border-radius:8px !important; background:#f7fbfa !important; overflow:visible !important; } 
        .cc3-qual-icon { width:30px !important; height:30px !important; flex:0 0 30px !important; display:inline-flex !important; align-items:center !important; justify-content:center !important; border-radius:50% !important; background:#eef8f7 !important; color:#0D8182 !important; } 
        .cc3-qual-icon svg { width:16px !important; height:16px !important; stroke-width:2 !important; } 
        .cc3-qual p { margin:0 !important; color:#4c615d !important; font-family:"DM Sans",Inter,Arial,sans-serif !important; font-size:13px !important; font-weight:600 !important; line-height:1.48 !important; } 
 
        .cc3-experience { display:inline-flex !important; align-items:center !important; gap:9px !important; width:fit-content !important; max-width:100% !important; margin:0 0 14px !important; padding:9px 12px !important; border:1.5px solid rgba(215,181,109,.72) !important; border-radius:999px !important; background:linear-gradient(90deg,#fff8e9 0%,#f9eccf 100%) !important; box-shadow:0 4px 10px rgba(215,181,109,.10) !important; } 
        .cc3-exp-icon { width:32px !important; height:32px !important; flex:0 0 32px !important; display:inline-flex !important; align-items:center !important; justify-content:center !important; border-radius:50% !important; background:#D7B56D !important; color:#fff !important; } 
        .cc3-exp-icon svg { width:17px !important; height:17px !important; stroke-width:2 !important; } 
        .cc3-experience strong { color:#9f7010 !important; font-family:"DM Sans",Inter,Arial,sans-serif !important; font-size:17px !important; font-weight:800 !important; line-height:1.2 !important; white-space:nowrap !important; } 
 
        .cc3-actions { display:grid !important; grid-template-columns:1fr 1fr !important; gap:8px !important; width:100% !important; margin-top:auto !important; } 
        .cc3-actions.single { grid-template-columns:1fr !important; } 
        .cc3-book,.cc3-profile { min-height:42px !important; padding:0 9px !important; border-radius:7px !important; font-family:"DM Sans",Inter,Arial,sans-serif !important; font-size:11.5px !important; font-weight:800 !important; line-height:1.15 !important; text-decoration:none !important; white-space:nowrap !important; } 
        .cc3-book { border:1.5px solid #0D8182 !important; background:#0D8182 !important; color:#fff !important; } 
        .cc3-profile { border:1.5px solid #0D8182 !important; background:#fff !important; color:#0D8182 !important; } 
        .cc3-btn-icon { width:15px !important; height:15px !important; flex:0 0 15px !important; } 
 
        @media (min-width:951px) and (max-width:1199px) { .cc3-grid{grid-template-columns:repeat(2,minmax(0,1fr)) !important;} } 
        @media (min-width:651px) and (max-width:950px) { .cc3-grid{grid-template-columns:repeat(2,minmax(0,1fr)) !important;} .cc3-card{grid-template-columns:36% 64% !important;} .cc3-specialty{font-size:20px !important;} .cc3-experience strong{font-size:16px !important;} } 
        @media (max-width:650px) { 
          .cc3-grid{grid-template-columns:1fr !important;gap:16px !important;} 
          .cc3-card{width:min(100%,420px) !important;margin:0 auto !important;grid-template-columns:38% 62% !important;min-height:265px !important;} 
          .cc3-media,.cc3-photo,.cc3-photo-fallback{min-height:265px !important;} 
          .cc3-body{padding:14px 13px 13px !important;} 
          .cc3-specialty{font-size:19px !important;} 
          .cc3-name{font-size:15px !important;margin-bottom:9px !important;} 
          .cc3-qual{grid-template-columns:28px minmax(0,1fr) !important;gap:7px !important;padding:8px !important;margin-bottom:9px !important;} 
          .cc3-qual-icon{width:26px !important;height:26px !important;flex-basis:26px !important;} 
          .cc3-qual p{font-size:11.5px !important;line-height:1.4 !important;} 
          .cc3-experience{padding:7px 10px !important;margin-bottom:10px !important;} 
          .cc3-exp-icon{width:27px !important;height:27px !important;flex-basis:27px !important;} 
          .cc3-experience strong{font-size:14.5px !important;} 
          .cc3-actions{grid-template-columns:1fr !important;gap:7px !important;} 
          .cc3-book,.cc3-profile{min-height:38px !important;font-size:11px !important;} 
        } 
 
 
 
        /* ========================================================= 
           ACCESSIBILITY + CLEANUP OVERRIDE 
           Remove white decorative circle and enlarge card text 
           ========================================================= */ 
 
        /* Remove decorative white circle / blobs */ 
        .cc3-media::before, 
        .cc3-media::after, 
        .cc3-card::before, 
        .cc3-card::after { 
          display: none !important; 
          content: none !important; 
        } 
 
        .cc3-specialty { 
          font-size: 25px !important; 
          line-height: 1.18 !important; 
          padding-bottom: 9px !important; 
          margin-bottom: 9px !important; 
        } 
 
        .cc3-name { 
          font-size: 19px !important; 
          line-height: 1.3 !important; 
          margin-bottom: 13px !important; 
        } 
 
        .cc3-qual { 
          grid-template-columns: 38px minmax(0, 1fr) !important; 
          gap: 10px !important; 
          padding: 12px 12px !important; 
          margin-bottom: 13px !important; 
        } 
 
        .cc3-qual-icon { 
          width: 34px !important; 
          height: 34px !important; 
          flex-basis: 34px !important; 
        } 
 
        .cc3-qual-icon svg { 
          width: 18px !important; 
          height: 18px !important; 
        } 
 
        .cc3-qual p { 
          font-size: 15px !important; 
          line-height: 1.55 !important; 
          font-weight: 600 !important; 
        } 
 
        .cc3-experience { 
          padding: 10px 13px !important; 
          margin-bottom: 15px !important; 
        } 
 
        .cc3-exp-icon { 
          width: 36px !important; 
          height: 36px !important; 
          flex-basis: 36px !important; 
        } 
 
        .cc3-exp-icon svg { 
          width: 18px !important; 
          height: 18px !important; 
        } 
 
        .cc3-experience strong { 
          font-size: 19px !important; 
          line-height: 1.25 !important; 
        } 
 
        .cc3-book, 
        .cc3-profile { 
          min-height: 46px !important; 
          font-size: 13.5px !important; 
          padding: 0 11px !important; 
        } 
 
        .cc3-btn-icon { 
          width: 17px !important; 
          height: 17px !important; 
          flex-basis: 17px !important; 
        } 
 
        @media (min-width: 951px) and (max-width: 1199px) { 
          .cc3-specialty { 
            font-size: 23px !important; 
          } 
 
          .cc3-name { 
            font-size: 18px !important; 
          } 
 
          .cc3-qual p { 
            font-size: 14.5px !important; 
          } 
 
          .cc3-experience strong { 
            font-size: 18px !important; 
          } 
 
          .cc3-book, 
          .cc3-profile { 
            font-size: 13px !important; 
          } 
        } 
 
        @media (max-width: 650px) { 
          .cc3-card { 
            grid-template-columns: 40% 60% !important; 
          } 
 
          .cc3-specialty { 
            font-size: 21px !important; 
            line-height: 1.2 !important; 
          } 
 
          .cc3-name { 
            font-size: 17px !important; 
            line-height: 1.3 !important; 
          } 
 
          .cc3-qual { 
            grid-template-columns: 32px minmax(0, 1fr) !important; 
            gap: 8px !important; 
            padding: 9px !important; 
          } 
 
          .cc3-qual-icon { 
            width: 30px !important; 
            height: 30px !important; 
            flex-basis: 30px !important; 
          } 
 
          .cc3-qual p { 
            font-size: 13.5px !important; 
            line-height: 1.48 !important; 
          } 
 
          .cc3-experience { 
            padding: 8px 10px !important; 
          } 
 
          .cc3-exp-icon { 
            width: 30px !important; 
            height: 30px !important; 
            flex-basis: 30px !important; 
          } 
 
          .cc3-experience strong { 
            font-size: 16px !important; 
          } 
 
          .cc3-book, 
          .cc3-profile { 
            min-height: 42px !important; 
            font-size: 12.5px !important; 
          } 
        } 
 
 
 
        /* ========================================================= 
           FINAL CONTENT-HIERARCHY OVERRIDE 
           Speciality -> Name -> Experience -> Qualifications 
           Larger, senior-friendly typography and fuller text usage 
           ========================================================= */ 
 
        .cc3-grid { 
          grid-template-columns: repeat(3, minmax(0, 1fr)) !important; 
          gap: 22px !important; 
        } 
 
        .cc3-card { 
          grid-template-columns: 40% 60% !important; 
          min-height: 340px !important; 
          border-radius: 14px !important; 
        } 
 
        .cc3-media, 
        .cc3-photo, 
        .cc3-photo-fallback { 
          min-height: 340px !important; 
        } 
 
        .cc3-body { 
          padding: 22px 20px 20px !important; 
          justify-content: flex-start !important; 
        } 
 
        /* SAME styling for speciality + doctor name */ 
        .cc3-specialty, 
        .cc3-name { 
          color: #0D8182 !important; 
          font-family: "DM Sans", Inter, Arial, sans-serif !important; 
          font-size: 23px !important; 
          font-weight: 800 !important; 
          line-height: 1.22 !important; 
          letter-spacing: -0.018em !important; 
          text-align: left !important; 
        } 
 
        .cc3-specialty { 
          display: block !important; 
          width: fit-content !important; 
          max-width: 100% !important; 
          margin: 0 0 8px !important; 
          padding: 0 0 9px !important; 
          border: 0 !important; 
          border-bottom: 3px solid #D7B56D !important; 
          border-radius: 0 !important; 
          background: transparent !important; 
          white-space: normal !important; 
        } 
 
        .cc3-name { 
          margin: 0 0 14px !important; 
          padding: 0 !important; 
        } 
 
        /* Experience now comes directly after name */ 
        .cc3-experience { 
          display: flex !important; 
          align-items: center !important; 
          gap: 11px !important; 
          width: 100% !important; 
          margin: 0 0 15px !important; 
          padding: 12px 14px !important; 
          border: 1.5px solid rgba(215,181,109,0.72) !important; 
          border-radius: 10px !important; 
          background: linear-gradient(90deg, #fff8e9 0%, #f9edd2 100%) !important; 
          box-shadow: 0 5px 12px rgba(215,181,109,0.10) !important; 
        } 
 
        .cc3-exp-icon { 
          width: 40px !important; 
          height: 40px !important; 
          flex: 0 0 40px !important; 
          background: #D7B56D !important; 
          color: #ffffff !important; 
        } 
 
        .cc3-exp-icon svg { 
          width: 20px !important; 
          height: 20px !important; 
        } 
 
        .cc3-experience strong { 
          color: #9B6C0C !important; 
          font-family: "DM Sans", Inter, Arial, sans-serif !important; 
          font-size: 20px !important; 
          font-weight: 800 !important; 
          line-height: 1.25 !important; 
          white-space: normal !important; 
        } 
 
        /* Use more of the text box area for qualifications */ 
        .cc3-qual { 
          display: grid !important; 
          grid-template-columns: 42px minmax(0, 1fr) !important; 
          align-items: start !important; 
          gap: 11px !important; 
          width: 100% !important; 
          margin: 0 0 16px !important; 
          padding: 14px 14px !important; 
          border: 1px solid #d5e6e3 !important; 
          border-left: 4px solid #0D8182 !important; 
          border-radius: 10px !important; 
          background: #f7fbfa !important; 
          overflow: visible !important; 
        } 
 
        .cc3-qual-icon { 
          width: 38px !important; 
          height: 38px !important; 
          flex: 0 0 38px !important; 
          margin-top: 1px !important; 
        } 
 
        .cc3-qual-icon svg { 
          width: 19px !important; 
          height: 19px !important; 
        } 
 
        .cc3-qual p { 
          display: block !important; 
          margin: 0 !important; 
          color: #3f5651 !important; 
          font-family: "DM Sans", Inter, Arial, sans-serif !important; 
          font-size: 15.5px !important; 
          font-weight: 600 !important; 
          line-height: 1.56 !important; 
          overflow: visible !important; 
          -webkit-line-clamp: unset !important; 
        } 
 
        .cc3-actions-wrap { 
          width: 100% !important; 
          margin-top: 0 !important; 
        } 
 
        .cc3-actions { 
          margin-top: 0 !important; 
          gap: 10px !important; 
        } 
 
        .cc3-book, 
        .cc3-profile { 
          min-height: 48px !important; 
          padding: 0 12px !important; 
          font-size: 13.5px !important; 
        } 
 
        .cc3-btn-icon { 
          width: 18px !important; 
          height: 18px !important; 
          flex-basis: 18px !important; 
        } 
 
        @media (min-width: 951px) and (max-width: 1199px) { 
          .cc3-grid { 
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important; 
          } 
 
          .cc3-card { 
            grid-template-columns: 39% 61% !important; 
          } 
        } 
 
        @media (min-width: 651px) and (max-width: 950px) { 
          .cc3-grid { 
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important; 
          } 
 
          .cc3-specialty, 
          .cc3-name { 
            font-size: 21px !important; 
          } 
 
          .cc3-experience strong { 
            font-size: 18px !important; 
          } 
 
          .cc3-qual p { 
            font-size: 14.5px !important; 
          } 
        } 
 
        @media (max-width: 650px) { 
          .cc3-grid { 
            grid-template-columns: 1fr !important; 
          } 
 
          .cc3-card { 
            width: min(100%, 430px) !important; 
            margin: 0 auto !important; 
            grid-template-columns: 39% 61% !important; 
            min-height: 330px !important; 
          } 
 
          .cc3-media, 
          .cc3-photo, 
          .cc3-photo-fallback { 
            min-height: 330px !important; 
          } 
 
          .cc3-body { 
            padding: 17px 14px 15px !important; 
          } 
 
          .cc3-specialty, 
          .cc3-name { 
            font-size: 19px !important; 
            line-height: 1.24 !important; 
          } 
 
          .cc3-specialty { 
            margin-bottom: 7px !important; 
            padding-bottom: 7px !important; 
          } 
 
          .cc3-name { 
            margin-bottom: 11px !important; 
          } 
 
          .cc3-experience { 
            gap: 8px !important; 
            padding: 9px 10px !important; 
            margin-bottom: 11px !important; 
          } 
 
          .cc3-exp-icon { 
            width: 32px !important; 
            height: 32px !important; 
            flex-basis: 32px !important; 
          } 
 
          .cc3-experience strong { 
            font-size: 16px !important; 
          } 
 
          .cc3-qual { 
            grid-template-columns: 32px minmax(0, 1fr) !important; 
            gap: 8px !important; 
            padding: 10px !important; 
            margin-bottom: 12px !important; 
          } 
 
          .cc3-qual-icon { 
            width: 30px !important; 
            height: 30px !important; 
            flex-basis: 30px !important; 
          } 
 
          .cc3-qual p { 
            font-size: 13.5px !important; 
            line-height: 1.48 !important; 
          } 
 
          .cc3-actions { 
            grid-template-columns: 1fr !important; 
            gap: 8px !important; 
          } 
 
          .cc3-book, 
          .cc3-profile { 
            min-height: 42px !important; 
            font-size: 12.5px !important; 
          } 
        } 
 
        @media (max-width: 380px) { 
          .cc3-card { 
            grid-template-columns: 38% 62% !important; 
          } 
 
          .cc3-specialty, 
          .cc3-name { 
            font-size: 18px !important; 
          } 
 
          .cc3-experience strong { 
            font-size: 15px !important; 
          } 
 
          .cc3-qual p { 
            font-size: 13px !important; 
          } 
        } 
 
 
 
        /* ========================================================= 
           FINAL REFERENCE REDESIGN 
           White top space for speciality, name below portrait 
           ========================================================= */ 
 
        .cc3-grid { 
          display: grid !important; 
          grid-template-columns: repeat(3, minmax(0, 1fr)) !important; 
          gap: 24px !important; 
          align-items: start !important; 
        } 
 
        .cc3-card { 
          position: relative !important; 
          display: flex !important; 
          flex-direction: column !important; 
          min-height: 0 !important; 
          overflow: hidden !important; 
          border: 1px solid rgba(13, 129, 130, 0.18) !important; 
          border-radius: 22px !important; 
          background: #ffffff !important; 
          box-shadow: 0 12px 28px rgba(5, 55, 54, 0.14) !important; 
        } 
 
        .cc3-card:hover { 
          transform: translateY(-4px) !important; 
          box-shadow: 0 18px 38px rgba(5, 55, 54, 0.19) !important; 
        } 
 
        .cc3-media { 
          position: relative !important; 
          width: 100% !important; 
          height: 220px !important; 
          min-height: 220px !important; 
          overflow: hidden !important; 
          background: 
            radial-gradient(circle at 10px 10px, rgba(255,255,255,0.08) 2px, transparent 2.5px) 0 0 / 24px 24px, 
            linear-gradient(180deg, #0D8182 0%, #0D8182 100%) !important; 
        } 
 
        /* white top area */ 
        .cc3-media::before { 
          content: "" !important; 
          position: absolute !important; 
          top: 0 !important; 
          left: 0 !important; 
          width: 100% !important; 
          height: 58px !important; 
          background: #ffffff !important; 
          border-top: 4px solid #D7B56D !important; 
          border-bottom-left-radius: 55% 18px !important; 
          border-bottom-right-radius: 55% 18px !important; 
          z-index: 1 !important; 
        } 
 
        .cc3-media::after, 
        .cc3-card::before, 
        .cc3-card::after { 
          display: none !important; 
          content: none !important; 
        } 
 
        .cc3-photo, 
        .cc3-photo-fallback { 
          position: absolute !important; 
          left: 50% !important; 
          bottom: -58px !important; 
          z-index: 4 !important; 
          width: 154px !important; 
          height: 154px !important; 
          min-height: 154px !important; 
          transform: translateX(-50%) !important; 
          border: 5px solid #ffffff !important; 
          outline: 3px solid #D7B56D !important; 
          border-radius: 50% !important; 
          box-shadow: 0 10px 24px rgba(6, 72, 70, 0.18) !important; 
          background: #eef8f7 !important; 
        } 
 
        .cc3-photo { 
          display: block !important; 
          object-fit: cover !important; 
          object-position: center 18% !important; 
        } 
 
        .cc3-photo-fallback { 
          display: flex !important; 
          align-items: center !important; 
          justify-content: center !important; 
        } 
 
        .cc3-photo-fallback span { 
          width: 100% !important; 
          height: 100% !important; 
          display: flex !important; 
          align-items: center !important; 
          justify-content: center !important; 
          border-radius: 50% !important; 
          background: #0D8182 !important; 
          color: #ffffff !important; 
          font-size: 30px !important; 
          font-weight: 800 !important; 
        } 
 
        .cc3-body { 
          position: static !important; 
          display: flex !important; 
          flex: 1 !important; 
          flex-direction: column !important; 
          align-items: start !important; 
          min-width: 0 !important; 
          padding: 84px 18px 18px !important; 
          background: #ffffff !important; 
          text-align: center !important; 
        } 
 
        /* Speciality moves to top white space */ 
        .cc3-specialty { 
          position: absolute !important; 
          top: 18px !important; 
          left: 50% !important; 
          z-index: 6 !important; 
          transform: translateX(-50%) !important; 
          display: block !important; 
          width: calc(100% - 28px) !important; 
          max-width: calc(100% - 28px) !important; 
          margin: 0 !important; 
          padding: 0 !important; 
          border: 0 !important; 
          background: transparent !important; 
          box-shadow: none !important; 
          color: #0D8182 !important; 
          font-family: "DM Sans", Inter, Arial, sans-serif !important; 
          font-size: 19px !important; 
          font-weight: 800 !important; 
          line-height: 1.15 !important; 
          letter-spacing: -0.01em !important; 
          text-align: center !important; 
          text-transform: none !important; 
          white-space: normal !important; 
        } 
 
        .cc3-specialty::after { 
          display: none !important; 
          content: none !important; 
        } 
 
        /* Name takes the former main heading place */ 
        .cc3-name { 
          margin: 0 0 14px !important; 
          padding: 0 !important; 
          color: #223532 !important; 
          font-family: "DM Sans", Inter, Arial, sans-serif !important; 
          font-size: 18px !important; 
          font-weight: 800 !important; 
          line-height: 1.28 !important; 
          letter-spacing: -0.01em !important; 
          text-align: center !important; 
        } 
 
        .cc3-name::after { 
          content: "" !important; 
          display: block !important; 
          width: 58px !important; 
          height: 4px !important; 
          margin: 10px auto 0 !important; 
          border-radius: 999px !important; 
          background: linear-gradient(90deg, #0D8182 0 72%, #D7B56D 72% 100%) !important; 
        } 
 
        .cc3-qual { 
          display: grid !important; 
          grid-template-columns: 44px minmax(0, 1fr) !important; 
          align-items: center !important; 
          gap: 12px !important; 
          width: 100% !important; 
          margin: 0 0 14px !important; 
          padding: 12px 13px !important; 
          border: 1px solid #d6e6e3 !important; 
          border-radius: 14px !important; 
          background: #f8fbfb !important; 
          text-align: left !important; 
          overflow: visible !important; 
        } 
 
        .cc3-qual-icon { 
          display: inline-flex !important; 
          align-items: center !important; 
          justify-content: center !important; 
          width: 40px !important; 
          height: 40px !important; 
          flex: 0 0 40px !important; 
          border-radius: 50% !important; 
          background: #0D8182 !important; 
          color: #ffffff !important; 
        } 
 
        .cc3-qual-icon svg { 
          width: 20px !important; 
          height: 20px !important; 
          stroke-width: 2 !important; 
        } 
 
        .cc3-qual p { 
          margin: 0 !important; 
          color: #445a56 !important; 
          font-family: "DM Sans", Inter, Arial, sans-serif !important; 
          font-size: 14px !important; 
          font-weight: 600 !important; 
          line-height: 1.5 !important; 
          text-align: left !important; 
        } 
 
        .cc3-experience { 
          display: inline-flex !important; 
          align-items: center !important; 
          justify-content: center !important; 
          gap: 10px !important; 
          width: auto !important; 
          max-width: 100% !important; 
          margin: 0 auto 14px !important; 
          padding: 8px 14px !important; 
          border: 1px solid rgba(215, 181, 109, 0.44) !important; 
          border-radius: 999px !important; 
          background: linear-gradient(90deg, #fffaf0 0%, #fbf1dd 100%) !important; 
          color: #a97510 !important; 
        } 
 
        .cc3-exp-icon { 
          display: inline-flex !important; 
          align-items: center !important; 
          justify-content: center !important; 
          width: 34px !important; 
          height: 34px !important; 
          flex: 0 0 34px !important; 
          border: 1.5px solid #D7B56D !important; 
          border-radius: 50% !important; 
          background: #ffffff !important; 
          color: #b98516 !important; 
        } 
 
        .cc3-exp-icon svg { 
          width: 18px !important; 
          height: 18px !important; 
          stroke-width: 2 !important; 
        } 
 
        .cc3-experience strong { 
          color: #a97510 !important; 
          font-family: "DM Sans", Inter, Arial, sans-serif !important; 
          font-size: 17px !important; 
          font-weight: 800 !important; 
          line-height: 1.2 !important; 
          white-space: nowrap !important; 
        } 
 
        .cc3-actions-wrap { 
          width: 100% !important; 
          margin-top: 0 !important; 
        } 
 
        .cc3-actions { 
          display: grid !important; 
          grid-template-columns: 1fr 1fr !important; 
          gap: 10px !important; 
          width: 100% !important; 
        } 
 
        .cc3-actions.single { 
          grid-template-columns: 1fr !important; 
        } 
 
        .cc3-book, 
        .cc3-profile { 
          display: inline-flex !important; 
          align-items: center !important; 
          justify-content: center !important; 
          gap: 8px !important; 
          width: 100% !important; 
          min-height: 46px !important; 
          padding: 0 10px !important; 
          border-radius: 10px !important; 
          font-family: "DM Sans", Inter, Arial, sans-serif !important; 
          font-size: 12.5px !important; 
          font-weight: 800 !important; 
          line-height: 1.15 !important; 
          text-decoration: none !important; 
          white-space: nowrap !important; 
          cursor: pointer !important; 
        } 
 
        .cc3-book { 
          border: 1.5px solid #0D8182 !important; 
          background: #0D8182 !important; 
          color: #ffffff !important; 
        } 
 
        .cc3-book:hover { 
          background: #086d6e !important; 
          border-color: #086d6e !important; 
        } 
 
        .cc3-profile { 
          border: 1.5px solid #7fc5c2 !important; 
          background: #ffffff !important; 
          color: #0D8182 !important; 
        } 
 
        .cc3-profile:hover { 
          background: #eef8f7 !important; 
        } 
 
        .cc3-btn-icon { 
          width: 16px !important; 
          height: 16px !important; 
          flex: 0 0 16px !important; 
        } 
 
        @media (min-width: 951px) and (max-width: 1199px) { 
          .cc3-grid { 
            grid-template-columns: repeat(3, minmax(0, 1fr)) !important; 
            gap: 18px !important; 
          } 
 
          .cc3-specialty { 
            font-size: 17px !important; 
          } 
 
          .cc3-name { 
            font-size: 17px !important; 
          } 
        } 
 
        @media (min-width: 651px) and (max-width: 950px) { 
          .cc3-grid { 
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important; 
            gap: 18px !important; 
          } 
        } 
 
        @media (max-width: 650px) { 
          .cc3-section { 
            padding: 52px 14px !important; 
          } 
 
          .cc3-grid { 
            grid-template-columns: 1fr !important; 
            gap: 18px !important; 
          } 
 
          .cc3-card { 
            width: min(100%, 410px) !important; 
            margin: 0 auto !important; 
            border-radius: 18px !important; 
          } 
 
          .cc3-media { 
            height: 198px !important; 
            min-height: 198px !important; 
          } 
 
          .cc3-media::before { 
            height: 48px !important; 
          } 
 
          .cc3-photo, 
          .cc3-photo-fallback { 
            width: 132px !important; 
            height: 132px !important; 
            min-height: 132px !important; 
            bottom: -52px !important; 
          } 
 
          .cc3-body { 
            padding: 74px 16px 16px !important; 
          } 
 
          .cc3-specialty { 
            top: 14px !important; 
            width: calc(100% - 24px) !important; 
            max-width: calc(100% - 24px) !important; 
            font-size: 18px !important; 
          } 
 
          .cc3-name { 
            font-size: 17px !important; 
            margin-bottom: 13px !important; 
          } 
 
          .cc3-name::after { 
            width: 52px !important; 
            margin-top: 8px !important; 
          } 
 
          .cc3-qual { 
            grid-template-columns: 40px minmax(0, 1fr) !important; 
            gap: 10px !important; 
            padding: 11px 12px !important; 
          } 
 
          .cc3-qual-icon { 
            width: 36px !important; 
            height: 36px !important; 
            flex-basis: 36px !important; 
          } 
 
          .cc3-qual p { 
            font-size: 13.5px !important; 
            line-height: 1.45 !important; 
          } 
 
          .cc3-experience { 
            padding: 8px 14px !important; 
            margin-bottom: 16px !important; 
          } 
 
          .cc3-experience strong { 
            font-size: 16px !important; 
          } 
 
          .cc3-actions { 
            gap: 9px !important; 
          } 
 
          .cc3-book, 
          .cc3-profile { 
            min-height: 44px !important; 
            font-size: 12px !important; 
          } 
        } 
 
        @media (max-width: 380px) { 
          .cc3-specialty { 
            font-size: 16.5px !important; 
          } 
 
          .cc3-name { 
            font-size: 16px !important; 
          } 
 
          .cc3-qual p { 
            font-size: 13px !important; 
          } 
 
          .cc3-actions { 
            grid-template-columns: 1fr !important; 
          } 
        } 
 
 
 
        /* ========================================================= 
           TRUE REFERENCE-2 CARD — STRUCTURAL FINAL OVERRIDE 
           specialty in white curved cap / name as main title 
           ========================================================= */ 
 
        .cc3-grid { 
          display: grid !important; 
          grid-template-columns: repeat(3, minmax(0, 1fr)) !important; 
          gap: 24px !important; 
          align-items: start !important; 
        } 
 
        .cc3-card { 
          position: relative !important; 
          display: flex !important; 
          flex-direction: column !important; 
          min-width: 0 !important; 
          min-height: 0 !important; 
          overflow: hidden !important; 
          border: 1px solid rgba(255,255,255,0.68) !important; 
          border-radius: 22px !important; 
          background: #ffffff !important; 
          box-shadow: 0 12px 30px rgba(4,52,51,0.16) !important; 
        } 
 
        .cc3-card:hover { 
          transform: translateY(-4px) !important; 
          box-shadow: 0 18px 40px rgba(4,52,51,0.21) !important; 
        } 
 
        /* Real white curved top cap */ 
        .cc3-specialty-cap { 
          position: relative !important; 
          z-index: 6 !important; 
          display: flex !important; 
          align-items: flex-start !important; 
          justify-content: center !important; 
          width: 100% !important; 
          height: 86px !important; 
          min-height: 86px !important; 
          padding: 18px 20px 0 !important; 
          overflow: hidden !important; 
          background: #ffffff !important; 
          border-top: 4px solid #D7B56D !important; 
        } 
 
        .cc3-specialty-cap::after { 
          content: "" !important; 
          position: absolute !important; 
          left: -10% !important; 
          right: -10% !important; 
          bottom: -38px !important; 
          height: 66px !important; 
          border-radius: 0 0 50% 50% / 0 0 100% 100% !important; 
          background: #0D8182 !important; 
          z-index: 1 !important; 
        } 
 
        .cc3-specialty { 
          position: relative !important; 
          inset: auto !important; 
          z-index: 3 !important; 
          transform: none !important; 
          display: block !important; 
          width: 100% !important; 
          max-width: 100% !important; 
          min-height: 0 !important; 
          margin: 0 !important; 
          padding: 0 !important; 
          border: 0 !important; 
          border-radius: 0 !important; 
          background: transparent !important; 
          box-shadow: none !important; 
          color: #0D8182 !important; 
          font-family: "DM Sans", Inter, Arial, sans-serif !important; 
          font-size: 22px !important; 
          font-weight: 800 !important; 
          line-height: 1.15 !important; 
          letter-spacing: -0.018em !important; 
          text-align: center !important; 
          text-transform: none !important; 
          white-space: normal !important; 
        } 
 
        .cc3-specialty::after { 
          display: none !important; 
          content: none !important; 
        } 
 
        /* Teal patterned portrait zone */ 
        .cc3-media { 
          position: relative !important; 
          z-index: 2 !important; 
          width: 100% !important; 
          height: 148px !important; 
          min-height: 148px !important; 
          margin: 0 !important; 
          overflow: visible !important; 
          border: 0 !important; 
          border-radius: 0 !important; 
          background: 
            radial-gradient(circle, rgba(255,255,255,0.085) 2.2px, transparent 2.5px) 0 0/24px 24px, 
            #0D8182 !important; 
        } 
 
        .cc3-media::before, 
        .cc3-media::after, 
        .cc3-card::before, 
        .cc3-card::after { 
          display: none !important; 
          content: none !important; 
        } 
 
        /* Portrait overlaps teal / white content boundary */ 
        .cc3-photo, 
        .cc3-photo-fallback { 
          position: absolute !important; 
          left: 50% !important; 
          bottom: -56px !important; 
          z-index: 8 !important; 
          width: 142px !important; 
          height: 142px !important; 
          min-height: 142px !important; 
          max-height: none !important; 
          transform: translateX(-50%) !important; 
          border: 5px solid #ffffff !important; 
          outline: 3px solid #D7B56D !important; 
          border-radius: 50% !important; 
          background: #edf7f6 !important; 
          box-shadow: 0 10px 24px rgba(5,70,68,0.20) !important; 
        } 
 
        .cc3-photo { 
          display: block !important; 
          object-fit: cover !important; 
          object-position: center 18% !important; 
        } 
 
        .cc3-photo-fallback { 
          display: flex !important; 
          align-items: center !important; 
          justify-content: center !important; 
        } 
 
        .cc3-photo-fallback span { 
          width: 100% !important; 
          height: 100% !important; 
          display: flex !important; 
          align-items: center !important; 
          justify-content: center !important; 
          border-radius: 50% !important; 
          background: #0D8182 !important; 
          color: #ffffff !important; 
          font-size: 30px !important; 
          font-weight: 800 !important; 
        } 
 
        .cc3-body { 
          position: relative !important; 
          z-index: 4 !important; 
          display: flex !important; 
          flex: 1 !important; 
          flex-direction: column !important; 
          align-items: start !important; 
          min-width: 0 !important; 
          padding: 74px 16px 14px !important; 
          background: #ffffff !important; 
          text-align: center !important; 
        } 
 
        /* Doctor name now occupies reference's large title position */ 
        .cc3-name { 
          display: block !important; 
          width: 100% !important; 
          margin: 0 0 18px !important; 
          padding: 0 !important; 
          color: #0D8182 !important; 
          font-family: "DM Sans", Inter, Arial, sans-serif !important; 
          font-size: 24px !important; 
          font-weight: 800 !important; 
          line-height: 1.18 !important; 
          letter-spacing: -0.02em !important; 
          text-align: center !important; 
        } 
 
        .cc3-name::after { 
          content: "" !important; 
          display: block !important; 
          width: 66px !important; 
          height: 4px !important; 
          margin: 11px auto 0 !important; 
          border-radius: 999px !important; 
          background: linear-gradient(90deg, #0D8182 0 70%, #D7B56D 70% 100%) !important; 
        } 
 
        /* qualification first, same as reference */ 
        .cc3-qual { 
          display: grid !important; 
          grid-template-columns: 48px minmax(0, 1fr) !important; 
          align-items: center !important; 
          gap: 12px !important; 
          width: 100% !important; 
          min-height: 0 !important; 
          margin: 0 0 14px !important; 
          padding: 10px 12px !important; 
          border: 1px solid #d3e5e2 !important; 
          border-radius: 14px !important; 
          background: #f8fbfb !important; 
          overflow: visible !important; 
          text-align: left !important; 
        } 
 
        .cc3-qual-icon { 
          display: inline-flex !important; 
          align-items: center !important; 
          justify-content: center !important; 
          width: 40px !important; 
          height: 40px !important; 
          flex: 0 0 40px !important; 
          border-radius: 50% !important; 
          background: #0D8182 !important; 
          color: #ffffff !important; 
        } 
 
        .cc3-qual-icon svg { 
          width: 22px !important; 
          height: 22px !important; 
          stroke-width: 2 !important; 
        } 
 
        .cc3-qual p { 
          display: block !important; 
          margin: 0 !important; 
          padding: 0 !important; 
          border: 0 !important; 
          color: #445955 !important; 
          font-family: "DM Sans", Inter, Arial, sans-serif !important; 
          font-size: 13.5px !important; 
          font-weight: 600 !important; 
          line-height: 1.42 !important; 
          text-align: left !important; 
          overflow: visible !important; 
          -webkit-line-clamp: unset !important; 
        } 
 
        /* experience below qualification */ 
        .cc3-experience { 
          display: inline-flex !important; 
          align-items: center !important; 
          justify-content: center !important; 
          gap: 10px !important; 
          width: fit-content !important; 
          max-width: 100% !important; 
          margin: 0 auto 14px !important; 
          padding: 8px 14px !important; 
          border: 1px solid rgba(215,181,109,0.52) !important; 
          border-radius: 999px !important; 
          background: linear-gradient(90deg, #fffaf0 0%, #fbf1dd 100%) !important; 
          color: #a97510 !important; 
        } 
 
        .cc3-exp-icon { 
          display: inline-flex !important; 
          align-items: center !important; 
          justify-content: center !important; 
          width: 32px !important; 
          height: 32px !important; 
          flex: 0 0 32px !important; 
          border: 1.5px solid #D7B56D !important; 
          border-radius: 50% !important; 
          background: #ffffff !important; 
          color: #b98516 !important; 
        } 
 
        .cc3-exp-icon svg { 
          width: 18px !important; 
          height: 18px !important; 
          stroke-width: 2 !important; 
        } 
 
        .cc3-experience strong { 
          color: #a97510 !important; 
          font-family: "DM Sans", Inter, Arial, sans-serif !important; 
          font-size: 18px !important; 
          font-weight: 800 !important; 
          line-height: 1.2 !important; 
          white-space: nowrap !important; 
        } 
 
        .cc3-actions-wrap { 
          width: 100% !important; 
          margin-top: 0 !important; 
        } 
 
        .cc3-actions { 
          display: grid !important; 
          grid-template-columns: 1fr 1fr !important; 
          gap: 10px !important; 
          width: 100% !important; 
          margin-top: 0 !important; 
        } 
 
        .cc3-actions.single { 
          grid-template-columns: 1fr !important; 
        } 
 
        .cc3-book, 
        .cc3-profile { 
          display: inline-flex !important; 
          align-items: center !important; 
          justify-content: center !important; 
          gap: 8px !important; 
          width: 100% !important; 
          min-height: 44px !important; 
          margin: 0 !important; 
          padding: 0 10px !important; 
          border-radius: 9px !important; 
          font-family: "DM Sans", Inter, Arial, sans-serif !important; 
          font-size: 12.5px !important; 
          font-weight: 800 !important; 
          line-height: 1.15 !important; 
          text-decoration: none !important; 
          white-space: nowrap !important; 
        } 
 
        .cc3-book { 
          border: 1.5px solid #0D8182 !important; 
          background: #0D8182 !important; 
          color: #ffffff !important; 
        } 
 
        .cc3-book:hover { 
          background: #086d6e !important; 
          border-color: #086d6e !important; 
        } 
 
        .cc3-profile { 
          border: 1.5px solid #78c1be !important; 
          background: #ffffff !important; 
          color: #0D8182 !important; 
        } 
 
        .cc3-profile:hover { 
          background: #eef8f7 !important; 
        } 
 
        .cc3-btn-icon { 
          width: 17px !important; 
          height: 17px !important; 
          flex: 0 0 17px !important; 
        } 
 
        @media (min-width: 951px) and (max-width: 1199px) { 
          .cc3-grid { 
            grid-template-columns: repeat(3, minmax(0, 1fr)) !important; 
            gap: 18px !important; 
          } 
          .cc3-specialty { font-size: 20px !important; } 
          .cc3-name { font-size: 22px !important; } 
          .cc3-qual p { font-size: 13.5px !important; } 
        } 
 
        @media (min-width: 651px) and (max-width: 950px) { 
          .cc3-grid { 
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important; 
            gap: 18px !important; 
          } 
        } 
 
        @media (max-width: 650px) { 
          .cc3-section { padding: 52px 14px !important; } 
          .cc3-grid { grid-template-columns: 1fr !important; gap: 18px !important; } 
          .cc3-card { width: min(100%, 410px) !important; margin: 0 auto !important; border-radius: 20px !important; } 
          .cc3-specialty-cap { height: 76px !important; min-height: 76px !important; padding-top: 16px !important; } 
          .cc3-specialty-cap::after { bottom: -35px !important; height: 60px !important; } 
          .cc3-specialty { font-size: 19px !important; } 
          .cc3-media { height: 132px !important; min-height: 132px !important; } 
          .cc3-photo,.cc3-photo-fallback { width: 128px !important; height: 128px !important; min-height: 128px !important; bottom: -50px !important; } 
          .cc3-body { padding: 66px 14px 14px !important; } 
          .cc3-name { font-size: 21px !important; margin-bottom: 16px !important; } 
          .cc3-qual { grid-template-columns: 38px minmax(0,1fr) !important; gap: 9px !important; padding: 10px !important; } 
          .cc3-qual-icon { width: 34px !important; height: 34px !important; flex-basis: 34px !important; } 
          .cc3-qual p { font-size: 13.5px !important; } 
          .cc3-experience { padding: 8px 12px !important; } 
          .cc3-experience strong { font-size: 16px !important; } 
          .cc3-actions { gap: 9px !important; } 
          .cc3-book,.cc3-profile { min-height: 42px !important; font-size: 11.5px !important; } 
        } 
 
        @media (max-width: 380px) { 
          .cc3-specialty { font-size: 17.5px !important; } 
          .cc3-name { font-size: 19px !important; } 
          .cc3-qual p { font-size: 13px !important; } 
          .cc3-actions { grid-template-columns: 1fr !important; } 
        } 
 
 
 
        /* ========================================================= 
           FINAL PHOTO VISIBILITY + COMPACT CARD FIX 
           Keep circular portrait fully above white content layer 
           ========================================================= */ 
 
        .cc3-media { 
          position: relative !important; 
          z-index: 5 !important; 
          overflow: visible !important; 
          height: 138px !important; 
          min-height: 138px !important; 
        } 
 
        .cc3-photo, 
        .cc3-photo-fallback { 
          z-index: 20 !important; 
          width: 138px !important; 
          height: 138px !important; 
          min-height: 138px !important; 
          bottom: -54px !important; 
          object-position: center 16% !important; 
        } 
 
        .cc3-body { 
          position: relative !important; 
          z-index: 2 !important; 
          padding: 68px 14px 14px !important; 
        } 
 
        .cc3-name { 
          margin-bottom: 12px !important; 
        } 
 
        .cc3-qual { 
          min-height: 0 !important; 
          margin-bottom: 12px !important; 
          padding: 9px 11px !important; 
          border-radius: 12px !important; 
        } 
 
        .cc3-qual-icon { 
          width: 34px !important; 
          height: 34px !important; 
          flex-basis: 34px !important; 
        } 
 
        .cc3-qual-icon svg { 
          width: 17px !important; 
          height: 17px !important; 
        } 
 
        .cc3-qual p { 
          font-size: 13px !important; 
          line-height: 1.4 !important; 
        } 
 
        .cc3-experience { 
          margin-bottom: 12px !important; 
          padding: 7px 12px !important; 
        } 
 
        .cc3-exp-icon { 
          width: 30px !important; 
          height: 30px !important; 
          flex-basis: 30px !important; 
        } 
 
        .cc3-exp-icon svg { 
          width: 16px !important; 
          height: 16px !important; 
        } 
 
        .cc3-experience strong { 
          font-size: 16px !important; 
        } 
 
        .cc3-book, 
        .cc3-profile { 
          min-height: 41px !important; 
          font-size: 11.5px !important; 
        } 
 
        @media (max-width: 650px) { 
          .cc3-media { 
            z-index: 5 !important; 
            height: 126px !important; 
            min-height: 126px !important; 
          } 
 
          .cc3-photo, 
          .cc3-photo-fallback { 
            z-index: 20 !important; 
            width: 124px !important; 
            height: 124px !important; 
            min-height: 124px !important; 
            bottom: -48px !important; 
          } 
 
          .cc3-body { 
            z-index: 2 !important; 
            padding: 60px 13px 13px !important; 
          } 
 
          .cc3-name { 
            margin-bottom: 11px !important; 
          } 
 
          .cc3-qual { 
            grid-template-columns: 34px minmax(0, 1fr) !important; 
            gap: 8px !important; 
            padding: 8px 9px !important; 
            margin-bottom: 10px !important; 
          } 
 
          .cc3-qual-icon { 
            width: 32px !important; 
            height: 32px !important; 
            flex-basis: 32px !important; 
          } 
 
          .cc3-qual p { 
            font-size: 12.75px !important; 
            line-height: 1.38 !important; 
          } 
 
          .cc3-experience { 
            margin-bottom: 10px !important; 
            padding: 7px 11px !important; 
          } 
 
          .cc3-experience strong { 
            font-size: 15.5px !important; 
          } 
 
          .cc3-book, 
          .cc3-profile { 
            min-height: 40px !important; 
            font-size: 11.25px !important; 
          } 
        } 
 
 
 
        /* ========================================================= 
           LARGER QUALIFICATION TEXT — FINAL OVERRIDE 
           ========================================================= */ 
 
        .cc3-qual { 
          grid-template-columns: 42px minmax(0, 1fr) !important; 
          gap: 11px !important; 
          padding: 11px 13px !important; 
        } 
 
        .cc3-qual-icon { 
          width: 38px !important; 
          height: 38px !important; 
          flex-basis: 38px !important; 
        } 
 
        .cc3-qual-icon svg { 
          width: 20px !important; 
          height: 20px !important; 
        } 
 
        .cc3-qual p { 
          font-size: 15.5px !important; 
          line-height: 1.48 !important; 
          font-weight: 600 !important; 
        } 
 
        @media (max-width: 650px) { 
          .cc3-qual { 
            grid-template-columns: 38px minmax(0, 1fr) !important; 
            gap: 9px !important; 
            padding: 10px 11px !important; 
          } 
 
          .cc3-qual-icon { 
            width: 34px !important; 
            height: 34px !important; 
            flex-basis: 34px !important; 
          } 
 
          .cc3-qual-icon svg { 
            width: 18px !important; 
            height: 18px !important; 
          } 
 
          .cc3-qual p { 
            font-size: 14.5px !important; 
            line-height: 1.44 !important; 
          } 
        } 
 
        @media (max-width: 380px) { 
          .cc3-qual p { 
            font-size: 14px !important; 
          } 
        } 
 
 
 
        /* ========================================================= 
           EXACT TOP WHITE CURVE — MATCH REFERENCE 
           White top area with curved lower edge dipping at center 
           ========================================================= */ 
 
        .cc3-card { 
          overflow: hidden !important; 
        } 
 
        .cc3-specialty-cap { 
          position: relative !important; 
          z-index: 7 !important; 
          display: flex !important; 
          align-items: center !important; 
          justify-content: center !important; 
          width: 100% !important; 
          height: 84px !important; 
          min-height: 84px !important; 
          padding: 0 20px 10px !important; 
          overflow: visible !important; 
          background: #ffffff !important; 
          border-top: 4px solid #D7B56D !important; 
        } 
 
        .cc3-specialty-cap::after { 
          content: "" !important; 
          position: absolute !important; 
          left: -7% !important; 
          right: -7% !important; 
          bottom: -30px !important; 
          height: 60px !important; 
          background: #ffffff !important; 
          border-radius: 0 0 50% 50% / 0 0 100% 100% !important; 
          z-index: 1 !important; 
          pointer-events: none !important; 
        } 
 
        .cc3-specialty { 
          position: relative !important; 
          z-index: 3 !important; 
          font-size: 24px !important; 
          line-height: 1.18 !important; 
          text-align: center !important; 
        } 
 
        .cc3-media { 
          position: relative !important; 
          z-index: 2 !important; 
          height: 148px !important; 
          min-height: 148px !important; 
          margin-top: 0 !important; 
          overflow: visible !important; 
          background: 
            radial-gradient(circle, rgba(255,255,255,0.085) 2.2px, transparent 2.5px) 0 0/24px 24px, 
            #0D8182 !important; 
        } 
 
        .cc3-photo, 
        .cc3-photo-fallback { 
          bottom: -56px !important; 
          z-index: 8 !important; 
        } 
 
        .cc3-body { 
          position: relative !important; 
          z-index: 4 !important; 
          padding-top: 74px !important; 
        } 
 
        @media (max-width: 650px) { 
          .cc3-specialty-cap { 
            height: 76px !important; 
            min-height: 76px !important; 
            align-items: center !important; 
            padding: 0 16px 8px !important; 
          } 
 
          .cc3-specialty-cap::after { 
            left: -8% !important; 
            right: -8% !important; 
            bottom: -26px !important; 
            height: 52px !important; 
          } 
 
          .cc3-specialty { 
            font-size: 22px !important; 
            line-height: 1.18 !important; 
          } 
 
          .cc3-media { 
            height: 140px !important; 
            min-height: 140px !important; 
          } 
 
          .cc3-photo, 
          .cc3-photo-fallback { 
            bottom: -52px !important; 
          } 
 
          .cc3-body { 
            padding-top: 70px !important; 
          } 
        } 
 
        @media (max-width: 380px) { 
          .cc3-specialty { 
            font-size: 18px !important; 
          } 
 
          .cc3-specialty-cap::after { 
            bottom: -24px !important; 
            height: 48px !important; 
          } 
        } 
 
 
 
        /* ========================================================= 
           FINAL PHOTO LAYER FIX 
           Keep full circular portrait visible over white content 
           ========================================================= */ 
 
        .cc3-specialty-cap { 
          z-index: 7 !important; 
        } 
 
        .cc3-media { 
          position: relative !important; 
          z-index: 5 !important; 
          overflow: visible !important; 
        } 
 
        .cc3-photo, 
        .cc3-photo-fallback { 
          position: absolute !important; 
          z-index: 12 !important; 
          bottom: -56px !important; 
          overflow: hidden !important; 
        } 
 
        .cc3-body { 
          position: relative !important; 
          z-index: 3 !important; 
          padding-top: 74px !important; 
        } 
 
        /* prevent any older rules from clipping the portrait */ 
        .cc3-card { 
          overflow: hidden !important; 
        } 
 
        @media (max-width: 650px) { 
          .cc3-media { 
            z-index: 5 !important; 
            overflow: visible !important; 
          } 
 
          .cc3-photo, 
          .cc3-photo-fallback { 
            z-index: 12 !important; 
            bottom: -52px !important; 
          } 
 
          .cc3-body { 
            z-index: 3 !important; 
            padding-top: 70px !important; 
          } 
        } 
 
 
        /* ========================================================= 
           CLIENT-APPROVED HORIZONTAL DOCTOR CARD 
           Feedback applied: 
           - rectangular doctor image on the left 
           - speciality first, doctor name second 
           - experience in black 
           - "See full profile" is a text action, not a filled button 
           - only "Book appointment" remains as the large filled CTA 
           ========================================================= */ 
 
        .cc3-grid { 
          grid-template-columns: repeat(2, minmax(0, 1fr)) !important; 
          gap: 24px !important; 
          align-items: start !important; 
        } 
 
        .cc3-card { 
          display: grid !important; 
          grid-template-columns: 34% minmax(0, 66%) !important; 
          grid-template-rows: auto 1fr !important; 
          min-height: 270px !important; 
          overflow: hidden !important; 
          border: 1px solid rgba(255,255,255,.72) !important; 
          border-radius: 14px !important; 
          background: #ffffff !important; 
          box-shadow: 0 12px 28px rgba(4,52,51,.16) !important; 
        } 
 
        .cc3-card:hover { 
          transform: translateY(-3px) !important; 
          box-shadow: 0 18px 34px rgba(4,52,51,.20) !important; 
        } 
 
        .cc3-specialty-cap { 
          grid-column: 2 !important; 
          grid-row: 1 !important; 
          position: relative !important; 
          z-index: 2 !important; 
          display: block !important; 
          width: 100% !important; 
          height: auto !important; 
          min-height: 0 !important; 
          padding: 24px 24px 0 !important; 
          overflow: visible !important; 
          border: 0 !important; 
          background: #ffffff !important; 
        } 
 
        .cc3-specialty-cap::after { 
          display: none !important; 
          content: none !important; 
        } 
 
        .cc3-specialty { 
          display: block !important; 
          width: fit-content !important; 
          max-width: 100% !important; 
          margin: 0 !important; 
          padding: 0 0 13px !important; 
          border: 0 !important; 
          border-bottom: 3px solid #D7B56D !important; 
          border-radius: 0 !important; 
          background: transparent !important; 
          color: #0D8182 !important; 
          box-shadow: none !important; 
          font-family: "DM Sans", Inter, Arial, sans-serif !important; 
          font-size: 25px !important; 
          font-weight: 800 !important; 
          line-height: 1.16 !important; 
          letter-spacing: -.02em !important; 
          text-align: left !important; 
          white-space: normal !important; 
        } 
 
        .cc3-specialty::after { 
          display: none !important; 
          content: none !important; 
        } 
 
        .cc3-media { 
          grid-column: 1 !important; 
          grid-row: 1 / span 2 !important; 
          position: relative !important; 
          z-index: 1 !important; 
          width: 100% !important; 
          height: 100% !important; 
          min-height: 270px !important; 
          margin: 0 !important; 
          overflow: hidden !important; 
          border: 0 !important; 
          border-radius: 0 !important; 
          background: linear-gradient(180deg, #d7efed 0%, #edf7f6 100%) !important; 
        } 
 
        .cc3-media::before, 
        .cc3-media::after, 
        .cc3-card::before, 
        .cc3-card::after { 
          display: none !important; 
          content: none !important; 
        } 
 
        .cc3-photo, 
        .cc3-photo-fallback { 
          position: static !important; 
          inset: auto !important; 
          transform: none !important; 
          width: 100% !important; 
          height: 100% !important; 
          min-height: 270px !important; 
          max-height: none !important; 
          border: 0 !important; 
          outline: 0 !important; 
          border-radius: 0 !important; 
          box-shadow: none !important; 
        } 
 
        .cc3-photo { 
          display: block !important; 
          object-fit: cover !important; 
          object-position: center top !important; 
        } 
 
        .cc3-photo-fallback { 
          display: flex !important; 
          align-items: center !important; 
          justify-content: center !important; 
          background: linear-gradient(180deg, #d7efed 0%, #edf7f6 100%) !important; 
        } 
 
        .cc3-photo-fallback span { 
          width: 76px !important; 
          height: 76px !important; 
          display: flex !important; 
          align-items: center !important; 
          justify-content: center !important; 
          border-radius: 50% !important; 
          background: #0D8182 !important; 
          color: #ffffff !important; 
          font-size: 24px !important; 
          font-weight: 800 !important; 
        } 
 
        .cc3-body { 
          grid-column: 2 !important; 
          grid-row: 2 !important; 
          position: relative !important; 
          z-index: 2 !important; 
          display: flex !important; 
          flex-direction: column !important; 
          align-items: start !important; 
          min-width: 0 !important; 
          padding: 9px 24px 24px !important; 
          background: #ffffff !important; 
          text-align: left !important; 
        } 
 
        .cc3-name { 
          width: 100% !important; 
          margin: 0 0 12px !important; 
          padding: 0 !important; 
          color: #173E39 !important; 
          font-family: "DM Sans", Inter, Arial, sans-serif !important; 
          font-size: 20px !important; 
          font-weight: 800 !important; 
          line-height: 1.25 !important; 
          letter-spacing: 0 !important; 
          text-align: left !important; 
        } 
 
        .cc3-name::after { 
          display: none !important; 
          content: none !important; 
        } 
 
        .cc3-qual { 
          display: block !important; 
          width: 100% !important; 
          min-height: 0 !important; 
          margin: 0 0 12px !important; 
          padding: 12px 14px !important; 
          overflow: visible !important; 
          border: 1px solid #dceae8 !important; 
          border-left: 4px solid #0D8182 !important; 
          border-radius: 10px !important; 
          background: #f6faf9 !important; 
          text-align: left !important; 
        } 
 
        .cc3-qual-icon { 
          display: none !important; 
        } 
 
        .cc3-qual p { 
          display: block !important; 
          margin: 0 !important; 
          padding: 0 !important; 
          color: #445955 !important; 
          font-family: "DM Sans", Inter, Arial, sans-serif !important; 
          font-size: 15px !important; 
          font-weight: 600 !important; 
          line-height: 1.48 !important; 
          text-align: left !important; 
          overflow: visible !important; 
          -webkit-line-clamp: unset !important; 
        } 
 
        .cc3-experience { 
          display: block !important; 
          width: auto !important; 
          max-width: 100% !important; 
          margin: 0 0 10px !important; 
          padding: 0 !important; 
          border: 0 !important; 
          border-radius: 0 !important; 
          background: transparent !important; 
          text-align: left !important; 
        } 
 
        .cc3-exp-icon { 
          display: none !important; 
        } 
 
        .cc3-experience strong { 
          color: #111111 !important; 
          font-family: "DM Sans", Inter, Arial, sans-serif !important; 
          font-size: 16px !important; 
          font-weight: 800 !important; 
          line-height: 1.35 !important; 
          white-space: normal !important; 
        } 
 
        .cc3-actions-wrap { 
          width: 100% !important; 
          margin-top: 0 !important; 
          text-align: left !important; 
        } 
 
        .cc3-actions { 
          display: block !important; 
        } 
 
        .cc3-profile { 
          display: inline-flex !important; 
          align-items: center !important; 
          justify-content: flex-start !important; 
          gap: 9px !important; 
          width: fit-content !important; 
          min-height: 0 !important; 
          margin: 0 !important; 
          padding: 0 0 4px !important; 
          border: 0 !important; 
          border-bottom: 1.5px solid #0D8182 !important; 
          border-radius: 0 !important; 
          background: transparent !important; 
          color: #0D8182 !important; 
          box-shadow: none !important; 
          cursor: pointer !important; 
          font-family: "DM Sans", Inter, Arial, sans-serif !important; 
          font-size: 15px !important; 
          font-weight: 800 !important; 
          line-height: 1.25 !important; 
          text-decoration: none !important; 
        } 
 
        .cc3-profile:hover { 
          background: transparent !important; 
          color: #086d6e !important; 
          border-bottom-color: #086d6e !important; 
        } 
 
        .cc3-profile-arrow { 
          font-size: 17px !important; 
          line-height: 1 !important; 
        } 
 
        .cc3-book, 
        .cc3-btn-icon { 
          display: none !important; 
        } 
 
        .cc3-bottom { 
          display: flex !important; 
          justify-content: center !important; 
          margin-top: 34px !important; 
        } 
 
        .cc3-view-all { 
          display: inline-flex !important; 
          align-items: center !important; 
          justify-content: center !important; 
          gap: 11px !important; 
          width: min(100%, 430px) !important; 
          min-height: 56px !important; 
          padding: 0 28px !important; 
          border: 0 !important; 
          border-radius: 999px !important; 
          background: #D7B56D !important; 
          color: #0D8182 !important; 
          box-shadow: 0 9px 20px rgba(65,48,13,.12) !important; 
          cursor: pointer !important; 
          font-family: "DM Sans", Inter, Arial, sans-serif !important; 
          font-size: 16px !important; 
          font-weight: 800 !important; 
          letter-spacing: .01em !important; 
          text-decoration: none !important; 
        } 
 
        .cc3-view-all:hover { 
          background: #e3c985 !important; 
          color: #086d6e !important; 
        } 
 
        .cc3-bottom-icon { 
          width: 19px !important; 
          height: 19px !important; 
          flex: 0 0 19px !important; 
        } 
 
        @media (min-width: 651px) and (max-width: 950px) { 
          .cc3-grid { 
            grid-template-columns: 1fr !important; 
          } 
 
          .cc3-card { 
            width: min(100%, 720px) !important; 
            margin: 0 auto !important; 
          } 
        } 
 
        @media (max-width: 650px) { 
          .cc3-grid { 
            grid-template-columns: 1fr !important; 
            gap: 18px !important; 
          } 
 
          .cc3-card { 
            grid-template-columns: 36% minmax(0, 64%) !important; 
            width: 100% !important; 
            min-height: 252px !important; 
            margin: 0 !important; 
            border-radius: 12px !important; 
          } 
 
          .cc3-specialty-cap { 
            padding: 18px 16px 0 !important; 
          } 
 
          .cc3-specialty { 
            padding-bottom: 9px !important; 
            font-size: 20px !important; 
          } 
 
          .cc3-media { 
            min-height: 252px !important; 
          } 
 
          .cc3-photo, 
          .cc3-photo-fallback { 
            min-height: 252px !important; 
          } 
 
          .cc3-body { 
            padding: 8px 16px 18px !important; 
          } 
 
          .cc3-name { 
            margin-bottom: 12px !important; 
            font-size: 17px !important; 
          } 
 
          .cc3-qual { 
            margin-bottom: 12px !important; 
            padding: 10px 11px !important; 
          } 
 
          .cc3-qual p { 
            font-size: 13.5px !important; 
            line-height: 1.42 !important; 
          } 
 
          .cc3-experience { 
            margin-bottom: 12px !important; 
          } 
 
          .cc3-experience strong { 
            font-size: 14px !important; 
          } 
 
          .cc3-profile { 
            font-size: 13.5px !important; 
          } 
 
          .cc3-view-all { 
            width: 100% !important; 
            min-height: 54px !important; 
            font-size: 15px !important; 
          } 
        } 
 
        @media (max-width: 390px) { 
          .cc3-card { 
            grid-template-columns: 35% minmax(0, 65%) !important; 
          } 
 
          .cc3-specialty-cap { 
            padding-left: 13px !important; 
            padding-right: 13px !important; 
          } 
 
          .cc3-body { 
            padding-left: 13px !important; 
            padding-right: 13px !important; 
          } 
 
          .cc3-specialty { 
            font-size: 18.5px !important; 
          } 
 
          .cc3-name { 
            font-size: 16px !important; 
          } 
 
          .cc3-qual p { 
            font-size: 12.75px !important; 
          } 
        } 
 
 
        /* Compact-card safeguard: avoid unused vertical real estate */ 
        .cc3-grid { align-items: start !important; } 
        .cc3-card { min-height: 0 !important; } 
        .cc3-media, .cc3-photo, .cc3-photo-fallback { min-height: 270px !important; } 
        .cc3-actions-wrap { margin-top: 0 !important; } 
 
        @media (max-width: 650px) { 
          .cc3-card { min-height: 0 !important; } 
          .cc3-media, .cc3-photo, .cc3-photo-fallback { min-height: 248px !important; } 
        } 
 
 
        /* ========================================================= 
           FINAL MOBILE TYPOGRAPHY BOOST 
           Especially improves readability of experience text. 
           ========================================================= */ 
        @media (max-width: 650px) { 
          .cc3-specialty { 
            font-size: 22px !important; 
            line-height: 1.2 !important; 
          } 
 
          .cc3-name { 
            font-size: 19px !important; 
            line-height: 1.3 !important; 
          } 
 
          .cc3-qual, 
          .cc3-qual p { 
            font-size: 15px !important; 
            line-height: 1.5 !important; 
          } 
 
          .cc3-experience, 
          .cc3-experience strong { 
            color: #111111 !important; 
            font-size: 20px !important; 
            font-weight: 800 !important; 
            line-height: 1.3 !important; 
          } 
 
          .cc3-profile { 
            font-size: 15px !important; 
            font-weight: 800 !important; 
          } 
 
          .cc3-filter { 
            font-size: 15px !important; 
          } 
 
          .cc3-count { 
            font-size: 14px !important; 
          } 
 
          .cc3-view-all { 
            font-size: 16px !important; 
          } 
        } 
 
        @media (max-width: 390px) { 
          .cc3-specialty { 
            font-size: 21px !important; 
          } 
 
          .cc3-name { 
            font-size: 18px !important; 
          } 
 
          .cc3-qual, 
          .cc3-qual p { 
            font-size: 14.5px !important; 
          } 
 
          .cc3-experience, 
          .cc3-experience strong { 
            font-size: 19px !important; 
          } 
 
          .cc3-profile { 
            font-size: 14.5px !important; 
          } 
        } 
 
 
        /* ========================================================= 
           FINAL EXPERIENCE POSITION + SIZE 
           Experience sits directly below doctor name. 
           It is intentionally one step smaller than the name. 
           ========================================================= */ 
        .cc3-name { 
          margin-bottom: 5px !important; 
        } 
 
        .cc3-experience { 
          margin: 0 0 14px !important; 
          padding: 0 !important; 
          color: #111111 !important; 
        } 
 
        .cc3-experience strong { 
          color: #111111 !important; 
          font-size: 18px !important; 
          font-weight: 800 !important; 
          line-height: 1.3 !important; 
        } 
 
        @media (max-width: 650px) { 
          .cc3-name { 
            margin-bottom: 4px !important; 
          } 
 
          .cc3-experience { 
            margin-bottom: 12px !important; 
          } 
 
          .cc3-experience strong { 
            font-size: 17px !important; 
          } 
        } 
 
        @media (max-width: 390px) { 
          .cc3-experience strong { 
            font-size: 16px !important; 
          } 
        } 
 
 
        /* ========================================================= 
           FINAL NAME + EXPERIENCE COLORS 
           ========================================================= */ 
        .cc3-name { 
          color: #173E39 !important; 
        } 

        .cc3-experience, 
        .cc3-experience strong { 
          color: #0D8182 !important; 
        } 

        @media (max-width: 650px) { 
          .cc3-name { 
            color: #173E39 !important; 
          } 

          .cc3-experience, 
          .cc3-experience strong { 
            color: #0D8182 !important; 
          }
        } 
 
 
        /* ========================================================= 
           FINAL EXPERIENCE FONT WEIGHT 
           Keep the experience readable but not bold. 
           ========================================================= */ 
        .cc3-experience, 
        .cc3-experience strong { 
          font-weight: 500 !important; 
        } 
 
        @media (max-width: 650px) { 
          .cc3-experience, 
          .cc3-experience strong { 
            font-weight: 500 !important; 
          } 
        } 
 
 
        /* ========================================================= 
           FINAL SECTION HEADING CONSISTENCY 
           Match the typography language used by "Our Specialities". 
           ========================================================= */ 
        .cc3-title { 
          font-family: "DM Serif Display", "Playfair Display", Georgia, serif !important; 
          font-size: clamp(40px, 4.6vw, 60px) !important; 
          font-weight: 400 !important; 
          line-height: 1.02 !important; 
          letter-spacing: -0.02em !important; 
        } 
 
        .cc3-kicker { 
          font-family: "DM Sans", Inter, Arial, sans-serif !important; 
          font-size: 12px !important; 
          font-weight: 800 !important; 
          line-height: 1.3 !important; 
          letter-spacing: 1.7px !important; 
          text-transform: uppercase !important; 
        } 
 
        @media (max-width: 650px) { 
          .cc3-title { 
            font-family: "DM Serif Display", "Playfair Display", Georgia, serif !important; 
            font-size: 36px !important; 
            font-weight: 400 !important; 
            line-height: 1.04 !important; 
            letter-spacing: -0.02em !important; 
          } 
 
          .cc3-kicker { 
            font-size: 11px !important; 
            letter-spacing: 1.2px !important; 
          } 
        } 
 
 
        /* ========================================================= 
           DOCTOR NAME SEARCH 
           ========================================================= */ 
        .cc3-search-row { 
          display: flex !important; 
          justify-content: flex-end !important; 
          margin: 0 0 18px !important; 
        } 
 
        .cc3-search-box { 
          width: min(420px, 100%) !important; 
          min-height: 48px !important; 
          display: flex !important; 
          align-items: center !important; 
          gap: 10px !important; 
          padding: 0 14px !important; 
          border: 1px solid rgba(255,255,255,.34) !important; 
          border-radius: 999px !important; 
          background: rgba(255,255,255,.97) !important; 
          box-shadow: 0 9px 20px rgba(5,58,56,.13) !important; 
        } 
 
        .cc3-search-wrap {
          position: relative !important;
          width: min(420px, 100%) !important;
        }

        .cc3-search-box { width: 100% !important; }

        .cc3-autocomplete {
          position: absolute !important;
          top: calc(100% + 8px) !important;
          left: 0 !important;
          right: 0 !important;
          z-index: 30 !important;
          overflow: hidden !important;
          border: 1px solid #DCEBE7 !important;
          border-radius: 12px !important;
          background: #ffffff !important;
          box-shadow: 0 18px 42px rgba(15,43,39,.18) !important;
        }

        .cc3-autocomplete-item {
          width: 100% !important;
          display: flex !important;
          align-items: center !important;
          justify-content: space-between !important;
          gap: 14px !important;
          padding: 12px 14px !important;
          border: 0 !important;
          border-bottom: 1px solid #EEF4F2 !important;
          background: #ffffff !important;
          color: #173E39 !important;
          cursor: pointer !important;
          text-align: left !important;
          font-family: "DM Sans", Inter, Arial, sans-serif !important;
        }

        .cc3-autocomplete-item:last-child { border-bottom: 0 !important; }
        .cc3-autocomplete-item:hover,
        .cc3-autocomplete-item:focus-visible {
          background: #EEF8F7 !important;
          outline: none !important;
        }

        .cc3-autocomplete-item strong {
          font-size: 14px !important;
          font-weight: 700 !important;
          line-height: 1.35 !important;
        }

        .cc3-autocomplete-item span {
          flex-shrink: 0 !important;
          color: #7A5914 !important;
          font-size: 11px !important;
          font-weight: 700 !important;
          text-transform: uppercase !important;
          letter-spacing: .04em !important;
        }

        .cc3-search-note {
          margin-top: 7px !important;
          padding-left: 16px !important;
          color: rgba(255,255,255,.76) !important;
          font-size: 12px !important;
          line-height: 1.4 !important;
        }

        .cc3-search-icon { 
          width: 20px !important; 
          height: 20px !important; 
          flex: 0 0 20px !important; 
          color: #0D8182 !important; 
        } 
 
        .cc3-search-box input { 
          width: 100% !important; 
          min-width: 0 !important; 
          border: 0 !important; 
          outline: 0 !important; 
          background: transparent !important; 
          color: #173E39 !important; 
          font-family: "DM Sans", Inter, Arial, sans-serif !important; 
          font-size: 15px !important; 
          font-weight: 500 !important; 
        } 
 
        .cc3-search-box input::placeholder { 
          color: #68827E !important; 
          opacity: 1 !important; 
        } 
 
        .cc3-search-box input::-webkit-search-cancel-button { 
          display: none !important; 
        } 
 
        .cc3-search-clear { 
          width: 30px !important; 
          height: 30px !important; 
          flex: 0 0 30px !important; 
          display: grid !important; 
          place-items: center !important; 
          padding: 0 !important; 
          border: 0 !important; 
          border-radius: 50% !important; 
          background: #EAF6F4 !important; 
          color: #0D8182 !important; 
          cursor: pointer !important; 
        } 
 
        .cc3-search-clear svg { 
          width: 16px !important; 
          height: 16px !important; 
        } 
 
        .cc3-empty-state { 
          width: 100% !important; 
          padding: 34px 20px !important; 
          border: 1px solid rgba(255,255,255,.25) !important; 
          border-radius: 12px !important; 
          color: #ffffff !important; 
          background: rgba(255,255,255,.08) !important; 
          font-family: "DM Sans", Inter, Arial, sans-serif !important; 
          font-size: 16px !important; 
          font-weight: 500 !important; 
          text-align: center !important; 
        } 
 
        @media (max-width: 650px) { 
          .cc3-search-row { 
            justify-content: stretch !important; 
            margin-bottom: 14px !important; 
          } 
 
          .cc3-search-box { 
            width: 100% !important; 
            min-height: 50px !important; 
            border-radius: 10px !important; 
          } 
 
          .cc3-search-box input { 
            font-size: 16px !important; 
          } 
        } 

        /* =========================================================
           FINAL MOBILE SWIPE FIX
           - Swipe LEFT on a doctor card -> next doctor
           - Swipe RIGHT on a doctor card -> previous doctor
           - Vertical finger movement still scrolls the page normally
           - Carousel arrows are hidden on phones
           - Filter row remains independently horizontally scrollable
           ========================================================= */

        @media (max-width: 650px) {
          .cc3-arrows {
            display: none !important;
          }

          /*
             pan-y is intentional:
             the browser keeps native vertical page scrolling,
             while our React touch handlers detect horizontal swipes.
          */
          .cc3-carousel,
          .cc3-grid,
          .cc3-card,
          .cc3-media,
          .cc3-photo,
          .cc3-photo-fallback,
          .cc3-body,
          .cc3-specialty-cap,
          .cc3-actions-wrap {
            touch-action: pan-y !important;
          }

          .cc3-carousel {
            overflow: hidden !important;
            overscroll-behavior-x: contain;
          }

          .cc3-card {
            -webkit-user-select: none !important;
            user-select: none !important;
          }

          /* Speciality filters keep their own native left/right scrolling. */
          .cc3-filter-row {
            touch-action: pan-x !important;
            -webkit-overflow-scrolling: touch;
          }

          /* Avoid sticky hover movement on touch devices. */
          .cc3-card:hover {
            transform: none !important;
          }
        }
 


        /* =========================================================
           PREMIUM DEPARTMENT DROPDOWN
           ========================================================= */
        .cc3-department-filter {
          width: min(380px, 100%);
          display: flex;
          flex-direction: column;
          gap: 8px;
          flex-shrink: 0;
        }

        .cc3-department-filter label {
          color: rgba(255,255,255,0.82);
          font-family: "DM Sans", Inter, Arial, sans-serif;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }

        .cc3-department-select-wrap {
          position: relative;
          width: 100%;
          min-height: 54px;
          border-radius: 14px;
          background: rgba(255,255,255,0.96);
          border: 1px solid rgba(255,255,255,0.42);
          box-shadow:
            0 10px 26px rgba(0,0,0,0.12),
            inset 0 1px 0 rgba(255,255,255,0.88);
          overflow: hidden;
          transition:
            border-color 180ms ease,
            box-shadow 180ms ease,
            transform 180ms ease;
        }

        .cc3-department-select-wrap:hover {
          border-color: rgba(215,181,109,0.82);
          box-shadow:
            0 12px 30px rgba(0,0,0,0.14),
            0 0 0 3px rgba(215,181,109,0.08);
        }

        .cc3-department-select-wrap:focus-within {
          border-color: #D7B56D;
          box-shadow:
            0 12px 30px rgba(0,0,0,0.14),
            0 0 0 3px rgba(215,181,109,0.18);
        }

        .cc3-department-leading-icon {
          position: absolute;
          top: 50%;
          left: 16px;
          width: 19px;
          height: 19px;
          transform: translateY(-50%);
          color: #0D8182;
          stroke-width: 2;
          pointer-events: none;
          z-index: 2;
        }

        .cc3-department-select-wrap select {
          position: relative;
          z-index: 1;
          width: 100%;
          min-height: 54px;
          padding: 0 58px 0 48px;
          border: 0;
          outline: none;
          appearance: none;
          -webkit-appearance: none;
          background: transparent;
          color: #173E39;
          font-family: "DM Sans", Inter, Arial, sans-serif;
          font-size: 15px;
          font-weight: 750;
          line-height: 1.2;
          cursor: pointer;
        }

        .cc3-department-chevron {
          position: absolute;
          top: 50%;
          right: 10px;
          z-index: 2;
          width: 34px;
          height: 34px;
          padding: 8px;
          transform: translateY(-50%);
          border-radius: 10px;
          background: #E8F5F3;
          color: #0D8182;
          stroke-width: 2.3;
          pointer-events: none;
        }

        @media (max-width: 650px) {
          .cc3-toolbar {
            align-items: stretch !important;
          }

          .cc3-department-filter {
            width: 100% !important;
          }

          .cc3-department-filter label {
            font-size: 10.5px !important;
          }

          .cc3-department-select-wrap,
          .cc3-department-select-wrap select {
            min-height: 52px !important;
          }

          .cc3-department-select-wrap {
            border-radius: 12px !important;
          }

          .cc3-department-leading-icon {
            left: 14px !important;
            width: 18px !important;
            height: 18px !important;
          }

          .cc3-department-select-wrap select {
            padding-left: 44px !important;
            padding-right: 56px !important;
            font-size: 14.5px !important;
          }

          .cc3-department-chevron {
            right: 9px !important;
            width: 32px !important;
            height: 32px !important;
            padding: 7px !important;
            border-radius: 9px !important;
          }
        }

      `}</style> 
 
      <section className="cc3-section"> 
        <div className="cc3-container"> 
          <div className="cc3-heading-row"> 
            <div> 
              <p className="cc3-kicker">Our medical team</p> 
              <h2 className="cc3-title">Meet our specialist doctors</h2> 
            </div> 
            <p className="cc3-intro"> 
              Experienced consultants across multiple specialities. Find the right doctor and 
              request an appointment in a few taps. 
            </p> 
          </div> 
 
          <div className="cc3-search-row">
            <div className="cc3-search-wrap">
              <form
                className="cc3-search-box"
                onSubmit={(event) => {
                  event.preventDefault();
                  applySearch();
                }}
              >
                <Search className="cc3-search-icon" aria-hidden="true" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(event) => {
                    setSearchQuery(event.target.value);
                    setSearchFocused(true);
                    pauseAfterInteraction();
                  }}
                  onFocus={() => setSearchFocused(true)}
                  onBlur={() => window.setTimeout(() => setSearchFocused(false), 150)}
                  placeholder="Search by doctor, speciality, or health concern"
                  aria-label="Search doctor by name, speciality, or health problem"
                  autoComplete="off"
                  aria-autocomplete="list"
                  aria-expanded={searchFocused && autocompleteSuggestions.length > 0}
                />
                {searchQuery && (
                  <button
                    type="button"
                    className="cc3-search-clear"
                    onClick={() => {
                      setSearchQuery("");
                      setAppliedSearch("");
                      setSearchFocused(false);
                    }}
                    aria-label="Clear doctor search"
                  >
                    <X aria-hidden="true" />
                  </button>
                )}
              </form>

              {searchFocused && autocompleteSuggestions.length > 0 && (
                <div className="cc3-autocomplete" role="listbox">
                  {autocompleteSuggestions.map((suggestion) => (
                    <button
                      key={`${suggestion.type}-${suggestion.label}`}
                      type="button"
                      className="cc3-autocomplete-item"
                      onMouseDown={(event) => event.preventDefault()}
                      onClick={() => applySearch(suggestion.value)}
                    >
                      <strong>{suggestion.label}</strong>
                      <span>{suggestion.type}</span>
                    </button>
                  ))}
                </div>
              )}

              <div className="cc3-search-note">
                Choose a suggestion or press Enter to search.
              </div>
            </div>
          </div>

          <div className="cc3-toolbar"> 
            <div className="cc3-department-filter">
              <label htmlFor="cc3-department-select">Department</label>
              <div className="cc3-department-select-wrap">
                <Stethoscope className="cc3-department-leading-icon" aria-hidden="true" />
                <select
                  id="cc3-department-select"
                  value={activeFilter}
                  onChange={(event) => {
                    pauseAfterInteraction();
                    setActiveFilter(event.target.value);
                  }}
                  aria-label="Filter doctors by department"
                >
                  {filters.map((filter) => (
                    <option key={filter} value={filter}>
                      {filter === "All" ? "All Departments" : filter}
                    </option>
                  ))}
                </select>
                <ChevronDown className="cc3-department-chevron" aria-hidden="true" />
              </div>
            </div>

            {groups.length > 1 && ( 
              <div className="cc3-arrows"> 
                <button type="button" className="cc3-arrow" onClick={handlePrevious} aria-label="Previous doctors">←</button> 
                <span className="cc3-count">{currentGroup + 1} / {groups.length}</span> 
                <button type="button" className="cc3-arrow" onClick={handleNext} aria-label="Next doctors">→</button> 
              </div> 
            )} 
          </div> 
 
          <div 
            className="cc3-carousel" 
            onMouseEnter={pauseWhileInteracting} 
            onMouseLeave={resumeAutoScroll}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            onTouchCancel={handleTouchCancel}
          > 
            {visibleDoctors.length === 0 ? ( 
              <div className="cc3-empty-state"> 
                No matching doctor found for “{appliedSearch}”. Try another symptom or speciality. 
              </div> 
            ) : ( 
            <div className={`cc3-grid cc3-grid--${slideDirection}`} key={`${activeFilter}-${appliedSearch}-${cardsPerView}-${currentGroup}`}> 
              {visibleDoctors.map((doctor, doctorIndex) => ( 
                <article className="cc3-card" key={doctor.id}> 
                  <div className="cc3-specialty-cap"> 
                    <span className="cc3-specialty"> 
                      {formatSpecialty(doctor.specialty)} 
                    </span> 
                  </div> 
 
                  <div className="cc3-media"> 
                    {doctor.image ? ( 
                      <img
                        src={doctor.image}
                        alt={`${doctor.name}, ${doctor.specialty} consultant`}
                        className="cc3-photo"
                        loading="eager"
                        decoding="async"
                        fetchPriority={doctorIndex === 0 ? "high" : "auto"}
                        width="360"
                        height="420"
                      /> 
                    ) : ( 
                      <div className="cc3-photo-fallback"><span>{doctor.initials}</span></div> 
                    )} 
                  </div> 
 
                  <div className="cc3-body"> 
                    <h3 className="cc3-name">{doctor.name}</h3> 
 
                    {doctor.experience && ( 
                      <div className="cc3-experience"> 
                        <span className="cc3-exp-icon" aria-hidden="true"> 
                          <Award /> 
                        </span> 
                        <strong>{formatExperience(doctor.experience)}</strong> 
                      </div> 
                    )} 
 
                    <div className="cc3-qual"> 
                      <span className="cc3-qual-icon" aria-hidden="true"> 
                        <GraduationCap /> 
                      </span> 
                      <p>{doctor.qualifications}</p> 
                    </div> 
 
                    {doctor.slug && ( 
                      <div className="cc3-actions-wrap"> 
                        <button 
                          type="button" 
                          className="cc3-profile" 
                          onClick={() => navigate(`/doctors/${doctor.slug}`)} 
                        > 
                          <span>See full profile</span> 
                          <span className="cc3-profile-arrow" aria-hidden="true">→</span> 
                        </button> 
                      </div> 
                    )} 
                  </div> 
                </article> 
              ))} 
            </div> 
            )} 
          </div> 
 
          <div className="cc3-bottom"> 
            <button 
              type="button" 
              className="cc3-view-all" 
              onClick={() => navigate("/book-appointment")} 
            > 
              <CalendarDays className="cc3-bottom-icon" aria-hidden="true" /> 
              <span>Book appointment</span> 
              <span aria-hidden="true">→</span> 
            </button> 
          </div> 
        </div> 
      </section> 
    </> 
  ); 
} 
