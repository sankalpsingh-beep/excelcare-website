# WhatsApp backend

The WhatsApp API is mounted at `/api/whatsapp` in the existing Express server. It uses SQLite through Node's built-in `node:sqlite`; there are no added package dependencies. Use Node 24 for local development. SQLite currently emits Node's experimental-feature warning.

## Local setup

1. Copy the root `.env.example` to `.env`.
2. Set `WHATSAPP_ADMIN_TOKEN` and `IIS_CONNECT_WEBHOOK_SECRET` to independent, high-entropy values. Provider credentials are optional while mock mode is enabled; configure `IIS_CONNECT_EMAIL` (or `IIS_CONNECT_USERNAME`) and `IIS_CONNECT_PASSWORD` only in the local `.env` file.
3. Keep `WHATSAPP_MOCK_MODE=true` for local work. No WhatsApp messages are sent in mock mode.
4. The supplied appointment and Maps URLs are in `hospital.knowledge.json` with `CONFIGURED` status. The Reception phone supplied for this chat is also stored there as `CONFIGURED`. Update that file when hospital staff provide more information. Only records explicitly marked `VERIFIED` should be described as verified clinical, operational, doctor, team, or contact information.
5. `hospital.knowledge.json` supports speciality, service, diagnostic, and home-service descriptions; doctor profiles; verified doctor associations; verified service/diagnostic/home-service team associations; links; contacts; and verification metadata. Leave missing records empty. Doctor objects should include only confirmed fields (`id`, `name`, `verificationStatus`, `specialities`, `qualifications`, `experience`, `timings`, `profileUrl`). Associations reference doctor IDs.
6. The configured doctor roster is based on the current `src/pages/Doctors.jsx` department and qualification entries, cross-checked against `src/utils/appointmentDoctorOptions.js` where a matching option exists. The WhatsApp menu continues to use its configured ten specialities; unsupported departments are not grouped into “Other.” Doctor timings and profile URLs are omitted unless a source record supports them.
5. Start the server with `npm run server`. The schema is applied automatically at startup. The database defaults to `server/data/whatsapp.sqlite` and is ignored by Git.

Use the API with `Authorization: Bearer <WHATSAPP_ADMIN_TOKEN>` or `x-admin-token: <WHATSAPP_ADMIN_TOKEN>` for administrative routes. The two webhook endpoints require `x-webhook-secret: <IIS_CONNECT_WEBHOOK_SECRET>`. Do not expose either secret in frontend code.

## Tests

Run the workflow, persistence, idempotency, emergency, scheduling, provider-mock, and API security tests with:

```powershell
npm test
```

Tests use in-memory or temporary SQLite databases and never send real WhatsApp messages.

## Implemented route groups

- `GET /health` and protected `GET /health/provider`
- Protected incoming and delivery status webhooks at `POST /webhook/incoming` and `POST /webhook/status`
- Protected conversation listing, retrieval, history, state update, close, and workflow reset
- Protected message text, template, media, and status routes
- Protected workflow process/menu selection/state routes
- Protected follow-up listing, enrollment, cancellation, and manual processing
- Protected reception handover create/list/update/release routes
- Protected reception reply route at `POST /handover/:id/reply`. Conversation history is available from `GET /conversations/:id/history`; handover replies are stored in that same history. Active handovers pause routine bot replies while still persisting patient messages; emergency messages override the pause.
- Hospital knowledge routes return only configured verified records; the protected `/hospital/knowledge` route also reports unverified configured options
- Protected IIS CONNECT authentication, template, balance, and provider-send operations
- Emergency trigger and emergency information routes

Management endpoints are unavailable until an admin token is configured. The shared admin token is a local administrative gate, not a staff identity system. Keep it server-side. The legacy JSON lead read, update, delete, and export endpoints also require `LEADS_ADMIN_TOKEN` (or `WHATSAPP_ADMIN_TOKEN`); public lead submission is rate limited.

## Persistence and follow-ups

The SQLite schema is in `migrations/001_initial.sql` and is applied at startup. Follow-ups are stored persistently and processed by a single in-process worker every minute. Scheduling begins 24 hours after the latest qualifying patient message and defers delivery to 9:00 AM–7:00 PM IST. The worker rechecks consent and eligibility before sending. Since the follow-up is due after the 24-hour customer-service window, an approved template name must be configured. Failed/unknown outcomes are not automatically retried.

Run one backend process against a persistent local disk. For multi-instance deployment, move the store and worker lock/claim coordination to a shared production database/queue before scaling out.

## IIS CONNECT contract status

The IIS CONNECT portal at `https://iissms.com/login` and its linked API descriptions confirm `POST /api/v1/auth/login` with form-encoded `email` and `password`, returning a bearer token. The authenticated portal client confirms direct text sending with `POST /api/v1/whatsapp/send` and JSON `{ "wa_id": "<digits>", "message_body": "<text>" }`. The adapter uses this contract for text messages. A successful send response is treated as provider acceptance; it is not proof of delivery or appointment completion. Template and media sending remain disabled because their direct-chat contracts were not confirmed.

The authenticated portal exposes `POST /api/v1/wa/get_incoming_messages?page=<page>&limit=<limit>` for listing incoming messages. Its observed record fields include `wa_id`, `contact_name`, `message_type`, `message_body`, `message_id`, and `timestamp`. This is a pull/list API, not evidence of a webhook callback. The portal UI inspected during this task did not expose inbound webhook or direct-message status callback settings. Do not register the Excelcare normalized webhook routes with IIS CONNECT until the provider confirms callback support, payload format, signature/authentication method, retry behavior, and status event contract. The Excelcare endpoints' `x-webhook-secret` is only a local shared-secret check, not a verified IIS CONNECT signature.

Mock mode remains the default (`WHATSAPP_MOCK_MODE=true`). Do not disable it until the account sender identity is confirmed and IIS CONNECT supplies the inbound callback configuration or Excelcare explicitly implements a safe polling consumer. No real WhatsApp messages were sent during verification. The account metadata endpoint exposed an account phone field, but it did not match the sender value checked for this project; verify the WhatsApp sender assignment in IIS CONNECT before enabling sends.

GET requests may be retried once after a 401 using a refreshed token. Non-idempotent requests are not automatically retried. Credentials and response bodies are not logged. Tests replace network requests with mocks and never send WhatsApp messages.

## Run and preview

1. Copy `.env.example` to `.env`, set independent random values for `WHATSAPP_ADMIN_TOKEN` and `IIS_CONNECT_WEBHOOK_SECRET`, put the IIS CONNECT login only in `.env`, and leave `WHATSAPP_MOCK_MODE=true`.
2. Run `npm run server` and `npm run dev` in separate terminals.
3. Open `/whatsapp`, select **Say hello**, answer YES or NO, and use the quick replies. Use Reset chat to clear the isolated in-memory session.
4. For admin endpoints, send `Authorization: Bearer <WHATSAPP_ADMIN_TOKEN>`. Never enter that token into the frontend.

The hospital-provided speciality/service choices are returned with `CONFIGURED` status and are not represented as verified facts. Location and link endpoints include only configured verified values. Reception requests create a durable local outbox entry (`LOCAL_OUTBOX`, `PENDING`) linked to each handover. No external notification is sent; the bot explicitly says so. An email, SMS, or staff dashboard integration requires an approved destination and delivery mechanism.
