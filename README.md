# HACKNOVA 2027 · College Fest

![From sign-up to QR pass · Event platform](docs/cover.svg)

A festival website where students can browse events, plan their day, register for multiple activities and save a QR entry pass. Returning participants can retrieve a pass using their email together with their phone number or ticket ID.

**[Event catalog](frontend/src/data/eventsData.js) · [Schedule](frontend/src/data/scheduleData.js) · [Registration form](frontend/src/components/Register.jsx) · [Ticket design](frontend/src/components/TicketModal.jsx)**

## From event discovery to entry

| Stage | What the app does |
| --- | --- |
| Explore | Displays event details, rules, team sizes, venues and fees alongside the festival schedule. |
| Register | Sends participant details and event IDs to Express. The server checks for an existing email and creates a ticket ID. |
| Save a pass | Renders a QR code and offers PNG and PDF downloads. |
| Return | Looks up a registration and reopens the pass. The site also includes vouchers and a photo gallery. |

## Run a local demo

Use Node.js 22.12+ and npm. From the project root, install both packages.

```sh
npm ci --prefix frontend
npm ci --prefix backend
```

Use a separate Supabase test project and fictional attendee details. For a new database, use [the schema](backend/schema.sql). Copy [backend/.env.example](backend/.env.example) to `backend/.env` and configure the server.

| Setting | Purpose |
| --- | --- |
| `SUPABASE_URL` | Supabase project URL |
| `SUPABASE_SECRET_KEY` | Server-only key for registration storage |
| `ADMIN_PASSWORD` | A long, unique password for the participant list. Without it, the list is disabled. |
| `PORT` | Defaults to 5000 |

Run `npm run dev:backend` and `npm run dev:frontend` in separate terminals from the root. Vite proxies `/api` to port 5000. Open the Vite address and check [API health](http://localhost:5000/api/health). Register a test entry, download its pass and retrieve it using email plus phone or ticket ID. Run `node --test backend/server.test.js` for a self-contained integration test.

## Existing deployments

1. Add the server variables above to the host's secret settings. Never prefix a secret with `VITE_`. The frontend uses same-origin API routes. Serve over HTTPS.
2. Deploy this version and verify registration, ticket lookup and admin access. The backend still accepts `SUPABASE_ANON_KEY` for migration only. Remove it after switching to the server key.
3. Apply [the access migration](backend/restrict-registrations.sql) in Supabase to revoke direct participant access. It requires the backend to have server access first. Check for additional policies or grants unique to your installation. Recheck the flows after migration.
4. Older schemas using `name`, `year` and a required `total_fee` need alignment with `full_name`, `academic_year` and optional fees before accepting new registrations. Do not recreate populated tables.

## Build and hosting

`npm run build` builds the React frontend. [render.yaml](render.yaml) uses `npm run render-build` to install both packages and build the client, then `npm start` to serve the API and compiled site together.
