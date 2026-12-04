# Excelcare WhatsApp Automation — API Design

## 1. Purpose

Build Excelcare Hospital's own WhatsApp automation backend around the hospital's patient enquiry workflow. IIS CONNECT will be used as the WhatsApp provider, while Excelcare will control conversation logic, patient journeys, menus, follow-ups and staff handovers.

## 2. Architecture

Patient WhatsApp → Incoming Webhook → Conversation Manager → Workflow Engine → Messaging API → IIS CONNECT → Patient

The workflow engine decides what to do. The messaging service delivers the message. The conversation manager stores patient progress.

## 3. Messaging API

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/whatsapp/messages/send` | Send text message |
| POST | `/api/whatsapp/messages/template` | Send approved template |
| POST | `/api/whatsapp/messages/media` | Send media |
| GET | `/api/whatsapp/messages/:messageId` | Check message status |

Example request:

```json
{
  "to": "919876543210",
  "message": "Welcome to Excelcare Hospital.",
  "purpose": "welcome"
}
```

## 4. Incoming Webhook API

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/whatsapp/webhook/incoming` | Receive patient messages |
| POST | `/api/whatsapp/webhook/status` | Receive delivery/read/failure updates |

Responsibilities:
- Validate incoming events.
- Prevent duplicate message processing.
- Identify the conversation.
- Pass incoming messages to the workflow engine.

## 5. Conversation API

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/whatsapp/conversations` | Find or create conversation |
| GET | `/api/whatsapp/conversations/:id` | Retrieve conversation |
| PATCH | `/api/whatsapp/conversations/:id` | Update conversation state |
| GET | `/api/whatsapp/conversations/:id/history` | Retrieve conversation history |
| GET | `/api/whatsapp/conversations` | List/search conversations |

Conversation data:
- Patient WhatsApp number
- Patient name, if available
- Current workflow state
- Selected menu option
- Selected speciality/service
- Selected doctor, if applicable
- Follow-up consent and status
- Handover status
- Conversation status
- Last patient message time

## 6. Workflow API

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/whatsapp/workflow/process` | Process incoming patient input |
| GET | `/api/whatsapp/workflow/state/:conversationId` | Retrieve workflow state |
| POST | `/api/whatsapp/workflow/reset/:conversationId` | Return to main menu |

Workflow states:
- NEW
- WELCOME
- CONSENT
- MAIN_MENU
- APPOINTMENT
- SPECIALITIES
- HOSPITAL_SERVICES
- DIAGNOSTICS
- HOME_SERVICES
- SECOND_OPINION
- LOCATION
- RECEPTION
- EMERGENCY
- HANDED_OVER
- CLOSED

Priority checks:
1. Emergency detection
2. Patient opt-out
3. Staff handover status
4. Current workflow state
5. Patient input and menu selection
6. Next workflow action

## 7. Main Menu API

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/whatsapp/menu` | Retrieve main menu |
| POST | `/api/whatsapp/menu/select` | Process menu selection |

Main menu:
1. Book Appointment
2. Our Specialities
3. Hospital Services
4. Diagnostics
5. Home Services
6. Second Opinion
7. Location and Directions
8. Talk to Reception

Main Menu and Back navigation must be supported.

## 8. Hospital Information API

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/whatsapp/hospital/specialities` | List specialities |
| GET | `/api/whatsapp/hospital/doctors` | List doctors |
| GET | `/api/whatsapp/hospital/doctors/:id` | Doctor details |
| GET | `/api/whatsapp/hospital/services` | Hospital services |
| GET | `/api/whatsapp/hospital/diagnostics` | Tests and packages |
| GET | `/api/whatsapp/hospital/home-services` | Home services |
| GET | `/api/whatsapp/hospital/locations` | Addresses and directions |
| GET | `/api/whatsapp/hospital/links` | Website URLs and enquiry links |

Specialities:
- Orthopaedics
- Cardiology
- General Medicine
- Pulmonology
- General Surgery
- Sports Medicine
- Neuro and Spine Surgery
- Oncology
- Geriatrics
- Other

Hospital Services:
- Emergency
- ICU and Critical Care
- Surgery
- Dialysis
- Other approved services

Diagnostics:
- Lab Tests
- Imaging and Scans
- Health Packages
- Home Sample Collection

Home Services:
- Home Sleep Study
- Home Sample Collection
- Other approved home services

All information, prices, doctor details, availability, coverage and links must be verified before launch.

## 9. Follow-up API

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/whatsapp/followups/enroll` | Enroll eligible conversation |
| GET | `/api/whatsapp/followups/:conversationId` | Check follow-up status |
| POST | `/api/whatsapp/followups/cancel` | Cancel scheduled follow-up |
| POST | `/api/whatsapp/followups/process` | Process due follow-ups |

Rules:
- Explicit patient consent is required.
- Maximum one follow-up per eligible enquiry.
- Schedule 24 hours from the latest qualifying patient message.
- Only eligible incomplete enquiries may receive a follow-up.
- Cancel on patient reply, opt-out, emergency, staff handover, confirmed submission or resolution.
- Bot messages and website clicks do not reset the timer.
- Staff release does not restore a consumed follow-up.
- Permitted sending hours: 9 AM–7 PM IST.
- Outside sending hours, defer to the next permitted time.
- Use approved templates when required.
- Failed messages must be logged and flagged; no repeated retry sequence.

Follow-up message:

"Excelcare Hospital is following up on your recent enquiry. Would you like to continue or get assistance?"

Options:
- Resume
- Reception
- Already Submitted
- Stop

## 10. Reception Handover API

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/whatsapp/handover` | Request staff assistance |
| GET | `/api/whatsapp/handover/:conversationId` | Check handover status |
| PATCH | `/api/whatsapp/handover/:id/status` | Update handover status |
| POST | `/api/whatsapp/handover/:id/release` | Release conversation back to bot |
| POST | `/api/whatsapp/handover/:id/reply` | Store and send a staff reply for an active handover |

Handover process:
1. Patient requests reception.
2. Bot asks for a brief enquiry.
3. Patient sends enquiry.
4. Handover record is created.
5. Bot confirms the handover.
6. Automated follow-ups pause.
7. Staff handles the enquiry.
8. Staff may release the conversation back to automation.

## 11. Emergency API

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/whatsapp/emergency/trigger` | Trigger emergency response |
| GET | `/api/whatsapp/emergency/info` | Retrieve verified emergency details |

Emergency rules:
- Override every normal menu and workflow state.
- Send emergency instructions immediately.
- Provide verified emergency phone number and directions.
- Cancel pending follow-ups.
- Do not ask for doctor selection.
- Do not make the patient wait for a WhatsApp response.

Emergency message:

"For emergency assistance, call [VERIFIED EMERGENCY NUMBER] immediately. Please do not wait for a WhatsApp reply."

## 12. IIS CONNECT Provider Layer

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/whatsapp/provider/auth/test` | Test provider authentication |
| POST | `/api/whatsapp/provider/send` | Send through provider |
| POST | `/api/whatsapp/provider/template` | Send template through provider |
| POST | `/api/whatsapp/provider/media` | Upload/send media |
| GET | `/api/whatsapp/provider/status/:id` | Check provider message status |

These are Excelcare internal routes. They do not define IIS CONNECT endpoints or payloads. The current adapter's login and read routes came from existing project code; provider confirmation is still required. Live text, template and media sends stay disabled until IIS CONNECT supplies the corresponding API contract.

The internal webhook routes accept only Excelcare's normalized schema. Do not configure them with IIS CONNECT until its event payload and signature/shared-secret verification contract are confirmed.

Existing `whatsapp.service.js` handles provider login, token management and authenticated requests and should be reused.

## 13. Standard API Response Format

Success:

```json
{
  "success": true,
  "data": {},
  "message": "Request processed successfully"
}
```

Failure:

```json
{
  "success": false,
  "error": {
    "code": "CONVERSATION_NOT_FOUND",
    "message": "Conversation not found"
  }
}
```

Error codes:
- INVALID_REQUEST
- CONVERSATION_NOT_FOUND
- MESSAGE_SEND_FAILED
- PROVIDER_ERROR
- WORKFLOW_ERROR
- HANDOVER_FAILED

## 14. Database Entities

1. Patients — contact information and identifiers
2. Conversations — current state, consent, menu and status
3. Messages — inbound/outbound messages, timestamps, delivery status
4. Follow-ups — eligibility, schedule, sent/cancelled status
5. Handovers — staff assignment, enquiry, status and timestamps
6. Workflow Logs — state transitions, actions, errors and execution history

## 15. Overall Patient Journey

Incoming patient message
→ Find or create conversation
→ Check emergency/opt-out/handover
→ Determine workflow state
→ Welcome
→ Follow-up consent question
→ Main Menu
→ Patient selects one of eight options
→ Provide verified hospital information or website link
→ Resolve, handover or schedule eligible follow-up
→ Close conversation when resolved

## 16. Implementation Principles

- Excelcare workflow logic must not depend directly on IIS CONNECT.
- Provider integration stays isolated in the provider service.
- Messages must be logged.
- Incoming webhook events must be idempotent.
- Patient conversation state must persist in the database.
- Emergency and opt-out handling take priority.
- Hospital information must come from verified data.
- Follow-up eligibility must be checked again at send time.
- Do not assume a website link was submitted successfully without verification.
- Never expose provider credentials or tokens in API responses or logs.
