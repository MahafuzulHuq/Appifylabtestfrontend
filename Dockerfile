FROM node:22-alpine AS deps

RUN apk add --no-cache libc6-compat
WORKDIR /app

# Copy package management files
COPY package.json package-lock.json* ./

# 💡 THE FOOLPROOF FIX: Force a clean install bypassing the nested Windows lockfile constraints
RUN npm install --legacy-peer-deps

# --- STAGE 2: Build the Application ---
FROM node:22-alpine AS builder
WORKDIR /app

# Pull in installed node_modules from the dependencies stage
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Build the Next.js production files
RUN npm run build

# --- STAGE 3: Production Runner ---
FROM node:22-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production

# Security Best Practice: Run the container with a non-root system user
RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

# Copy only the necessary deployment assets from the build stage
COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next ./.next
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./package.json

USER nextjs

# Expose port 3000 inside the container network
EXPOSE 3000

ENV PORT=3000
ENV HOSTNAME="0.0.0.0"

# Pure Next.js production boot command
CMD ["npm", "start"]