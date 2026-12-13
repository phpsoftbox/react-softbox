FROM node:24-alpine@sha256:0b019592717d952c939500c73f855a8441f7b6d0b9ad4b4cdcaf086c7de477c4 AS build

WORKDIR /app
COPY package.json yarn.lock ./
RUN yarn install --frozen-lockfile --non-interactive

COPY src ./src
COPY playground/package.json playground/yarn.lock ./playground/
WORKDIR /app/playground
RUN yarn install --frozen-lockfile --non-interactive

COPY playground/index.html playground/avatar.png playground/tsconfig.json playground/vite.config.ts ./
COPY playground/src ./src
RUN yarn build

FROM nginx:alpine@sha256:15306c4d74667b1bc983f3683fd35331b2eceb1325c860df6905b568b3a0ebbb
COPY --from=build /app/playground/dist/ /usr/share/nginx/html/
