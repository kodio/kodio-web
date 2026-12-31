FROM node:20-alpine

WORKDIR /app

RUN corepack enable && corepack prepare pnpm@9.10.0 --activate

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY web/package.json ./web/package.json
COPY cms/package.json ./cms/package.json

RUN pnpm install --frozen-lockfile --ignore-scripts

COPY . .
