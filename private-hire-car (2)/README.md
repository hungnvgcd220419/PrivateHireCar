# Private Hire Car

Private hire booking app for the COMP 1807 module, built with React + TypeScript using a mobile-first approach. The app simulates booking flows, live trip tracking, trip history, and account management.

## Available Services

- Local Journey
- Airport Transfer
- Hotel Pickup
- Chauffeur Hire

## Run The Project

### Requirements

- Node.js 18 or later
- npm

### Installation

```bash
npm install
```

### Start Development Mode

```bash
npm run dev
```

The app runs at:

- Local: http://localhost:3000
- Network: http://0.0.0.0:3000

### Build And Preview

```bash
npm run build
npm run preview
```

## Tech stack

- React 19
- TypeScript
- Vite
- Leaflet + React Leaflet
- Tailwind CSS
- Lucide React
- OSRM API for route calculation

## Current Pricing (From Code)

### Local Journey

- Formula: opening fee + distance (km) x price per km x vehicle multiplier
- Opening fee: 3.5
- Price per km: 2.5
- Vehicle multipliers:
  - Sedan (id 2): 1.1
  - Standard SUV (id 1): 1.0
  - MPV (id 3): 1.3

### Airport Transfer

- Fixed fare by vehicle:
  - Sedan (id 2): 50
  - Standard SUV (id 1): 60
  - MPV (id 3): 75
- Meet and Greet: +10

### Hotel Pickup

- Fixed fare by vehicle + parking fee:
  - Sedan (id 2): 20
  - Standard SUV (id 1): 25
  - MPV (id 3): 35
- Parking fee: +3

### Chauffeur Hire

- Calculated by seat count, tier, and number of days
- 4-seat:
  - Standard: 50 per day
  - Executive: 90 per day
  - Luxury: 150 per day
- 7-seat:
  - Standard: 80 per day
  - Executive: 140 per day
  - Luxury: 220 per day
- Insurance fee: +15 per day
- Current discount: 0 percent

### Cancel Trip

- Cancellation fee: 5
- Fare stored after cancellation = max(0, original fare - 5)

## Key Features

- Real route generation with OSRM and fallback routing
- Interactive map powered by Leaflet
- Payment, receipt, and rating modals
- Ongoing trip plus trip history tracking
- Chat and call actions for drivers in the Activity screen
- LocalStorage for current user, booking history, and trip history
- Login and registration screens

## Demo Notes

- This is a frontend prototype without backend/database integration
- Session data is stored in localStorage
- Internet connection is required for OSRM route fetching
- UI is optimized for a mobile-first viewport

## Scripts

- npm run dev
- npm run build
- npm run preview

## Authors

- COMP 1807 Team
- Agile Development with SCRUM
