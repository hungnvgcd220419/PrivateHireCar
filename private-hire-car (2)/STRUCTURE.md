# Project Structure

This document describes the current project structure for review and submission.

## Directory tree

```text
private-hire-car/
├── assets/
├── src/
│   ├── components/
│   │   ├── common/
│   │   │   ├── BottomNav.tsx
│   │   │   └── Header.tsx
│   │   ├── map/
│   │   │   ├── MapBackground.tsx
│   │   │   └── MapComponents.tsx
│   │   ├── PaymentModal.tsx
│   │   ├── RatingModal.tsx
│   │   ├── ReceiptModal.tsx
│   │   └── index.ts
│   ├── constants/
│   │   └── index.ts
│   ├── data/
│   │   ├── bookings.json
│   │   ├── drivers.json
│   │   └── locations.json
│   ├── screens/
│   │   ├── booking/
│   │   │   ├── BookingAirportScreen.tsx
│   │   │   ├── BookingChauffeurScreen.tsx
│   │   │   ├── BookingHotelScreen.tsx
│   │   │   ├── BookingLocalScreen.tsx
│   │   │   └── BookingMapScreen.tsx
│   │   ├── main/
│   │   │   ├── AccountScreen.tsx
│   │   │   ├── ActivityScreen.tsx
│   │   │   ├── ExploreScreen.tsx
│   │   │   ├── HomeScreen.tsx
│   │   │   ├── LoginScreen.tsx
│   │   │   ├── NotificationsScreen.tsx
│   │   │   ├── RegisterScreen.tsx
│   │   │   └── SplashScreen.tsx
│   │   └── index.ts
│   ├── styles/
│   │   └── index.css
│   ├── types/
│   │   └── index.ts
│   ├── utils/
│   │   └── routing.ts
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── metadata.json
├── package.json
├── postcss.config.js
├── README.md
├── STRUCTURE.md
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

## Architecture notes

- App navigation is orchestrated in App.tsx via the Screen enum.
- Booking flow lives in screens/booking, while main flow lives in screens/main.
- Map abstraction is implemented in components/map/MapComponents.tsx.
- Modals are separated into Payment, Receipt, and Rating components.
- Mock data for demo scenarios is stored in src/data.
- Import alias @ points to the src directory.

## Import convention

```ts
import { Screen } from "@/types";
import { Map, MapMarker } from "@/components";
import { HomeScreen } from "@/screens";
```

## Maintenance checklist

- When adding a new screen: update src/screens/index.ts.
- When adding a reusable component: update src/components/index.ts.
- When changing pricing formulas: update README to match the code.
