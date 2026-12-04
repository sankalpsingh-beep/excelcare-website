# ExcelCare Hospital Website

React and Vite website for ExcelCare Hospital, Banashankari, Bengaluru. It presents hospital services, specialities, doctors, patient information, and appointment requests. This README is the starting point for developers taking over day-to-day edits.

## Getting started

Requirements: Node.js and npm, plus access to this repository. Use the Node version specified by the project or team, if one is configured.

```powershell
git clone <https://github.com/Chaithanya15/excelcare-website>
cd <REPOSITORY_FOLDER>
npm ci
npm run dev
```

Open the local URL printed by Vite. Run `npm run` to see the scripts actually defined in `package.json`; before submitting a change, run the available build and lint scripts (typically `npm run build` and `npm run lint`). The repository URL, production URL, and deployment procedure should be filled in by the project owner.

### WhatsApp chat preview

The WhatsApp backend uses Node 24 and SQLite. Copy `.env.example` to `.env`, set separate random `WHATSAPP_ADMIN_TOKEN` and `IIS_CONNECT_WEBHOOK_SECRET` values, and keep `WHATSAPP_MOCK_MODE=true`. Start `npm run server` in one terminal and `npm run dev` in another, then open `/whatsapp`. Use **Say hello**, answer the consent prompt, and follow the quick replies. The local preview uses isolated in-memory sessions; it does not store patient conversations or send WhatsApp messages. See [the WhatsApp backend guide](server/whatsapp/README.md) for API and configuration details.

### Vercel deployment readiness

The Vite frontend can be hosted on Vercel. `vercel.json` rewrites client-side routes to `index.html`, and both `/whatsapp` and `/whatsapp-demo` open the chatbot preview. Configure `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, and `VITE_WHATSAPP_API_BASE_URL` in Vercel; the last value must point to the separately hosted backend API and end in `/api/whatsapp`. The Supabase anon key is browser-visible by design; protect data with Supabase RLS and never use a service-role key here.

The Express backend is not deployed by this Vercel static build. Do not package it as a serverless function without redesigning persistence and scheduling: it writes SQLite and lead JSON files, starts a process-local follow-up worker, and keeps preview sessions and rate limits in memory. Host it as a persistent Node service with a durable disk, set `CORS_ALLOWED_ORIGINS` to the exact website origins, and retain `WHATSAPP_MOCK_MODE=true`. Set backend-only admin/webhook secrets in that host's environment. IIS CONNECT inbound webhook and status callback contracts are still unconfirmed; do not configure live messaging or webhook delivery until the provider confirms them. The connected Vercel project's production branch must be checked in its dashboard; this repository alone cannot establish that setting.

## Project map

The following paths are visible in the current project screenshots. Consult `src/App.jsx` for the actual routes and component wiring.

| Location | Purpose |
| --- | --- |
| `src/components/home/` | Home page sections including hero, specialities, health packages, quick actions, testimonials, and trust bar |
| `src/components/layout/` | Navbar, mobile menu, and footer |
| `src/components/ui/` | Shared button, container, lazy section, and scroll helpers |
| `src/layouts/MainLayout.jsx` | Shared page layout |
| `src/pages/DoctorsProfile/` | Doctor profile pages |
| `src/pages/Services/` | Service pages such as dialysis, emergency, ICU, laboratory, pharmacy, imaging, and home care |
| `src/pages/Specialities/` | Speciality pages such as cardiology, ESMI, general surgery, nephrology, orthopaedics, and pulmonology |
| `src/pages/VisitorInformation.jsx` | Visitor information |
| `src/utils/appointmentDoctorOptions.js` | Appointment doctor options |
| `src/utils/leadStorage.js` and `supabaseLeadService.js` | Lead handling; inspect these before changing form or dashboard behaviour |
| `src/assets/` | Source-controlled assets; check references before renaming or deleting images |
| `src/App.jsx`, `src/App.css`, `src/index.css` | Application routes and global styling |
| `public/robots.txt` or root `robots.txt` | Search crawler rules; check actual served location before editing |

The screenshots also show `README.txt`, `RouteExample.jsx`, and `ServicePageLayout.jsx` under Services. Confirm whether these are used before editing or removing them.

## Design and content rules

- ExcelCare brand teal: **`#0D8182`**. Gold accent: **`#D7B56D`**.
- Prioritise mobile screens: clear section hierarchy, readable text, and easy-to-use menus and buttons.
- Keep hospital names, doctor details, OPD timings, medical claims, service capacity, and contact information subject to project-owner approval before publication.
- Check desktop and mobile after changing navigation, carousels, forms, or page layouts.
- Keep doctor photos and profile names consistent across the directory and detail pages. Do not remove an image merely because it appears unused without checking references.

## Appointments and data

Appointment requests and leads involve Supabase-related code. Before modifying forms or the dashboard, trace the entire path: form fields, validation, submission, database access, notification behaviour, and dashboard status updates. Test with an approved non-patient test record and confirm it appears correctly in the dashboard. Never put patient data in a pull request, screenshot, or development fixture.

The project has used lead statuses including New Lead, Contacted, Appointment Confirmed, Visited, Cancelled, and Not Responding. Confirm the current database and UI values before changing them. WhatsApp automation is a separate integration and should not be assumed to be live.

## Environment and credentials

Ask the project owner for the required environment-variable **names** and approved development values. Keep local `.env` files and password documents out of commits and pull requests. A Vite variable prefixed with `VITE_` is exposed to browser code; never put a database password or Supabase service-role key there.

The project folder screenshot shows a `.env` file and `Database password.docx`. Before inviting collaborators, the owner should verify that neither file is tracked or present in Git history:

```powershell
git ls-files -- .env "Database password.docx"
git check-ignore -v .env "Database password.docx"
```

If `git ls-files` lists a credential file, stop sharing access and have the owner remove it from the repository and rotate the affected credential. Do not paste secret values into issues or chat. An `.env.example` may be committed with placeholder variable names only.

## Change and approval workflow

The project owner reviews changes before they reach `main` or production.

```powershell
git switch main
git pull origin main
git switch -c update/short-task-name
# Make and test the change
git status -sb
git add <changed-files>
git commit -m "Describe the change"
git push -u origin update/short-task-name
```

Open a pull request into `main`. Include the request, changed pages, test results, and desktop/mobile screenshots. Wait for project-owner approval before merging. Production deployment is performed only by the authorised owner or a person explicitly delegated by them.

## Review checklist

- Requested content and spelling are correct and approved.
- Mobile and desktop layouts work; menus, links, and buttons are usable.
- Appointment form and dashboard still work when affected.
- Images load and no unrelated assets were deleted.
- Build and available lint checks pass.
- No credentials or patient details are included in the branch, PR, or screenshots.
- Deployment and post-deployment checks are recorded by the release owner.


