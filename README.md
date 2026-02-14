# Protocol Alpha

A Swiss International Style workout tracking application. Minimal, brutalist, functional.

## Design System

**Swiss International Style (International Typographic Style)**
- Pure black & white palette with red accent (#FF3000) for functional signals only
- No rounded corners — strictly rectangular geometry
- Visible grid structure with 4px borders defining the layout
- Inter typeface with extreme scale contrast
- Grid pattern texture (24px) for visual depth

## Tech Stack

- React 19 + TypeScript
- Tailwind CSS (via CDN)
- Lucide Icons
- Vite

## Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Build

```bash
npm run build
```

## Architecture

```
src/
  App.tsx          # Main layout, state management
  constants.ts     # Workout data (single source of truth)
  types.ts         # TypeScript interfaces
  components/
    BentoCard.tsx  # Workout day cards (memoized)
    InfoBlock.tsx  # Info sections (memoized)
```

## Performance

- React.memo on all components
- useCallback for event handlers
- CSS patterns via pseudo-elements (no images)
- System font fallbacks
- Minimal JS bundle (~67KB gzipped)

## License

MIT
