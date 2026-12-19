# TaskFlow

TaskFlow is a task manager built with Next.js App Router. Users can create an account, organize personal tasks on a three-column board, and change task status by dragging cards or using the status selector.

## Selected stack

- **Application:** Next.js 15, React 19, TypeScript
- **Styling:** project CSS (`globals.css` and `extra.css`)
- **Authentication:** email and password, bcrypt password hashes, signed JWT in an HTTP-only cookie
- **ORM and database:** Prisma with PostgreSQL (Neon recommended for hosting)
- **Advanced feature:** drag-and-drop task board

Tailwind CSS and third-party OAuth providers are not currently part of this implementation. The Activity and Team pages are informational UI and do not yet provide persisted activity history or collaboration.

## Run locally

1. Install dependencies with `npm install`.
2. Create a PostgreSQL database and copy its pooled URL to `DATABASE_URL` and direct URL to `DIRECT_URL` in `.env`; set a private `AUTH_SECRET`. Keep `.env` out of source control.
3. Run `npm run db:migrate` to create/update the development schema.
4. Run `npm run dev` and open `http://localhost:3000`.

Useful commands:

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run typecheck` | Check TypeScript types |
| `npm run lint` | Run ESLint |
| `npm run db:generate` | Generate the Prisma client |
| `npm run db:migrate` | Create and apply a development migration |
| `npm run db:deploy` | Apply committed migrations to the configured deployment database |
| `npm run build` | Build the production app |

## API overview

- `POST /api/auth/register` — create an account and session
- `POST /api/auth/login` — create a session
- `POST /api/auth/logout` — clear the session cookie
- `GET /api/auth/me` — return the authenticated user
- `GET, POST /api/tasks` — list or create the signed-in user's tasks
- `GET, PUT, DELETE /api/tasks/:id` — access or modify one of that user's tasks

Task API endpoints require a valid session and scope task queries to the authenticated user.

## Before production deployment

- Configure `DATABASE_URL` (pooled) and `DIRECT_URL` (direct) plus a unique, high-entropy `AUTH_SECRET` in the deployment provider's environment settings; never commit real credentials.
- Run `npm run db:deploy` once against the production database after setting up the initial migration. Keep Preview and Production databases separate.
- Confirm the app can register, sign in, and retain tasks after redeployment.
- Build and manually review the deployed app, including mobile layout and unauthenticated access.

The existing local SQLite file is not automatically copied into PostgreSQL; export/import any local accounts and tasks you need to keep before switching your local `.env` to Neon. Production deployment is not complete until the database, environment variables, and Vercel project are configured.
