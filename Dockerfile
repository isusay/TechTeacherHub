# ===== Builder =====
FROM node:20-alpine AS builder
WORKDIR /app

# Tools untuk build deps native (jika ada)
RUN apk add --no-cache python3 make g++ bash

# Hanya copy berkas dependency dulu biar cache efisien
COPY package.json package-lock.json ./

# Gunakan install yang toleran (tidak ketat seperti npm ci)
RUN npm install

# Copy seluruh source lalu build
COPY . .
# Build: vite build (frontend -> dist/public) + esbuild (server -> dist/index.js)
RUN npm run build

# ===== Runtime =====
FROM node:20-alpine AS production
WORKDIR /app

# Install hanya dependency produksi
COPY package.json package-lock.json ./
RUN npm install --omit=dev && npm cache clean --force

# Ambil hasil build saja (ringan & aman)
COPY --from=builder /app/dist ./dist

# Env dan port
ENV NODE_ENV=production
ENV PORT=5000
EXPOSE 5000

# Healthcheck sederhana (opsional)
HEALTHCHECK --interval=30s --timeout=5s --retries=5 CMD wget -qO- http://localhost:5000/ || exit 1

# Start server (sesuai script di package.json kamu)
CMD ["npm", "start"]
