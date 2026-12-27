# HACKNOVA 2027 · College Fest

![From sign-up to QR pass · Event platform](docs/cover.svg)

A festival website where students can browse events, plan their day, register for multiple activities and save a QR entry pass. Returning participants can retrieve a pass using their ticket ID, email or phone number.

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

Use a separate Supabase test project and fictional attendee details. Configure both clients before trying the form because the [browser service](frontend/src/services/apiService.js) can fall back to a direct database insert if the server is unreachable.

| Context | Settings |
| --- | --- |
| Backend environment | `SUPABASE_URL`, `SUPABASE_ANON_KEY` and `PORT=5000` |
| Frontend environment | `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` and `VITE_API_BASE_URL=http://localhost:5000/api` |

Use shell variables or local overrides. Check the fallback settings in the [server client](backend/supabaseClient.js) and [browser client](frontend/src/services/supabaseClient.js). Keep privileged keys out of the frontend and Git.

> [!IMPORTANT]
> Before creating a test database, adapt [schema.sql](backend/schema.sql) to match [the registration handler](backend/server.js). The insert sends `full_name` and `academic_year` where the SQL declares `name` and `year`. The SQL also requires `total_fee`, which the insert omits. Align the names and supply a fee or make that field optional. Review the public read policy on registrations before collecting personal data.

Run `npm run dev:backend` in one terminal and `npm run dev:frontend` in another, both at the root. Open the localhost URL printed by Vite and check [API health](http://localhost:5000/api/health). Register a test entry, download its pass and try retrieving it by ticket ID.

## Build and hosting

`npm run build` builds the React frontend. [render.yaml](render.yaml) uses `npm run render-build` to install both packages and build the client, then `npm start` to serve the API and compiled site together.
