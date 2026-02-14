# Protocol Alpha

![Preview](workout.png)

A Swiss International Style workout tracking application. Minimal, brutalist, functional.

## Design System

**Swiss International Style (International Typographic Style)**

- Pure black & white palette with red accent (#FF3000) for functional signals only
- No rounded corners — strictly rectangular geometry
- Visible grid structure with 2px black borders
- Inter typeface with extreme scale contrast
- Uppercase headings with tight tracking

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

Open http://localhost:3000

## Build

```bash
npm run build
```

## Architecture

```
/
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
- Minimal JS bundle (~66KB gzipped)
- Auto-save to localStorage

## License

MIT
