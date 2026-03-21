# Hemiscope

A 3D interactive globe visualization for monitoring distributed camera networks globally.

## Features

- **3D Interactive Globe** — Drag to rotate, scroll to zoom, auto-rotate when idle
- **15 Global Camera Markers** — Wildlife, fire, PTZ, safety, and drone cameras across continents
- **Camera Filtering** — Filter by camera type (Wildlife, Fire Pod, PTZ, Safety, Drone)
- **Camera Selection** — Click markers to view detailed information (location, status, coordinates)
- **Smart Auto-Rotation** — Automatically rotates the globe after 2 seconds of inactivity
- **Drag Threshold** — Small clicks don't interrupt auto-rotation
- **Reset View** — Quickly return the globe to its default centered position

## Tech Stack

- **React 18.3.0** — UI framework
- **Three.js + react-three-fiber** — 3D graphics and WebGL rendering
- **Tailwind CSS (CDN)** — Styling
- **Framer Motion** — UI animations
- **Vite** — Build tool and dev server
- **TypeScript** — Type safety

## Getting Started

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

Opens at `http://localhost:5173/` (or next available port)

### Build for Production

```bash
npm run build
```

Output in `dist/` directory

## Project Structure

```
src/
├── App.tsx                  # Main app component, state management
├── App.css                  # Global styles
├── main.jsx                 # React entry point
├── components/
│   ├── Globe.tsx           # 3D scene, mouse interactions, auto-rotation
│   ├── CameraMarker.tsx    # Individual marker component (octahedron)
│   ├── InfoPanel.tsx       # Right-side panel showing camera details
│   └── Controls.tsx        # Bottom-left UI controls
├── lib/
│   ├── cameras.ts          # Camera data (15 cameras) and type definitions
│   └── utils.ts            # Coordinate conversion functions
index.html                   # HTML entry point (Tailwind CDN)
```

## Core Components

### Globe (`src/components/Globe.tsx`)

- Renders 3D sphere with wireframe overlay
- Handles mouse events: drag to rotate, scroll to zoom
- Implements raycasting for marker click detection
- Auto-rotation when idle (2-second timeout)
- Drag threshold (3 pixels) prevents accidental interaction timer resets

### CameraMarker (`src/components/CameraMarker.tsx`)

- Octahedron geometry (radius 0.08)
- Animated glow halo (radius 0.15)
- Green status indicator for live cameras
- Scale animation on hover/selection

### InfoPanel (`src/components/InfoPanel.tsx`)

- Slides in from right with animation
- Shows camera name, location, type, status, last seen time, coordinates
- Feed preview placeholder

### Controls (`src/components/Controls.tsx`)

- Filter buttons (All, Wildlife, Fire Pod, PTZ, Safety, Drone)
- Reset View button
- Auto-Rotate toggle (Pause/Auto-Rotate)

## Camera Data

15 cameras across 6 continents:
- **Wildlife**: Cape Town, Serengeti, Amazon, Mount Everest
- **Fire**: California, Australia, Sahara, Iceland
- **PTZ**: Tokyo, London
- **Safety**: NYC, Singapore
- **Drone**: Dubai, Patagonia

Each camera has:
- Geographic coordinates (latitude, longitude)
- Live/offline status
- Last seen timestamp
- Location description

## How It Works

### 3D Rendering
- Three.js sphere with 64x64 segment resolution
- Phong material for realistic shading
- Wireframe overlay for grid visualization

### Interaction

**Drag**: Rotates globe
- Mouse move distance > 3px triggers rotation
- Updates camera Y rotation based on X movement
- Updates camera X rotation based on Y movement

**Scroll**: Zooms in/out
- Camera position Z: 1.5 (max zoom) to 8 (min zoom)

**Click Marker**: Selects camera
- Raycasting from camera through mouse position
- Shows info panel with camera details
- Pauses auto-rotation for 2 seconds

**Auto-Rotate**: Continuous globe rotation
- Triggers after 2 seconds of inactivity
- Gentle rotation (0.0002 rad/frame)
- Continues indefinitely until interaction

**Reset View**: Returns to default state
- Clears camera selection
- Resets globe rotation to (0, 0, 0)
- Resets camera position to z: 5.5

## Performance

- Efficient raycasting using userData tracking
- Memoized marker components
- Optimized frame rate with react-three-fiber
- Tailwind CDN reduces build size

## Known Limitations

- Mock camera data (no API integration)
- Feed preview is placeholder
- No real-time status updates
- Single user interaction (no multiplayer)

## Future Enhancements

- Real API integration for live camera data
- Actual camera feeds in preview
- Real-time status updates
- Smooth animation when selecting cameras
- Camera interpolation/zoom to location
- Mobile touch controls
- Performance optimization for many markers
