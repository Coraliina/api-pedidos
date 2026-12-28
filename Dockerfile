# Versión fija: la misma imagen base en el codespace, en Actions y en Render.
FROM node:24.24.0-alpine3.25

ENV NODE_ENV=production
WORKDIR /app

# Dependencias antes del código: esta capa se reutiliza mientras no cambie package-lock.json.
COPY package.json package-lock.json ./
RUN npm ci --omit=dev && npm cache clean --force

COPY src ./src

# Usuario sin privilegios incluido en la imagen oficial de Node.js.
USER node

EXPOSE 3000
CMD ["node", "src/index.js"]
