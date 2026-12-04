export const excelcareFlow = {
  welcome: {
    message: "Welcome to Excelcare Hospital.",
    followUpConsent:
      "May we send you one follow-up message after 24 hours about this enquiry? This is not marketing. Reply YES or NO.",
    replies: ["YES", "NO"],
  },
  mainMenu: {
    prompt: "Please choose an option:",
    options: [
      { id: "1", label: "Book Appointment" },
      { id: "2", label: "Our Specialities" },
      { id: "3", label: "Hospital Services" },
      { id: "4", label: "Diagnostics" },
      { id: "5", label: "Home Services" },
      { id: "6", label: "Second Opinion" },
      { id: "7", label: "Location & Directions" },
      { id: "8", label: "Talk to Reception" },
    ],
  },
  specialities: [
    "Orthopaedics",
    "Cardiology",
    "General Medicine",
    "Pulmonology",
    "General Surgery",
    "Sports Medicine",
    "Neuro & Spine Surgery",
    "Oncology",
    "Geriatrics",
    "Other",
  ],
  hospitalServices: [
    "Emergency",
    "ICU & Critical Care",
    "Surgery",
    "Dialysis",
    "Other",
  ],
  diagnostics: [
    "Lab Tests",
    "Imaging & Scans",
    "Health Packages",
    "Home Sample Collection",
  ],
  homeServices: ["Home Sleep Study", "Home Sample Collection", "Other"],
  secondOpinion: {
    label: "Second Opinion",
    details: "[SECOND OPINION PROCESS AND CLINICAL DETAILS TO BE CONFIGURED]",
  },
  locationAndDirections: {
    label: "Location & Directions",
    address: "[HOSPITAL ADDRESS TO BE CONFIRMED]",
    directionsUrl: "[DIRECTIONS URL TO BE CONFIGURED]",
  },
  talkToReception: {
    label: "Talk to Reception",
    phoneNumber: "[RECEPTION PHONE NUMBER TO BE CONFIRMED]",
  },
  emergencyResponse:
    "For emergency assistance, call [VERIFIED EMERGENCY NUMBER] immediately. Please do not wait for a WhatsApp reply.",
  followUp: {
    message:
      "Excelcare Hospital is following up on your recent enquiry. Would you like to continue or get assistance?",
    replies: ["Resume", "Reception", "Already Submitted", "Stop"],
  },
};

export default excelcareFlow;
