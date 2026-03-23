# Payload App Template

A Payload CMS template with a custom admin navigation component. Built on top of the blank template with UI customization examples pre-wired.

## What's included

- Payload CMS v3 with MongoDB adapter
- Next.js 15 App Router with `(frontend)` and `(payload)` route groups
- **Custom `AdminNavbar`** component replacing Payload's default sidebar nav
  - Collapsible hamburger toggle
  - Icon mapping per collection
  - Client/server component split
- `Users` collection — auth-enabled, grants admin panel access
- `Media` collection — file uploads with image resizing (sharp)
- Lexical rich text editor
- GraphQL endpoint + playground
- Payload Cloud plugin
- Docker Compose for local MongoDB
- Playwright E2E tests
- Vitest integration tests

## Quick start

### 1. Environment setup

```bash
cp .env.example .env
```

Edit `.env` and set:

```env
DATABASE_URI=mongodb://127.0.0.1/payload-app
PAYLOAD_SECRET=your-secret-here
```

### 2. Start MongoDB

**Option A — Docker (recommended for local dev):**

```bash
docker-compose up -d
```

**Option B — local MongoDB:** make sure MongoDB is running and `DATABASE_URI` points to it.

### 3. Install and run

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000/admin](http://localhost:3000/admin) and create your first admin user.

## Admin customization

The custom `AdminNavbar` is registered in `src/payload.config.ts`:

```ts
admin: {
  components: {
    Nav: {
      path: '@/components/AdminNavbar#AdminNavbar',
    },
  },
},
```

The component lives in `src/components/AdminNavbar/` and consists of:

| File               | Purpose                                    |
| ------------------ | ------------------------------------------ |
| `index.tsx`        | Server component — fetches nav preferences |
| `index.client.tsx` | Client component — handles interactivity   |
| `NavWrapper/`      | Layout wrapper for the nav                 |
| `NavHamburger/`    | Collapsible toggle button                  |
| `getNavPrefs.ts`   | Reads Payload nav preferences from cookies |
| `navIconMap.ts`    | Maps collection slugs to icons             |

To add icons for new collections, update `navIconMap.ts`.

## Collections

### Users

Auth-enabled collection. Users created here can log into the Payload admin panel. See [Payload Auth docs](https://payloadcms.com/docs/authentication/overview).

### Media

Upload-enabled collection with pre-configured image sizes and focal point support. Handled by `sharp` for resizing.

## Testing

```bash
# Unit / integration tests
pnpm test

# E2E tests (requires running dev server)
pnpm test:e2e
```

## Deployment

Set the following environment variables in your hosting provider:

- `DATABASE_URI` — MongoDB connection string
- `PAYLOAD_SECRET` — random secret string (used to sign JWTs)
- `NEXT_PUBLIC_SERVER_URL` — public URL of your deployed app

For managed hosting, see [Payload Cloud](https://payloadcms.com/cloud) or deploy to Vercel/Railway.

## Questions

- [Payload Discord](https://discord.com/invite/payload)
- [Payload GitHub Discussions](https://github.com/payloadcms/payload/discussions)
- [Payload Docs](https://payloadcms.com/docs)
