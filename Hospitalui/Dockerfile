FROM node:22-alpine AS build
WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

FROM node:22-alpine AS final
WORKDIR /app

EXPOSE 4000
ENV NODE_ENV=production

COPY --from=build /app/dist/hospital-ui ./dist/hospital-ui
CMD [ "node","dist/hospital-ui/server/server.mjs" ]





