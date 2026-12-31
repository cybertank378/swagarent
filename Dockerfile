# Files: Dockerfile
# Multi-stage production Dockerfile untuk Swagarent (Next.js 16 + Prisma + PM2)

FROM node:24-alpine AS base
WORKDIR /app
RUN apk add --no-cache libc6-compat openssl wget

# 1. Install dependencies
FROM base AS deps
COPY package.json package-lock.json ./
COPY prisma ./prisma/
COPY prisma.config.ts ./
RUN npm ci --fetch-retries=5 --fetch-retry-mintimeout=20000 --fetch-retry-maxtimeout=120000

# 2. Build application
FROM base AS builder
ARG NEXT_PUBLIC_APP_URL=https://www.swagarent.id
ENV NEXT_PUBLIC_APP_URL=${NEXT_PUBLIC_APP_URL}
ENV NEXT_TELEMETRY_DISABLED=1

COPY --from=deps /app/node_modules ./node_modules
COPY . .

RUN npx prisma generate
RUN npm run build

# 3. Production runner (PM2)
FROM base AS runner
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=7000
ENV HOSTNAME=0.0.0.0

RUN npm install -g pm2

RUN mkdir -p /app/storage/uploads /app/storage/private /app/backups

COPY --from=builder /app/package.json ./package.json
COPY --from=builder /app/package-lock.json ./package-lock.json
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/prisma ./prisma
COPY --from=builder /app/prisma.config.ts ./prisma.config.ts
COPY --from=builder /app/src/generated ./src/generated
COPY --from=builder /app/tsconfig.json ./tsconfig.json
COPY --from=builder /app/next.config.ts ./next.config.ts
COPY --from=builder /app/ecosystem.config.cjs ./ecosystem.config.cjs

EXPOSE 7000

HEALTHCHECK --interval=15s --timeout=5s --start-period=25s --retries=3 \
  CMD wget -qO- http://127.0.0.1:7000/api/health || exit 1

CMD ["pm2-runtime", "start", "ecosystem.config.cjs"]
