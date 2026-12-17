# syntax=docker/dockerfile:1.7
# Build from uis/ with packages/shared as a named context (the backoffice imports ../../packages/shared):
#   docker build --build-context shared=packages/shared -f uis/Dockerfile -t nexova-uis uis
#   Per-app targets: --target website | --target backoffice
ARG NODE_VERSION=22

FROM node:${NODE_VERSION}-alpine AS base
ENV NEXT_TELEMETRY_DISABLED=1
WORKDIR /app

# Website: installs its own dependencies, builds, and keeps only production deps.
FROM base AS website-build
WORKDIR /app/uis/website
COPY website/package.json ./
RUN npm install
COPY website/ ./
RUN npm run build && npm prune --omit=dev

FROM base AS website
ENV NODE_ENV=production
WORKDIR /app/uis/website
COPY --from=website-build --chown=node:node /app/uis/website ./
USER node
EXPOSE 3000
CMD ["./node_modules/.bin/next", "start", "--hostname", "0.0.0.0", "--port", "3000"]

# Backoffice: installs its own dependencies in its folder, with packages/shared next to it.
FROM base AS backoffice-build
ARG NEXT_PUBLIC_API_URL=""
ENV NEXT_PUBLIC_API_URL=${NEXT_PUBLIC_API_URL}
WORKDIR /app/uis/backoffice
COPY backoffice/package.json ./
RUN npm install
COPY backoffice/ ./
COPY --from=shared . /app/packages/shared
# packages/shared imports react, next and cheerio; resolve them from the backoffice dependencies.
RUN rm -rf /app/packages/shared/node_modules /app/packages/shared/dist \
    && ln -s /app/uis/backoffice/node_modules /app/packages/shared/node_modules \
    && npm run build && npm prune --omit=dev

FROM base AS backoffice
ENV NODE_ENV=production
WORKDIR /app/uis/backoffice
COPY --from=backoffice-build --chown=node:node /app/uis/backoffice ./
USER node
EXPOSE 3001
CMD ["./node_modules/.bin/next", "start", "--hostname", "0.0.0.0", "--port", "3001"]

# Dev: both apps with their own dependencies. docker-compose bind-mounts the source over these folders.
FROM base AS dev
WORKDIR /app/uis/website
COPY website/package.json ./
RUN npm install
WORKDIR /app/uis/backoffice
COPY backoffice/package.json ./
RUN npm install
COPY --from=shared . /app/packages/shared
# Modules imported from packages/shared resolve up to /app/node_modules; point it at the backoffice
# dependencies so react/next load once (a second copy would break hooks).
RUN ln -s /app/uis/backoffice/node_modules /app/node_modules
COPY --chmod=755 dev.sh /app/dev.sh
EXPOSE 3000 3001
CMD ["/app/dev.sh"]

# Default target: both apps in one container (website on 3000, backoffice on 3001).
FROM base AS uis
ENV NODE_ENV=production
COPY --from=website-build --chown=node:node /app/uis/website /app/uis/website
COPY --from=backoffice-build --chown=node:node /app/uis/backoffice /app/uis/backoffice
COPY --chmod=755 start.sh /app/start.sh
USER node
EXPOSE 3000 3001
CMD ["/app/start.sh"]
