# HavenStay — Premium Room Finder

![React](https://img.shields.io/badge/React-19.2-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-8.0-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-Custom_Design_System-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![Lucide Icons](https://img.shields.io/badge/Lucide_React-1.17-F56565?style=for-the-badge)
![ESLint](https://img.shields.io/badge/ESLint-10.3-4B32C3?style=for-the-badge&logo=eslint&logoColor=white)

**HavenStay** is a modern, split-screen room finder and rental discovery web application built with React and Vite for exploring room shares and apartments across Seattle. It pairs real-time search, multi-criteria filtering, and dynamic booking cost breakdowns with an interactive SVG city map and a host listing workflow.

---

## Live Demo

🚀 **[View Live Demo]**https://roomfind-delta.vercel.app

---

## Key Features

- **Split-Screen Discovery & Interactive SVG Map (`RoomMap.jsx`)**: Desktop dual-pane layout combining scrollable property cards with a custom vector map featuring zoom in/out/reset controls, click-and-drag panning, pulsing price pins, bidirectional hover highlighting with cards, and a floating mobile list/map switcher.
- **Instant Search, Multi-Filter & Sorting (`App.jsx`)**: Live search across titles, neighborhoods, and descriptions, paired with quick-filter pills (`Favorites Only`, `Verified Only`, `Under $1,200`, `WiFi Included`), sorting (`Relevance`, `Price: Low to High`, `Price: High to Low`, `Rating`), and one-click filter reset.
- **Interactive Room Cards & Photo Carousel (`RoomCard.jsx`)**: Card-level image carousel controls, verified host badges, star ratings, amenity pills, monthly pricing, and wishlist favorite toggles synced with the navbar counter.
- **Room Details & Dynamic Booking Calculator (`RoomDetailModal.jsx`)**: Modal view with a 3-image gallery grid, icon-mapped amenities, host quick-message form, guest reviews, and a date-driven cost breakdown calculating prorated stay cost, cleaning fee, and service fee.
- **Host a Room Workflow (`HostRoomModal.jsx`)**: Guided modal form enabling users to publish new listings with monthly rent, Seattle neighborhood selection, preset or custom image URLs, selectable amenity chips, and automatic map coordinate placement.
- **Light / Dark Theme & Toast Feedback (`Navbar.jsx`, `index.css`)**: Glassmorphic navigation bar with a live favorites badge, `data-theme` light/dark mode switch backed by CSS custom properties, and animated toast notifications for user actions.

---

## Tech Stack

| Category | Technology / Tool | Details |
| :--- | :--- | :--- |
| **Frontend Framework** | **React** (`^19.2.6`) & **React DOM** (`^19.2.6`) | Component-based UI with Hooks (`useState`, `useEffect`, `useRef`) |
| **Build Tool** | **Vite** (`^8.0.12`) & `@vitejs/plugin-react` (`^6.0.1`) | Fast HMR development server and production bundler |
| **Styling & Design System** | **Custom CSS3** (`src/index.css`) | CSS custom properties, Light/Dark themes, Flexbox, CSS Grid, Glassmorphism, keyframe animations |
| **Typography** | **Google Fonts** (`index.html`) | `Plus Jakarta Sans` (headings) and `Inter` (body) |
| **Icons** | **Lucide React** (`^1.17.0`) | Crisp vector UI and amenity icons |
| **Code Quality** | **ESLint** (`^10.3.0`) | Flat config with `eslint-plugin-react-hooks` and `eslint-plugin-react-refresh` |

> **Architecture Note:** Navigation across listing details and host creation uses stateful modal overlays and responsive view toggles inside `src/App.jsx` rather than an external client-side router.

---

## Project Structure

```text
stichroom/
├── public/
│   ├── favicon.svg              # Browser tab favicon
│   └── icons.svg                # Static public SVG assets
├── src/
│   ├── assets/                  # Local visual assets (hero.png, react.svg, vite.svg)
│   ├── components/
│   │   ├── HostRoomModal.jsx    # Modal form to create and publish new room listings
│   │   ├── Navbar.jsx           # Sticky glassmorphic header, wishlist badge & theme toggle
│   │   ├── RoomCard.jsx         # Listing card with image carousel, badges & favorite toggle
│   │   ├── RoomDetailModal.jsx  # Property gallery, amenities, host chat & booking calculator
│   │   └── RoomMap.jsx          # Interactive pan/zoom SVG city map with synced price pins
│   ├── App.css                  # Auxiliary app stylesheet
│   ├── App.jsx                  # Core state management, filtering, sorting & split-pane layout
│   ├── index.css                # Global design tokens, light/dark themes & component styles
│   └── main.jsx                 # React 19 entry point mounting <App />
├── eslint.config.js             # ESLint flat configuration
├── index.html                   # HTML shell and Google Fonts imports
├── package.json                 # Project metadata, scripts & dependencies
└── vite.config.js               # Vite bundler configuration
```

---

## Getting Started (Local Setup)

### Prerequisites

- **Node.js** (v18+ recommended)
- **npm** (included with Node.js)

### Installation & Run

1. **Clone the repository**

   ```bash
   git clone https://github.com/YOUR_USERNAME/stichroom.git
   cd stichroom
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npm run dev
   ```

   Open the local URL shown in your terminal (typically `http://localhost:5173`) to view the app.

### Additional Scripts

```bash
# Build for production
npm run build

# Preview the production build locally
npm run preview

# Run ESLint checks
npm run lint
```
