# Operations Leadership Coaching Website

A clean, mobile-friendly Next.js landing page for an independent operations leadership coaching business. The site includes a landing page, service package cards, compliance-safe disclaimer language, and a client intake form.

## Tech Stack

- Next.js
- React
- Tailwind CSS
- TypeScript

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Pages

- `/` - landing page with hero, services, audience, process, founder background, disclaimer, and booking CTA
- `/intake` - client intake form

## Intake Form Storage

For local development, intake submissions are saved to `submissions.json` in the project root. This file is ignored by Git so client information is not committed by accident.

The local JSON file is intended for development only. Before using the form in production, replace the storage logic in `app/api/intake/route.ts` with a production data store.

### Replacing Local JSON Later

Common options:

- Airtable: create a base with matching form fields, add an Airtable API token as an environment variable, and replace the file write with a request to the Airtable API.
- Google Sheets: create a Google Cloud service account, share the target sheet with that service account, store credentials securely in environment variables, and append each submission as a new row.
- Supabase: create a table for intake submissions, add `NEXT_PUBLIC_SUPABASE_URL` and a server-side Supabase key to environment variables, and insert submissions from the API route.

For any production option, keep the API route server-side, validate required fields, and avoid exposing private API keys in client-side code.

## Build

Create a production build:

```bash
npm run build
```

Start the production server:

```bash
npm start
```

## Deploying to Vercel

This project is deploy-ready for Vercel:

1. Push the repository to GitHub.
2. Import the repository in Vercel.
3. Add any production form-storage environment variables.
4. Deploy.

Note: Vercel serverless functions do not provide durable local file storage. Replace `submissions.json` storage before accepting real client submissions in production.

## Compliance Note

The site uses independent coaching language and avoids employer logos, employer branding, endorsement claims, or official affiliation claims.
