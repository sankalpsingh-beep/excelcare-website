const NO_PREFERENCE = "No preference / Assign by front office";

export const SPECIALITIES = [
  "Cardiology",
  "Orthopedics & Sports Medicine",
  "Radiology",
  "Neurology",
  "Gastroenterology",
  "Surgical Gastroenterology",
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
  "Ophthalmology",
  "Oral and Maxillofacial Surgery",
  "Dental & Maxillofacial",
  "Vascular Surgery",
  "Neurosurgery",
  "Anaesthesiology, Critical Care & Palliative Care",
  "Internal Medicine",
  "Diabetology",
  "Psychology & Rehabilitation",
  "Psychiatry",
  "Yoga Therapy",
  "Other / Not sure",
];

export const DOCTORS_BY_SPECIALITY = {
  Cardiology: [
    NO_PREFERENCE,
    "Dr Suresh Krishnamurthy",
    "Dr D Manjunath",
  ],

  "Orthopedics & Sports Medicine": [
    NO_PREFERENCE,
    "Dr HPC Khincha",
    "Dr Sandeep Dixit",
    "Dr Karthick Hunse",
    "Dr Prashanth Jain K",
    "Dr Akshay Dhanda",
    "Dr Barath Suresh",
  ],

  Radiology: [
    NO_PREFERENCE,
    "Dr Surya J",
  ],

  Neurology: [NO_PREFERENCE],

  Gastroenterology: [
    NO_PREFERENCE,
    "Dr Aashik Y S",
  ],

  "Surgical Gastroenterology": [
    NO_PREFERENCE,
    "Dr Adithya G K",
    "Dr Sanjana Gopal",
  ],

  Pediatrics: [NO_PREFERENCE],

  "Gynecology & Obstetrics": [
    NO_PREFERENCE,
    "Dr Shobha Gudi",
  ],

  "General & Laparoscopic Surgery": [
    NO_PREFERENCE,
    "Dr Shivakumar S",
    "Dr Sujay B R",
    "Dr Ashwini GT",
    "Dr Ramesh S K",
    "Dr Ramesh T S",
  ],

  Dermatology: [
    NO_PREFERENCE,
    "Dr Govind Mittal",
    "Dr Rashmi Agarwal",
  ],

  "Geriatric Medicine": [
    NO_PREFERENCE,
    "Dr Roopa Suresh",
  ],

  "ENT (Otorhinolaryngology)": [
    NO_PREFERENCE,
    "Dr P Lakshmi",
    "Dr Lakshmi Shantharam",
    "Dr Nagamani YS",
    "Dr Sridutt Shekar",
  ],

  Nephrology: [
    NO_PREFERENCE,
    "Dr Arun Gunavardhanan",
  ],

  Pulmonology: [
    NO_PREFERENCE,
    "Dr Suma Prasanna Kumar",
    "Dr Darsana G",
    "Dr Preethu P",
  ],

  Urology: [
    NO_PREFERENCE,
    "Dr Venkatesh G K",
    "Dr Uday Bhaskar",
  ],

  Oncology: [
    NO_PREFERENCE,
    "Dr Gopinath K S",
    "Dr Lokanath D",
    "Dr Amarendra S",
    "Dr Shivananda Swamy",
  ],

  Ophthalmology: [NO_PREFERENCE],

  "Oral and Maxillofacial Surgery": [
    NO_PREFERENCE,
    "Dr Abhijit Joshi",
  ],

  "Dental & Maxillofacial": [NO_PREFERENCE],

  "Vascular Surgery": [
    NO_PREFERENCE,
    "Dr Gurunathreddy B",
  ],

  Neurosurgery: [
    NO_PREFERENCE,
    "Dr Ramesh Ranganathan",
  ],

  "Anaesthesiology, Critical Care & Palliative Care": [
    NO_PREFERENCE,
    "Dr Srinivasa S",
  ],

  "Internal Medicine": [
    NO_PREFERENCE,
    "Dr Anupama Hegde",
    "Dr Sangeetha G B",
  ],

  Diabetology: [
    NO_PREFERENCE,
    "Dr Rashmi G R",
  ],

  "Psychology & Rehabilitation": [
    NO_PREFERENCE,
    "Dr Sandhya Thumsi L",
    "Dr Jigyasa Thakur",
  ],

  Psychiatry: [
    NO_PREFERENCE,
    "Dr Ajith Partha",
  ],

  "Yoga Therapy": [
    NO_PREFERENCE,
    "Nithya Iyer",
  ],

  "Other / Not sure": [NO_PREFERENCE],
};

export function getDoctorsBySpeciality(speciality) {
  return DOCTORS_BY_SPECIALITY[speciality] || [NO_PREFERENCE];
}

