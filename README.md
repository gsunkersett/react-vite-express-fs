# Coffee Tracker - Full Stack Application

A minimal, single-user coffee consumption tracker built with React, Vite, Express, and deployed as a Docker container.

## Features

- 📊 Track daily coffee consumption in cups
- 📅 View and edit historical data
- 🔄 Simple increment button (+1 cup)
- 🌍 UTC storage with local timezone display
- 🐳 Docker-ready for easy deployment

## Project Structure

```
react-vite-express-fs/
├── backend/
│   ├── src/
│   │   ├── server.js          # Express API server
│   │   └── data.json          # JSON file storage
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── App.jsx            # React main component
│   │   └── main.jsx           # React entry point
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
├── Dockerfile                 # Multi-stage Docker build
├── docker-compose.yml
└── README.md
```

## Development

### Prerequisites
- Node.js 18+
- npm or yarn

### Running Locally

1. **Install dependencies:**
   ```bash
   cd backend && npm install && cd ../frontend && npm install && cd ..
   ```

2. **Start backend (in terminal 1):**
   ```bash
   cd backend && npm run dev
   ```
   Backend runs on `http://localhost:3000`

3. **Start frontend (in terminal 2):**
   ```bash
   cd frontend && npm run dev
   ```
   Frontend runs on `http://localhost:5173`

The frontend is configured to proxy API requests to the backend during development.

## Production Build & Deployment

### Using Docker Compose (Recommended)

```bash
# Build and start the application
docker-compose up --build

# Application will be available at http://localhost:3000
```

### Manual Docker Build

```bash
# Build the image
docker build -t coffee-tracker .

# Run the container
docker run -p 3000:3000 coffee-tracker
```

## API Endpoints

### GET /api/coffee
Returns all coffee entries (date -> cups mapping)
```json
{
  "2025-01-10": 3,
  "2025-01-09": 2
}
```

### GET /api/coffee/:date
Get cups for a specific date (format: YYYY-MM-DD)
```json
{
  "date": "2025-01-10",
  "cups": 3
}
```

### POST /api/coffee
Create or update a coffee entry
```json
{
  "date": "2025-01-10",
  "cups": 3
}
```

### POST /api/coffee/:date/increment
Increment cups for a specific date
```json
{
  "date": "2025-01-10",
  "cups": 4
}
```

## Data Storage

Coffee data is persisted in `backend/src/data.json`:
```json
{
  "2025-01-10": 3,
  "2025-01-09": 2,
  "2025-01-08": 5
}
```

Dates are stored in UTC format (YYYY-MM-DD), and the UI converts them to the user's local timezone for display.

## Technology Stack

- **Frontend**: React 18 + Vite
- **Backend**: Express.js
- **Storage**: JSON file
- **Deployment**: Docker

## License

MIT
