# 🌌 3D Solar System Explorer

An interactive, educational 3D visualization of our solar system built with React, Three.js, and TypeScript. Explore planets, moons, asteroids, and the Sun with cinematic camera controls and detailed astronomical information.

This project was done with AI-assisted agents, to analyze how prompt quality and usage of workflow commands via markdown files help create more quality code and to study the effectiveness of prompt engineering in collaborative, iterative software development. The project explores how evolving templates, architectural documentation, and feature-based branching can improve both code quality and developer productivity in an AI-assisted workflow.


The project is functional, but there are still a number of features I would like to add, including more celestial bodies like the dwarf planets, and other features to help the user gauge distances from the sun based on position.


![License](https://img.shields.io/badge/license-MIT-blue.svg)
![React](https://img.shields.io/badge/React-19.2-61dafb.svg)
![Three.js](https://img.shields.io/badge/Three.js-0.180-000000.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178c6.svg)

## Features

### Complete Solar System
- **Sun** - Our star at the center of it all
- **8 Planets** - Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune
- **14 Moons** - Famous moons including Europa, Titan, Enceladus, and more
- **5 Named Asteroids** - Ceres, Vesta, Pallas, Hygiea, Eros
- **10,000 Procedural Asteroids** - Realistic asteroid belt with scientific distributions

### Interactive Controls
- **Click-to-Learn** - Click any celestial body to fly the camera to it and view detailed information
- **Cinematic Camera** - Smooth fly-to animations with easing and object tracking
- **Free-Fly Camera** - Right-click drag to rotate camera, WASD to move
- **Simulation Controls** - Pause, play, and adjust time scale (0.1× to 100×)
- **Toggle Visibility** - Show/hide orbit paths, asteroid belt, and moons

### Educational Information Panels
- **29 Interactive Objects** - Every named celestial body has comprehensive information
- **Astronomical Data** - Orbital parameters (distance, period, eccentricity, inclination)
- **Physical Properties** - Radius, mass, rotation period, axial tilt
- **Modern UI** - Glassmorphism design with smooth animations

### Advanced Features
- **Orbital Mechanics** - Kepler's laws of planetary motion
- **Hierarchical Positioning** - Moons orbit planets that orbit the Sun
- **Scale Constants** - Educational scaling (distances and sizes exaggerated for visibility)

### Screenshots

#### Main View
![Solar System Overview](project/screenshots/overview.png)
*Explore the entire solar system from Mercury to Neptune*

#### Interactive Information Panel
![Information Panel](project/screenshots/info-panel.png)
*Click any celestial body to learn about it*

#### Asteroid Belt
![Asteroid Belt](project/screenshots/asteroid-belt.png)
*10,000 procedurally generated asteroids with realistic distributions*

## Technology Stack

| Category | Technology | Purpose |
|----------|-----------|---------|
| **Framework** | React 19.2 | Component-based UI architecture |
| **3D Engine** | Three.js 0.180 | WebGL-based 3D rendering |
| **React 3D** | @react-three/fiber 9.3 | Declarative Three.js in React |
| **3D Helpers** | @react-three/drei 10.7 | Camera controls, utilities |
| **Language** | TypeScript 5.9 | Type safety and developer experience |
| **State** | Zustand 5.0 | Lightweight global state management |
| **Build Tool** | Vite 7.1 | Fast development server and builds |
| **Styling** | CSS Modules | Scoped component styles |
| **Testing** | Vitest 3.2 | Unit and integration tests |

## Getting Started

### Prerequisites

- **Node.js** 18.0 or higher
- **npm** 9.0 or higher

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/YOUR-USERNAME/3d-solar-system-explorer.git
   cd 3d-solar-system-explorer
   ```

2. **Navigate to project folder**
   ```bash
   cd project
   ```

3. **Install dependencies**
   ```bash
   npm install
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

5. **Open in browser**
   ```
   http://localhost:5173
   ```

### Build for Production

```bash
# Build optimized production bundle
npm run build

# Preview production build locally
npm run preview
```

## Usage Guide

### Basic Controls

| Action | Control |
|--------|---------|
| **Select Object** | Left-click on any celestial body |
| **Rotate Camera** | Right-click + drag |
| **Move Camera** | W/A/S/D keys |
| **Move Up/Down** | Space / Shift |
| **Close Info Panel** | ESC key or click X button |
| **Pause/Play** | Click pause button in controls |
| **Adjust Speed** | Use time scale slider (0.1× - 100×) |
| **Toggle Orbits** | Click "orbit paths" button |
| **Toggle Asteroids** | Click "asteroid belt" button |

### Exploring the Solar System

1. **Start Exploring** - Click on any planet, moon, or asteroid to fly the camera to it
2. **Learn** - Read the information panel that appears with orbital data and fun facts
3. **Switch Objects** - Click another object to transition seamlessly
4. **Adjust Time** - Use the time scale slider to speed up or slow down orbital motion
5. **Navigate** - Use WASD and right-click drag to explore freely

## 🧪 Testing

The project includes comprehensive unit tests for:
- **Orbital Mechanics** - Position calculations, Kepler's laws
- **Asteroid Generation** - Bell curve distribution, power law sizes
- **Celestial Data** - Data structure validation
- **State Management** - Zustand store actions and selectors

Testing was more specific for the AI-agent, since a majority of the "testing" is visual. Most are tests that verify a planet is in the correct order, a body is within a range of its actual size, etc. Thus, the tests are somewhat not necessary, but aren't much of an issue anyway, so feel free to remove them or keep them if you clone or fork.

```bash
# Run all tests
npm test

# Watch mode (auto-rerun on changes)
npm run test:ui

# Coverage report
npm run test:coverage
```

## 📚 Documentation

Comprehensive documentation is available in the feature directories:
- **Feature PRDs** - Product requirements for each feature
- **Task Plans** - Implementation breakdowns
- **Post-Development Analysis** - Lessons learned, metrics, recommendations
- **PAD.md** - Project Architecture Document (single source of truth)

These documents are the main foundation for the workflow on the AI-Agents. All agents were Claude 4.5 Sonnets on Github Copilot.

*Originally developed as a class project for UTRGV CS-6370*
