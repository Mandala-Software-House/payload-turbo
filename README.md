# Payload Turbo Monorepo

A Turborepo monorepo for building Payload CMS applications with Next.js, TypeScript, and Tailwind CSS v4. Includes two Payload templates and a shared Storybook component library.

## What's inside?

```
.
├── apps/
│   ├── storybook/                    # Storybook v9 component explorer (port 6006)
│   └── templates/
│       ├── payload-app-template/     # Payload CMS + custom admin navigation
│       └── payload-blank-template/   # Minimal Payload CMS starter
├── packages/
│   ├── ui/                           # Shared React component library (@repo/ui)
│   ├── eslint-config/                # Shared ESLint configurations (@repo/eslint-config)
│   └── typescript-config/            # Shared TypeScript configurations (@repo/typescript-config)
├── .husky/                           # Git hooks (lint-staged, commitlint)
├── turbo.json                        # Turborepo pipeline config
└── package.json                      # Root workspace config
```

## Tech Stack

- [Turborepo](https://turbo.build/repo) v2 — monorepo build system with task caching
- [Next.js](https://nextjs.org/) 15 — React framework (App Router)
- [Payload CMS](https://payloadcms.com/) v3 — headless CMS with built-in admin
- [TypeScript](https://www.typescriptlang.org/) — full type safety across all apps/packages
- [Tailwind CSS v4](https://tailwindcss.com/) — utility-first styling
- [Storybook](https://storybook.js.org/) v9 — component documentation and visual testing
- [pnpm](https://pnpm.io/) v9 — fast, disk-efficient package manager

---

## Apps

### `apps/storybook`

Storybook v9 instance that consumes the `@repo/ui` shared component library. Used to develop, document, and visually test UI components in isolation.

- **Port:** `6006`
- **Framework:** `@storybook/nextjs-vite`
- **Testing:** Vitest + Playwright (via `@storybook/addon-vitest`)
- **Visual regression:** Chromatic integration

### `apps/templates/payload-blank-template`

Minimal Payload CMS starter — the cleanest possible foundation to build from.

**Includes:**

- Payload CMS v3 with MongoDB adapter
- Next.js App Router with `(frontend)` and `(payload)` route groups
- `Users` collection (auth-enabled, admin access)
- `Media` collection (uploads with image resizing via sharp)
- Lexical rich text editor
- Payload Cloud plugin
- Docker Compose for local MongoDB
- GraphQL endpoint

**Use this when:** you want a clean slate with no opinions beyond the Payload essentials.

### `apps/templates/payload-app-template`

Full-featured Payload CMS template with custom admin UI customization. Extends the blank template with a custom admin navigation component.

**Everything in blank template, plus:**

- Custom `AdminNavbar` component replacing Payload's default nav
  - Collapsible hamburger menu
  - Nav icon mapping
  - Client/server split for performance
- Pre-wired component override in `payload.config.ts` via `admin.components.Nav`

**Use this when:** you want a starting point for an app that needs a branded or heavily customized Payload admin panel.

### Key differences between templates

| Feature                     | `payload-blank-template` | `payload-app-template` |
| --------------------------- | ------------------------ | ---------------------- |
| Custom admin nav            | —                        | ✓ (`AdminNavbar`)      |
| Nav hamburger toggle        | —                        | ✓                      |
| Component overrides example | —                        | ✓                      |
| Collections (Users, Media)  | ✓                        | ✓                      |
| MongoDB + Mongoose adapter  | ✓                        | ✓                      |
| Lexical editor              | ✓                        | ✓                      |
| Docker Compose              | ✓                        | ✓                      |
| GraphQL                     | ✓                        | ✓                      |

---

## Packages

### `@repo/ui`

Shared React component library built with Tailwind CSS v4 and Radix UI primitives. Consumed by both Storybook and any app in the monorepo.

- Components, hooks, and utilities exported from `packages/ui/src/`
- Exports global CSS and PostCSS config for Tailwind setup
- Built on `@radix-ui/react-slot`, `clsx`, `tailwind-merge`, `class-variance-authority`, `lucide-react`, `next-themes`, `zod`

### `@repo/eslint-config`

Shared ESLint configurations. Provides configs for:

- `./base` — base rules
- `./next` — Next.js apps
- `./payload` — Payload CMS apps
- `./react-internal` — internal React packages

### `@repo/typescript-config`

Shared `tsconfig` base files:

- `base.json` — generic TypeScript config
- `nextjs.json` — Next.js app config
- `react-library.json` — React component library config

---

## Getting Started

### Prerequisites

- Node.js >= 18
- pnpm >= 9.0.0

### Install

```bash
pnpm install
```

### Development

```bash
# Run all apps (storybook + any non-template apps)
pnpm dev

# Run only Storybook
pnpm dev:storybook

# Run a specific Payload template
pnpm dev:template:blank
pnpm dev:template:app

# Run everything including templates
pnpm dev:all
```

### Build

```bash
# Build all non-template apps
pnpm build
```

### Other commands

```bash
pnpm lint          # Lint all workspaces
pnpm lint:fix      # Lint and auto-fix
pnpm check-types   # TypeScript type checking
pnpm format        # Prettier format
pnpm format:check  # Check formatting
pnpm test          # Unit tests
pnpm test:e2e      # End-to-end tests (Playwright)
```

---

## Using Templates

Templates live in `apps/templates/` and are intentionally excluded from the monorepo's default `build`/`dev`/`test` pipelines. They are standalone Payload CMS apps meant to be copied and used as the starting point for a new workspace.

### Copy a template into a new workspace

Use Turborepo's built-in generator to copy any existing workspace:

```bash
# Interactive — pick any workspace to copy
turbo gen workspace --copy

# Copy the blank Payload template
turbo gen workspace --copy payload-blank-template

# Copy the full app template
turbo gen workspace --copy payload-app-template

```

You will be prompted for the new workspace name and destination. The generator copies all files and updates `package.json` names automatically.

### Create an empty workspace

```bash
turbo gen workspace
```

### After copying a Payload template

1. `cd apps/<your-new-app>`
2. `cp .env.example .env`
3. Set `DATABASE_URI` and `PAYLOAD_SECRET` in `.env`
4. Start MongoDB — either locally or via Docker:
   ```bash
   docker-compose up -d
   ```
5. `pnpm dev` (from the repo root, filtered to your app):
   ```bash
   turbo dev --filter=<your-app-name>
   ```
6. Open `http://localhost:3000/admin` to create your first admin user.

### After copying Storybook

1. `cd apps/<your-new-storybook>`
2. Update the `@repo/ui` dependency if you've renamed the UI package, or point it at your own component library.
3. `pnpm dev` from the root, or:
   ```bash
   turbo dev --filter=<your-storybook-name>
   ```
4. Open `http://localhost:6006`

---

## Code Quality

### Commit convention

This project uses [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: add new feature
fix: bug fix
docs: documentation changes
style: code formatting
refactor: code refactoring
test: add or update tests
chore: maintenance tasks
ci: CI/CD changes
```

### Hooks

- **pre-commit:** runs lint-staged (Prettier formatting)
- **pre-push:** runs type checking and tests

---

## Learn More

- [Turborepo Documentation](https://turbo.build/repo/docs)
- [Payload CMS Documentation](https://payloadcms.com/docs)
- [Next.js Documentation](https://nextjs.org/docs)
- [Storybook Documentation](https://storybook.js.org/docs)
