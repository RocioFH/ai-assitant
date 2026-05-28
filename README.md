# Tata 4 Campus Assistant

A corporate concierge application designed to help new employees navigate their first days on the Tata 4 campus.

## Features

- **Employee Authentication** — Login with Employee ID + OTP verification
- **AI Assistant** — Chat powered by Google Gemini Flash LLM, restricted to Tata 4 campus context
- **Cafeteria Menu** — Weekly breakfast, lunch, and snack menus (Monday–Friday)
- **Bus Schedules** — Shuttle routes with departure times (Downtown Express, Suburban Connector, Campus Shuttle)
- **Interactive Campus Map** — SVG-based clickable map with hotspots for all key locations (HR, IT, Badge Office, Nurse, Talent Team, Parking, ODCs, Trainee areas)

## Tech Stack

| Layer     | Technology            |
|-----------|-----------------------|
| Backend   | Python 3.11 + FastAPI |
| Frontend  | React 18 + TypeScript + Vite |
| LLM       | Google Gemini 1.5 Flash |
| Auth      | JWT tokens            |

## Project Structure

```
├── backend/
│   ├── main.py                 # FastAPI app entry point
│   ├── requirements.txt
│   ├── auth/auth.py            # Employee ID + OTP authentication
│   ├── routes/
│   │   ├── cafeteria.py        # Weekly menu API
│   │   ├── bus.py              # Shuttle bus schedule API
│   │   ├── campus.py           # Campus locations API
│   │   └── assistant.py        # LLM chat endpoint
│   ├── data/
│   │   ├── cafeteria_menu.json
│   │   ├── bus_schedule.json
│   │   └── campus_locations.json
│   └── llm/gemini.py           # Gemini Flash integration + fallback
├── frontend/
│   ├── package.json
│   ├── vite.config.ts
│   └── src/
│       ├── App.tsx             # Main app with tabs
│       ├── components/
│       │   ├── Login.tsx       # Auth flow
│       │   ├── AssistantChat.tsx
│       │   ├── ScheduleMenu.tsx
│       │   └── CampusMap.tsx   # Interactive SVG map
│       └── api/client.ts       # API client
└── README.md
```

## Quick Start

### Prerequisites

- Python 3.11+
- Node.js 18+
- (Optional) Google Gemini API key for LLM features

### Backend

```bash
cd backend
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt

# Optional: set Gemini API key for LLM features
export GEMINI_API_KEY=your_key_here

# Start the backend
uvicorn backend.main:app --reload --host 0.0.0.0 --port 8000
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

The frontend runs at `http://localhost:5173` and proxies API requests to the backend at `http://localhost:8000`.

## Demo Credentials

| Employee ID | Name            |
|-------------|-----------------|
| EMP001      | Alice Johnson   |
| EMP002      | Bob Smith       |
| EMP003      | Carlos Rivera   |
| EMP004      | Diana Chen      |
| EMP005      | Ethan Williams  |

After entering an Employee ID, the OTP is displayed on screen for demo purposes.

## API Endpoints

| Endpoint                | Method | Description              |
|-------------------------|--------|--------------------------|
| `/api/auth/login`       | POST   | Submit Employee ID       |
| `/api/auth/verify`      | POST   | Verify OTP, get JWT      |
| `/api/cafeteria/menu`   | GET    | Full weekly menu         |
| `/api/cafeteria/menu/{day}` | GET | Menu for a specific day |
| `/api/bus/schedule`     | GET    | All bus routes           |
| `/api/bus/schedule/{id}`| GET    | Specific route schedule  |
| `/api/campus/locations` | GET    | All campus locations     |
| `/api/campus/locations/{id}` | GET | Specific location info |
| `/api/assistant/query`  | POST   | Ask the AI assistant     |
| `/api/health`           | GET    | Health check             |

## LLM Integration

The assistant uses **Google Gemini 1.5 Flash** when a `GEMINI_API_KEY` environment variable is set. Without it, the app falls back to a keyword-based response system that still provides accurate campus information.
