FROM node:18-alpine

WORKDIR /app

# Copy backend package files
COPY backend/package.json backend/package-lock.json* ./backend/

# Copy frontend package files
COPY frontend/package.json frontend/package-lock.json* ./frontend/

# Install backend dependencies
WORKDIR /app/backend
RUN npm install --omit=dev

# Install frontend dependencies
WORKDIR /app/frontend
RUN npm install

# Copy backend source
COPY backend/src /app/backend/src

# Copy frontend source and config
COPY frontend/src /app/frontend/src
COPY frontend/index.html /app/frontend/
COPY frontend/vite.config.js /app/frontend/
COPY frontend/tailwind.config.js /app/frontend/
COPY frontend/postcss.config.js /app/frontend/

# Build frontend
RUN npm run build

WORKDIR /app/backend

# Expose port
EXPOSE 3000

# Start backend
CMD ["node", "src/server.js"]
