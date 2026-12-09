FROM node:24-alpine AS dependencies
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

FROM node:24-alpine AS build
WORKDIR /app
COPY --from=dependencies /app/node_modules ./node_modules
COPY . .
ENV NEXT_TELEMETRY_DISABLED=1
RUN test -f release.json || printf '{"commit":null,"builtAt":null}\n' > release.json
RUN npm run build && npm prune --omit=dev

FROM node:24-alpine AS runtime
WORKDIR /app
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 PORT=3000
RUN addgroup -S rm && adduser -S rm -G rm
COPY --from=build --chown=rm:rm /app/.next ./.next
COPY --from=build --chown=rm:rm /app/node_modules ./node_modules
COPY --from=build --chown=rm:rm /app/package.json ./package.json
COPY --from=build --chown=rm:rm /app/release.json ./release.json
COPY --from=build --chown=rm:rm /app/public ./public
COPY --from=build --chown=rm:rm /app/db ./db
USER rm
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=5s --start-period=30s --retries=3 CMD wget -q -O - http://127.0.0.1:3000/api/health/ready || exit 1
CMD ["npm", "run", "start"]
