import { excelcareFlow } from "../excelcare.flow.js";
import { getHospitalKnowledgeByCategory } from "../services/hospital-knowledge.service.js";

const conversations = new Map();
const emergencyPattern =
  /\b(emergency|chest pain|difficulty breathing|breathing difficulty|trouble breathing|shortness of breath|can't breathe|cannot breathe|not breathing|need an ambulance|ambulance|severe bleeding|heavy bleeding|bleeding heavily|unconscious|unresponsive|heart attack|stroke|seizure|overdose|poisoning|anaphylaxis|severe allergic reaction|choking|suicidal|self[- ]harm)\b/i;
const humanRequestPattern =
  /\b(reception|human|person|staff|agent|operator|speak to someone|talk to someone|call me)\b/i;
const stopPattern =
  /^(please\s+)?(stop|stop follow[\s-]?ups|unsubscribe|opt[\s-]?out|cancel|no more messages|do not contact me|don't contact me|stop messages)$/i;
const finishPattern = /^(please\s+)?finish for now$/i;

const menuStateById = {
  "1": "APPOINTMENT",
  "2": "SPECIALITIES",
  "3": "HOSPITAL_SERVICES",
  "4": "DIAGNOSTICS",
  "5": "HOME_SERVICES",
  "6": "SECOND_OPINION",
  "7": "LOCATION",
  "8": "RECEPTION",
};

const listStateData = {
  SPECIALITIES: excelcareFlow.specialities,
  HOSPITAL_SERVICES: excelcareFlow.hospitalServices,
  DIAGNOSTICS: excelcareFlow.diagnostics,
  HOME_SERVICES: excelcareFlow.homeServices,
};
const receptionCategories = ["Appointments", "Insurance", "Admissions", "Service Enquiries", "Other Questions"];

export const workflowStates = Object.freeze([
  "NEW",
  "WELCOME",
  "CONSENT",
  "MAIN_MENU",
  "APPOINTMENT",
  "SPECIALITIES",
  "HOSPITAL_SERVICES",
  "DIAGNOSTICS",
  "HOME_SERVICES",
  "SECOND_OPINION",
  "LOCATION",
  "RECEPTION",
  "EMERGENCY",
  "HANDED_OVER",
  "CLOSED",
]);

export function normalizePhone(phone) {
  if (typeof phone !== "string" && typeof phone !== "number") {
    throw new TypeError("phone must be a non-empty string or number");
  }
  const normalizedPhone = String(phone).trim();
  if (!normalizedPhone) {
    throw new TypeError("phone must be a non-empty string or number");
  }
  return normalizedPhone;
}

function menuMessage() {
  const options = excelcareFlow.mainMenu.options
    .map(({ id, label }) => `${id}. ${label}`)
    .join("\n");
  return `${excelcareFlow.mainMenu.prompt}\n${options}\n\nType MAIN MENU or BACK at any time.`;
}

function listMessage(items, prompt) {
  return `${prompt}\n${items.map((item, index) => `${index + 1}. ${item}`).join("\n")}\n\nType BACK or MAIN MENU at any time.`;
}

function verifiedHttpsUrl(value) {
  if (!value) return null;
  try {
    const url = new URL(value);
    return url.protocol === "https:" ? url.href : null;
  } catch {
    return null;
  }
}

function validPhone(value) {
  return typeof value === "string" && /^\+?[1-9]\d{6,14}$/.test(value)
    ? value
    : null;
}

function receptionCallLine() {
  const contact = getHospitalKnowledgeByCategory("contact").find(
    (record) => record.id === "reception-phone" && record.active && ["CONFIGURED", "VERIFIED"].includes(record.verificationStatus)
  );
  const phone = validPhone(contact?.description);
  return phone
    ? `\nCall Reception: tel:${phone}`
    : "\nThe Reception phone number is not configured. You can still leave an enquiry here.";
}

function receptionMenuMessage() {
  return `${listMessage(receptionCategories, "Choose an enquiry category:")}${receptionCallLine()}`;
}

function createResult(conversation, reply, flags = {}) {
  return {
    reply,
    state: { ...conversation, context: { ...conversation.context } },
    flags: {
      emergency: conversation.state === "EMERGENCY",
      handedOver: Boolean(conversation.handedOver),
      handoverRequired: Boolean(conversation.handedOver),
      followUpConsentEnabled:
        conversation.consentStatus === "YES" && !conversation.followUpUsed,
      followUpUsed: Boolean(conversation.followUpUsed),
      ...flags,
    },
  };
}

function setMainMenu(conversation) {
  const priorState = conversation.state;
  const resumable = ["APPOINTMENT", "SPECIALITIES", "HOSPITAL_SERVICES", "DIAGNOSTICS", "HOME_SERVICES", "SECOND_OPINION", "LOCATION"].includes(priorState);
  const priorContext = { ...(conversation.context || {}) };
  conversation.state = "MAIN_MENU";
  conversation.context = priorContext.enquiryStarted ? {
    enquiryStarted: true,
    lastInquiryState: priorContext.lastInquiryState || (resumable ? priorState : undefined),
    ...(resumable ? { resumeContext: priorContext } : priorContext.resumeContext ? { resumeContext: priorContext.resumeContext } : {}),
  } : {};
  return createResult(conversation, menuMessage());
}

function matchItem(input, items) {
  const normalized = input.trim().toLocaleLowerCase();
  const numberedMatch = normalized.match(/^(\d{1,2})[.)]?$/);
  if (numberedMatch) {
    return items[Number(numberedMatch[1]) - 1] || null;
  }
  return items.find((item) => item.toLocaleLowerCase() === normalized) || null;
}

function emergencyReply(emergencyNumber, directionsUrl) {
  const emergencyContact = getHospitalKnowledgeByCategory("contact").find((record) => record.id === "emergency-phone" && record.verificationStatus === "VERIFIED")?.description;
  const emergencyDirections = getHospitalKnowledgeByCategory("location").find((record) => record.id === "emergency-directions" && record.verificationStatus === "VERIFIED")?.url;
  const phone = validPhone(emergencyNumber || emergencyContact);
  if (phone) {
    const directions = verifiedHttpsUrl(directionsUrl || emergencyDirections)
      ? `\nDirections: ${verifiedHttpsUrl(directionsUrl || emergencyDirections)}`
      : "";
    const callNow = `\nCall now: tel:${phone}`;
    return `${excelcareFlow.emergencyResponse.replace(
      "[VERIFIED EMERGENCY NUMBER]",
      phone
    )}${callNow}${directions}`;
  }
  return "For emergency assistance, the hospital emergency number has not been configured. Contact local emergency services immediately. Please do not wait for a WhatsApp reply.";
}

export function transitionConversation(conversation, incomingMessage, options = {}) {
  if (!conversation || typeof conversation !== "object") {
    throw new TypeError("conversation state is required");
  }
  if (typeof incomingMessage !== "string") {
    throw new TypeError("incomingMessage must be a string");
  }

  const next = {
    ...conversation,
    context: { ...(conversation.context || {}) },
    lastPatientMessageAt: new Date().toISOString(),
  };
  const message = incomingMessage.trim();
  const command = message.toLocaleLowerCase();
  const actions = {};

  if (emergencyPattern.test(message)) {
    next.state = "EMERGENCY";
    next.handedOver = true;
    next.consentStatus = "DISABLED";
    next.followUpEligible = false;
    actions.cancelFollowUp = "EMERGENCY";
    actions.handover = { reason: "Emergency message detected" };
    return createResult(
      next,
      emergencyReply(
        options.emergencyNumber,
        options.directionsUrl
      ),
      {
      emergency: true,
      handoverRequired: true,
      followUpConsentEnabled: false,
      actions,
      }
    );
  }

  if (stopPattern.test(message)) {
    next.state = "CLOSED";
    next.status = "CLOSED";
    next.consentStatus = "STOPPED";
    next.followUpEligible = false;
    actions.cancelFollowUp = "PATIENT_OPT_OUT";
    return createResult(next, "You have been opted out. We will not send follow-up messages.", {
      followUpConsentEnabled: false,
      actions,
    });
  }

  if (finishPattern.test(message)) {
    next.state = "CLOSED";
    next.status = "CLOSED";
    next.followUpEligible = false;
    actions.cancelFollowUp = "PATIENT_FINISHED";
    return createResult(next, "This enquiry sequence is closed. No follow-up will be sent for this enquiry.", { actions });
  }

  if (next.state === "EMERGENCY") {
    return createResult(
      next,
      emergencyReply(
        options.emergencyNumber,
        options.directionsUrl
      ),
      {
        emergency: true,
        handoverRequired: true,
        followUpConsentEnabled: false,
      }
    );
  }

  if (next.state === "HANDED_OVER" || next.handedOver) {
    return createResult(
      next,
      `Your enquiry is recorded for reception follow-up. Reception has not been notified by this system.${receptionCallLine()}`,
      { handoverRequired: true }
    );
  }

  const isReceptionMenuLabel =
    next.state === "MAIN_MENU" &&
    excelcareFlow.mainMenu.options.some(
      ({ id, label }) => id === "8" && label.toLocaleLowerCase() === command
    );
  if (
    !isReceptionMenuLabel &&
    /^(reception|talk to reception)$/i.test(message)
  ) {
    next.state = "RECEPTION";
    next.context.awaitingReceptionCategory = true;
    return createResult(
      next,
      receptionMenuMessage()
    );
  }
  if (!isReceptionMenuLabel && !(next.state === "RECEPTION" && next.context.awaitingHandoverDetails) && humanRequestPattern.test(message)) {
    next.state = "HANDED_OVER";
    next.handedOver = true;
    next.followUpEligible = false;
    actions.cancelFollowUp = "RECEPTION_REQUEST";
    actions.handover = {
      reason: `${next.context.receptionCategory || "Other Questions"}: ${(message || "Patient requested reception").slice(0, 450)}`,
    };
    return createResult(
      next,
      `Your enquiry has been recorded for reception follow-up. Reception has not been notified by this system.${receptionCallLine()}`,
      { handoverRequired: true, actions }
    );
  }

  if (next.state === "NEW" || next.state === "WELCOME") {
    next.state = "CONSENT";
    next.consentStatus = "PENDING";
    return createResult(
      next,
      `${excelcareFlow.welcome.message}\n${excelcareFlow.welcome.followUpConsent}\n\nYou can reply YES or NO and continue using this service either way.`
    );
  }

  if (command === "back" && next.state === "SECOND_OPINION" && next.context.selectedSpeciality) {
    const speciality = next.context.selectedSpeciality;
    delete next.context.selectedSpeciality;
    next.context.secondOpinionBackToList = true;
    const appointmentUrl = getHospitalKnowledgeByCategory("link").find((record) => record.id === "appointment-url")?.url;
    return createResult(next, `No speciality-specific information or verified specialists are configured for ${speciality}.${appointmentUrl ? ` Continue through the appointment website: ${appointmentUrl}.` : " Contact Reception for appointment assistance."} Reply 8 for Reception. Type BACK to choose a speciality or MAIN MENU.`);
  }
  if (command === "back" && next.context.doctorOptions?.length) {
    next.context.doctorOptions = [];
    delete next.context.selectedDoctor;
    return createResult(next, `Returning to ${next.context.selectedSpeciality || "the selected speciality"}. Choose another option, or type MAIN MENU.`);
  }
  if (command === "back" && next.state === "SECOND_OPINION" && next.context.secondOpinionBackToList) {
    delete next.context.secondOpinionBackToList;
    return createResult(next, listMessage(listStateData.SPECIALITIES, "For a second opinion, choose a speciality:"));
  }
  if (command === "main menu" || command === "menu" || command === "back") {
    return setMainMenu(next);
  }

  if (
    next.consentStatus === "PENDING" &&
    /^(yes|no)$/i.test(message)
  ) {
    if (/^yes$/i.test(message)) {
      next.consentStatus = "YES";
      if (next.context.enquiryStarted || !["NEW", "WELCOME", "CONSENT", "MAIN_MENU"].includes(next.state)) {
        next.followUpEligible = next.context.enquiryStarted || !["RECEPTION"].includes(next.state);
        return createResult(next, "Thanks. Your consent for one follow-up after 24 hours is recorded. You can continue your current enquiry, type BACK, or MAIN MENU.");
      }
      return setMainMenu(next);
    }
    if (/^no$/i.test(message)) {
      next.consentStatus = "NO";
      if (["NEW", "WELCOME", "CONSENT"].includes(next.state)) next.state = "MAIN_MENU";
      return createResult(
        next,
        `Understood. We will not send a follow-up. You can still continue your current enquiry.\n\n${next.state === "MAIN_MENU" ? menuMessage() : "Type BACK or MAIN MENU at any time."}`,
        { followUpConsentEnabled: false }
      );
    }
  }

  if (next.state === "CONSENT") {
    next.state = "MAIN_MENU";
    return createResult(
      next,
      `You can continue without answering the follow-up question.\n\n${menuMessage()}`
    );
  }

  if (/^(already submitted|i(?:'ve| have)? submitted(?: the (?:form|request))?|submitted the (?:form|request)|i(?:'ve| have)? completed(?: the form)?|form submitted)$/i.test(message)) {
    next.state = "CLOSED";
    next.status = "PENDING_VERIFICATION";
    next.booking_status = "VERIFICATION_PENDING";
    next.followUpEligible = false;
    actions.cancelFollowUp = "SUBMISSION_REPORTED";
    next.context.submissionPendingVerification = true;
    return createResult(
      next,
      "Thank you. We have recorded your update as pending hospital confirmation.",
      { actions }
    );
  }

  if (/^(resume|continue)$/i.test(message) && next.context.lastInquiryState) {
    next.state = next.context.lastInquiryState;
    if (next.context.resumeContext) {
      const resumeContext = next.context.resumeContext;
      next.context = { ...resumeContext, enquiryStarted: true, lastInquiryState: next.state };
    }
  }

  if (next.state === "RECEPTION" && next.context.awaitingHandoverDetails) {
    next.state = "HANDED_OVER";
    next.handedOver = true;
    next.followUpEligible = false;
    next.context.awaitingHandoverDetails = false;
    actions.cancelFollowUp = "RECEPTION_REQUEST";
    actions.handover = {
      reason: `${next.context.receptionCategory || "Other Questions"}: ${(message || "Patient requested reception").slice(0, 450)}`,
    };
    return createResult(
      next,
      `Thank you. Your enquiry has been recorded for reception follow-up. Reception has not been notified by this system.${receptionCallLine()}`,
      { handoverRequired: true, actions }
    );
  }

  if (next.state === "RECEPTION" && next.context.awaitingReceptionCategory) {
    const category = matchItem(message, receptionCategories);
    if (!category) return createResult(next, `${listMessage(receptionCategories, "Choose one enquiry category:")}${receptionCallLine()}`);
    next.context.awaitingReceptionCategory = false;
    next.context.receptionCategory = category;
    next.context.awaitingHandoverDetails = true;
    return createResult(next, `Please briefly describe your ${category.toLocaleLowerCase()} enquiry so reception has context. Type BACK to cancel.${receptionCallLine()}`);
  }

  if (next.state === "MAIN_MENU") {
    const option = excelcareFlow.mainMenu.options.find(
      ({ id, label }) =>
        id === message ||
        label.toLocaleLowerCase() === command ||
        (id === "2" && command === "specialities") ||
        (id === "7" && command === "location")
    );

    if (!option) {
      return createResult(next, `Please choose a valid option from 1 to 8.\n\n${menuMessage()}`);
    }
    next.state = menuStateById[option.id];
    next.context = option.id === "8"
      ? { menuOption: option.id }
      : { menuOption: option.id, enquiryStarted: true, lastInquiryState: menuStateById[option.id] };
    if (["1", "2", "3", "4", "5", "6", "7"].includes(option.id) && next.consentStatus === "YES") next.followUpEligible = true;
    if (option.id === "1") next.booking_status = "LINK_SHARED";

    if (option.id === "8") {
      next.context.awaitingReceptionCategory = true;
      return createResult(
        next,
        receptionMenuMessage()
      );
    }
    if (option.id === "1") {
      const appointmentUrl = getHospitalKnowledgeByCategory("link")
        .find((record) => record.id === "appointment-url")?.url;
      if (appointmentUrl) {
        return createResult(
          next,
        `You can continue through Excelcare Hospital's website. Open this appointment link: ${appointmentUrl}\nThis shares the enquiry route; no appointment is booked or confirmed here.\n\nReply MAIN MENU to return or 8 to Talk to Reception.`
        );
      }
      return createResult(
        next,
        `The appointment website link is not configured. We cannot book through WhatsApp. Reply 8 for Reception or MAIN MENU.`
      );
    }
    if (option.id === "2") {
      return createResult(next, listMessage(listStateData.SPECIALITIES, "Choose a speciality:"));
    }
    if (option.id === "3") {
      return createResult(next, listMessage(listStateData.HOSPITAL_SERVICES, "Choose a hospital service:"));
    }
    if (option.id === "4") {
      return createResult(next, listMessage(listStateData.DIAGNOSTICS, "Choose a diagnostics option:"));
    }
    if (option.id === "5") {
      return createResult(next, listMessage(listStateData.HOME_SERVICES, "Choose a home service:"));
    }
    if (option.id === "6") {
      next.context.secondOpinionSpecialities = true;
      return createResult(
        next,
        listMessage(listStateData.SPECIALITIES, "For a second opinion, choose a speciality:")
      );
    }
    if (option.id === "7") {
      const locationKnowledge = getHospitalKnowledgeByCategory("location");
      const hospitalAddress = locationKnowledge.find((record) => record.id === "hospital-address")?.description;
      const mapsUrl = locationKnowledge.find((record) => record.id === "hospital-maps")?.url;
      const configuredLocation = [hospitalAddress, mapsUrl ? `Open this Google Maps link to navigate: ${mapsUrl}` : null]
        .filter(Boolean)
        .join("\n");
      return createResult(
        next,
        `Excelcare Hospital location${configuredLocation ? `:\n${configuredLocation}` : " is not configured."}\n\nReply MAIN MENU to return or 8 to Talk to Reception.`
      );
    }
  }

  if (command === "8" && next.state !== "RECEPTION") {
    next.state = "RECEPTION";
    next.context = { awaitingReceptionCategory: true };
    return createResult(next, receptionMenuMessage());
  }

  if (next.context.doctorOptions?.length) {
    const doctors = getHospitalKnowledgeByCategory("doctor").filter((record) => next.context.doctorOptions.includes(record.id) && record.verificationStatus === "VERIFIED");
    const selectedDoctor = matchItem(message, doctors.map((doctor) => doctor.name));
    const doctor = doctors.find((record) => record.name === selectedDoctor);
    if (!doctor) return createResult(next, listMessage(doctors.map((record) => record.name), "Choose an associated specialist:"));
    next.context.selectedDoctor = doctor.id;
    const details = [doctor.qualifications ? `Qualifications: ${doctor.qualifications}` : null, doctor.experience ? `Experience: ${doctor.experience}` : null, doctor.timings ? `Timings: ${doctor.timings}` : null, verifiedHttpsUrl(doctor.profileUrl) ? `Profile: ${doctor.profileUrl}` : null].filter(Boolean);
    const appointmentUrl = getHospitalKnowledgeByCategory("link").find((record) => record.id === "appointment-url")?.url;
    const secondOpinionNote = next.context.secondOpinionSpecialities ? "A second opinion is a specialist consultation. The chatbot cannot diagnose or interpret reports, and a second opinion is not guaranteed.\n" : "";
    const specialityLabel = next.context.selectedSpeciality ? `\nSpeciality: ${next.context.selectedSpeciality}.` : "";
    return createResult(next, `${secondOpinionNote}${doctor.name}${specialityLabel}${details.length ? `\n${details.join("\n")}` : "\nNo additional verified profile details are configured."}${appointmentUrl ? `\nBook an appointment through the hospital website: ${appointmentUrl}. No appointment is booked or confirmed here.` : "\nThe hospital appointment link is not configured; contact Reception for appointment assistance (8)."} Reply 8 for Reception, BACK to return, or MAIN MENU.`);
  }

  if (listStateData[next.state] || next.state === "SECOND_OPINION") {
    const items =
      next.state === "SECOND_OPINION"
        ? listStateData.SPECIALITIES
        : listStateData[next.state];
    const selectedItem = matchItem(message, items);
    if (!selectedItem) {
      return createResult(next, `Please choose one of the listed options, or type BACK.\n\n${listMessage(items, "Available options:")}`);
    }
    next.context.selectedItem = selectedItem;
    if (next.state === "SECOND_OPINION") {
      next.context.selectedSpeciality = selectedItem;
      const formUrl = getHospitalKnowledgeByCategory("link").find((record) => record.id === "second-opinion-url")?.url;
      const appointmentUrl = getHospitalKnowledgeByCategory("link").find((record) => record.id === "appointment-url")?.url;
      const specialists = getHospitalKnowledgeByCategory("doctor").filter((record) => record.verificationStatus === "VERIFIED" && record.specialities?.includes(selectedItem));
      if (specialists.length) {
        next.context.doctorOptions = specialists.map((record) => record.id);
        return createResult(next, `A second opinion is a specialist consultation. The chatbot cannot diagnose or interpret reports, and a second opinion is not guaranteed.${appointmentUrl ? `\nBook a specialist consultation through the hospital appointment website: ${appointmentUrl}. No appointment is booked or confirmed here.` : "\nThe hospital appointment link is not configured; contact Reception for appointment assistance (8)."}\n\n${listMessage(specialists.map((record) => record.name), `Verified specialists for ${selectedItem}:`)}`);
      }
      return createResult(
        next,
        `A second opinion is a specialist consultation. The chatbot cannot diagnose or interpret reports, and a second opinion is not guaranteed. No verified specialists are configured for ${selectedItem}.${formUrl ? ` Continue here: ${formUrl}.` : ""}${appointmentUrl ? ` Book a specialist consultation through the hospital appointment website: ${appointmentUrl}. No appointment is booked or confirmed here.` : " Contact Reception for appointment assistance (8)."} Please do not send medical reports in this chat. Type BACK to return to specialities, 8 for Reception, or MAIN MENU.`
      );
    }
    if (next.state === "SPECIALITIES") {
      next.context.selectedSpeciality = selectedItem;
      next.context.specialityInfoShown = true;
      const speciality = getHospitalKnowledgeByCategory("speciality").find((record) => record.name === selectedItem);
      const doctors = getHospitalKnowledgeByCategory("doctor").filter((record) => record.verificationStatus === "VERIFIED" && record.specialities?.includes(selectedItem));
      if (doctors.length) {
        next.context.doctorOptions = doctors.map((record) => record.id);
        return createResult(next, `${speciality?.description ? `${speciality.description}\n` : ""}Choose an associated specialist:\n${doctors.map((doctor, index) => `${index + 1}. ${doctor.name}`).join("\n")}\nType BACK or MAIN MENU.`);
      }
      const appointmentUrl = getHospitalKnowledgeByCategory("link").find((record) => record.id === "appointment-url")?.url;
      return createResult(next, `${speciality?.description ? `${speciality.description}\n` : ""}${doctors.length ? `Associated team: ${doctors.map((doctor) => doctor.name).join(", ")}.` : "No verified doctor association is configured."}${appointmentUrl ? `\nContinue through the appointment website: ${appointmentUrl}.` : ""} Reply 8 for Reception. Type BACK to choose another speciality or MAIN MENU.`);
    }
    if (next.state === "HOSPITAL_SERVICES") {
      if (selectedItem === "Emergency") {
        next.state = "EMERGENCY";
        next.handedOver = true;
        next.consentStatus = "DISABLED";
        next.followUpEligible = false;
        actions.cancelFollowUp = "EMERGENCY";
        actions.handover = { reason: "Emergency service selected" };
        return createResult(next, emergencyReply(options.emergencyNumber, options.directionsUrl), { emergency: true, handoverRequired: true, followUpConsentEnabled: false, actions });
      }
      const service = getHospitalKnowledgeByCategory("service").find((record) => record.name === selectedItem);
      const team = getHospitalKnowledgeByCategory("doctor").filter((record) => record.verificationStatus === "VERIFIED" && record.services?.includes(selectedItem));
      const appointmentUrl = getHospitalKnowledgeByCategory("link").find((record) => record.id === "appointment-url")?.url;
      return createResult(next, `${service?.description || `No service-specific information is configured for ${selectedItem}.`}${team.length ? `\nRelevant team: ${team.map((doctor) => doctor.name).join(", ")}.` : " No verified service team is configured."}${appointmentUrl ? `\nTo book an appointment or continue your enquiry, use the hospital appointment website: ${appointmentUrl}. No appointment is booked or confirmed here.` : " The hospital appointment link is not configured; contact Reception for assistance (8)."} You can also contact Reception (8). Type BACK or MAIN MENU.`);
    }
    if (next.state === "DIAGNOSTICS" || next.state === "HOME_SERVICES") {
      const linkRecords = getHospitalKnowledgeByCategory("link");
      const appointmentUrl = linkRecords.find((record) => record.id === "appointment-url")?.url;
      const isHomeSampleCollection = selectedItem === "Home Sample Collection";
      const linkId = isHomeSampleCollection
        ? "home-sample-collection-url"
        : next.state === "HOME_SERVICES"
          ? "appointment-url"
          : "diagnostic-collection-url";
      const url = linkRecords.find((record) => record.id === linkId)?.url;
      const category = next.state === "DIAGNOSTICS" ? "diagnostic" : "home_service";
      const info = getHospitalKnowledgeByCategory(category).find((record) => record.name === selectedItem)?.description;
      const doctors = getHospitalKnowledgeByCategory("doctor").filter((record) => record.verificationStatus === "VERIFIED" && (next.state === "DIAGNOSTICS" ? record.diagnostics?.includes(selectedItem) : record.homeServices?.includes(selectedItem)));
      let bookingMessage;
      if (next.state === "HOME_SERVICES" && isHomeSampleCollection) {
        bookingMessage = url && appointmentUrl === url
          ? ` Home sample collection and appointment booking: ${url}.`
          : `${url ? ` Home sample collection enquiries: ${url}.` : ""}${appointmentUrl ? ` Book an appointment: ${appointmentUrl}.` : " Contact Reception for appointment assistance (8)."}`;
      } else if (next.state === "HOME_SERVICES") {
        bookingMessage = appointmentUrl ? ` Book or enquire through the hospital appointment website: ${appointmentUrl}.` : " Contact Reception for booking assistance (8).";
      } else {
        const diagnosticLink = url ? ` Continue through the diagnostic enquiry website: ${url}.` : "";
        const appointmentLink = appointmentUrl ? ` Book an appointment through the hospital appointment website: ${appointmentUrl}. No appointment is booked or confirmed here.` : " Contact Reception for appointment assistance (8).";
        bookingMessage = `${diagnosticLink}${appointmentLink}`;
      }
      return createResult(next, `${info || `No verified availability, prices, preparation instructions, timings, or team information are configured for ${selectedItem}.`}${doctors.length ? `\nAssociated team: ${doctors.map((doctor) => doctor.name).join(", ")}.` : ""}${bookingMessage} Type BACK or MAIN MENU.`);
    }
    return createResult(
      next,
      `No additional verified information is configured for ${selectedItem}. Reply 8 for Reception or MAIN MENU for other options.`
    );
  }

  if (next.state === "APPOINTMENT") {
    const appointmentUrl = getHospitalKnowledgeByCategory("link").find((record) => record.id === "appointment-url")?.url;
    return createResult(
      next,
      `${appointmentUrl ? `You can continue through Excelcare Hospital's website: ${appointmentUrl}.` : "The appointment website link is not configured."} No appointment is booked or confirmed here. Reply MAIN MENU to return or 8 to Talk to Reception.`
    );
  }

  if (next.state === "LOCATION") {
    return createResult(
      next,
      `Open this Google Maps link to view Excelcare Hospital's location and directions: ${getHospitalKnowledgeByCategory("location").find((record) => record.id === "hospital-maps")?.url || ""}\n\nReply MAIN MENU to return to the Main Menu or 8 to Talk to Reception.`
    );
  }

  next.state = "MAIN_MENU";
  return createResult(next, menuMessage());
}

export function processMessage(phone, incomingMessage) {
  const normalizedPhone = normalizePhone(phone);
  const current =
    conversations.get(normalizedPhone) || {
      phone: normalizedPhone,
      state: "NEW",
      context: {},
      consentStatus: "PENDING",
      followUpEligible: false,
      followUpUsed: false,
      handedOver: false,
      status: "ACTIVE",
      lastPatientMessageAt: null,
    };
  const result = transitionConversation(current, incomingMessage);
  conversations.set(normalizedPhone, result.state);
  return result;
}

export function getConversation(phone) {
  const conversation = conversations.get(normalizePhone(phone));
  return conversation
    ? { ...conversation, context: { ...conversation.context } }
    : null;
}

export function resetConversation(phone) {
  return conversations.delete(normalizePhone(phone));
}
