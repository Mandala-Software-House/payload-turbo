# IMPORTANT: Build context MUST be the monorepo root!
# Usage: docker build -f Dockerfile --build-arg APP_NAME=<app> -t <app>:latest .

# ==================== BASE STAGE ====================
FROM node:22-alpine AS base
RUN npm install -g corepack@latest
ENV COREPACK_INTEGRITY_KEYS=0

# ==================== DEPENDENCIES STAGE ====================
FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app

# Copy workspace configuration files
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY .npmrc ./

# Copy all package.json files to respect workspace structure
ARG APP_NAME

# Copy the specific app's package.json
COPY apps/${APP_NAME}/package.json ./apps/${APP_NAME}/package.json

# Copy all package package.json files (they might be dependencies)
COPY packages/ui/package.json ./packages/ui/package.json
COPY packages/eslint-config/package.json ./packages/eslint-config/package.json
COPY packages/typescript-config/package.json ./packages/typescript-config/package.json

# Install dependencies for THIS app and its dependencies
RUN corepack enable pnpm && \
    pnpm install --frozen-lockfile --filter=${APP_NAME}...

# ==================== BUILDER STAGE ====================
FROM base AS builder
WORKDIR /app

# Build arguments
ARG PAYLOAD_SECRET=dummy_secret
ARG MONGODB_URI
ARG APP_NAME
ARG TURBO_TOKEN
ARG TURBO_API
ARG TURBO_TEAM

# Set environment variables for build
ENV MONGODB_URI=${MONGODB_URI}
ENV NODE_ENV=production
ENV TURBO_TOKEN=${TURBO_TOKEN}
ENV TURBO_API=${TURBO_API}
ENV TURBO_TEAM=${TURBO_TEAM}

# Copy installed dependencies from deps stage
COPY --from=deps /app/node_modules ./node_modules
COPY --from=deps /app/apps/${APP_NAME} ./apps/${APP_NAME}
COPY --from=deps /app/packages ./packages

# Copy source code
# Copy workspace configs
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml turbo.json ./
COPY .npmrc ./

# Copy the specific app source code
COPY apps/${APP_NAME} ./apps/${APP_NAME}

# Copy all packages source (they might be dependencies)
COPY packages ./packages

# Build using Turborepo (only this app)
RUN corepack enable pnpm && \
    pnpm turbo run build --filter=${APP_NAME}

# Ensure public directory exists (create empty if not)
RUN mkdir -p ./apps/${APP_NAME}/public

# ==================== RUNNER STAGE ====================
FROM base AS runner
WORKDIR /app

# Runtime environment
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

# Create system user and group
RUN addgroup --system --gid 1001 nodejs && \
    adduser --system --uid 1001 nextjs

# Get APP_NAME for copying the right build
ARG APP_NAME

# Copy public assets (directory is guaranteed to exist from builder stage)
COPY --from=builder --chown=nextjs:nodejs /app/apps/${APP_NAME}/public ./public

# Copy Next.js standalone build
# Next.js standalone output copies all necessary files to .next/standalone/
COPY --from=builder --chown=nextjs:nodejs /app/apps/${APP_NAME}/.next/standalone ./

# Copy static assets
# Next.js needs the .next/static folder alongside the standalone output
COPY --from=builder --chown=nextjs:nodejs /app/apps/${APP_NAME}/.next/static ./apps/${APP_NAME}/.next/static

# Create data directory for Payload CMS uploads/media
RUN mkdir -p ./data && chown -R nextjs:nodejs /app

# Switch to non-root user for security
USER nextjs

# Expose port
EXPOSE 3000
ENV PORT=3000
ENV HOSTNAME=0.0.0.0
ENV APP_NAME=${APP_NAME}

# Start the application
# In monorepo, server.js is at apps/[app-name]/server.js
CMD node apps/${APP_NAME}/server.js
