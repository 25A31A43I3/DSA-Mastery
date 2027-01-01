# ==============================================================================
# DSA Mastery – Production Dockerfile for Render (Next.js + Linux g++)
# ==============================================================================

# ---------- Stage 1: Install dependencies ----------
FROM node:20-bookworm-slim AS deps
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

# ---------- Stage 2: Build Next.js production bundle ----------
FROM node:20-bookworm-slim AS builder
WORKDIR /app

COPY --from=deps /app/node_modules ./node_modules
COPY . .

ENV NEXT_TELEMETRY_DISABLED=1
RUN npm run build

# ---------- Stage 3: Production runtime with Linux g++ ----------
FROM node:20-bookworm-slim AS runner
WORKDIR /app

# Install Linux g++ (with full libstdc++ / <bits/stdc++.h> support)
RUN apt-get update \
  && apt-get install -y --no-install-recommends g++ ca-certificates \
  && rm -rf /var/lib/apt/lists/*

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV HOSTNAME=0.0.0.0
ENV PORT=3000
ENV COMPILER_PROVIDER=auto
ENV ENABLE_LOCAL_COMPILER=true

# Copy only runtime artifacts
COPY --from=builder /app/package.json /app/package-lock.json ./
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/next.config.ts ./next.config.ts

# Ensure non-root `node` user owns runtime directories
RUN chown -R node:node /app
USER node

# Render injects $PORT at runtime
EXPOSE 3000
CMD ["sh", "-c", "npx next start -H 0.0.0.0 -p ${PORT:-3000}"]
