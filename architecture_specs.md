# Memory Place - App Architecture & Business Logic Specification

## 1. Product Overview & Vision
"Memory Place" is a mobile application based on the **Cicero Method (Method of Loci)**. It allows users to visually organize their thoughts, notes, and memories by placing them spatially onto customizable "maps." 
The app is designed to be highly visual, offline-first, and cross-platform native-feeling. It uses a blend of standard UI components and a high-performance 2D WebGL canvas for map and interaction rendering.

## 2. Technology Stack
*   **Frontend Framework:** Angular (Latest version, using standalone components and signals for reactivity).
*   **UI Component Library:** PrimeNG (Provides robust, pre-built, and customizable UI components for faster development of forms, overlays, sidebars, and navigation).
*   **Canvas & Map Rendering:** PixiJS (High-performance 2D WebGL rendering engine for the maps, pins, and map interactions).
*   **Mobile Container/Wrapper:** Capacitor (To wrap the Angular web app into native iOS and Android applications seamlessly).
*   **Offline Storage / Database:** IndexedDB via Dexie.js (Handles robust offline-first data storage locally on the device).
*   **State Management:** NgRx SignalStore or native Angular Signals (for lightweight, reactive state management).
*   **Styling:** SCSS or TailwindCSS (TBD, but architected for easy theming since colors are currently greyscale).
*   **Animations:** Angular Animations and PixiJS GSAP/Tween integrations (for smooth zooming/panning and UI transitions).

## 3. Core Architectural Principles
*   **Offline-First:** All user data (Maps, Pins, Notes) is written to and read from the local IndexedDB first. Syncing to a backend (if implemented in the future) happens asynchronously in the background.
*   **Separation of Concerns (Angular vs. PixiJS):** 
    *   **Angular** manages routing, state, standard UI overlays (Bottom Nav, Modals, Forms, Settings, Lists).
    *   **PixiJS** is strictly responsible for rendering the Map background, the Pins, handling pan/zoom gestures (via `pixi-viewport`), and dispatching hit events (tap on pin) back to Angular.
*   **SOLID Principles & Modular Architecture:** 
    *   Features are split into logical domains: Maps, Pins, User, Settings.
    *   Services are injectable and handle specific business logic (e.g., `StorageService`, `MapRenderingService`).
*   **Theming & Design Tokens:** Use CSS custom properties (variables) for all colors, typography, and spacing. Since the initial designs are greyscale, the app must be built so that injecting a corporate color palette simply involves swapping the CSS variable definitions.
*   **Documentation Standards:** Every component, service, and logical folder MUST include a dedicated documentation file (e.g., `README.md`) explaining its purpose and structure. Files and services handling **PixiJS** functionality (canvas rendering, viewport math, hardware acceleration, gesture events) require exceptionally thorough, line-by-line documentation where necessary, to facilitate future development and maintenance of the graphics layer.

## 4. Domain Models & Data Structures
### Map Model
*   `id` (UUID)
*   `name` (String: e.g., "Pirate Waters", "Milky Way")
*   `imageAssetUrl` (String: Path to the illustrative map background)
*   `createdAt` / `updatedAt` (Timestamps)
*   `tags` (Array of Strings)

### Pin Model
*   `id` (UUID)
*   `mapId` (UUID: Foreign key linking to the Map)
*   `name` (String: Title of the memory place)
*   `iconId` (String: Identifier for the selected icon, e.g., 'medusa', 'book')
*   `coordinates` (Object: `{x: number, y: number}` relative to the Map canvas)
*   `createdAt` / `updatedAt` (Timestamps)

### Note Model
*   `id` (UUID)
*   `pinId` (UUID: Foreign key linking to the specific Pin)
*   `title` (String: Title of the individual note)
*   `content` (String: The actual text payload of the note)
*   `createdAt` / `updatedAt` (Timestamps)

## 5. UI/UX Specifications (Based on Provided Designs)

### 5.1 App Shell & Navigation
*   **Top App Bar:** Hamburger Menu (left - opening a PrimeNG `p-sidebar`), Search Bar (center - `p-inputText` or `p-iconField`), Notification Bell, Profile Avatar (right - `p-avatar`).
*   **Bottom Navigation Bar:** Three main tabs - Home (Dashboard), Add (Quick Action), Grid/Collections (styled custom bar with `p-button` elements).

### 5.2 Dashboard (Home)
*   **Greeting:** Personalized greeting (e.g., "Welcome back, [Name]").
*   **Recent Pins:** Horizontally scrollable list of circular icons representing recently accessed or created pins (PrimeNG `p-carousel` or a custom scrollable flexbox container).
*   **Your Maps:** A grid layout of rectangular cards, each holding an icon and a map name (e.g., Pirate Waters, Milky Way) using PrimeNG `p-card`.
*   **Tips Section:** Cards with onboarding/usage tips (e.g., "Use clear, consistent labels"). Built with custom `p-card` or styled PrimeNG components.

### 5.3 Map View
*   **The Canvas:** Full-screen or large viewport driven by **PixiJS**. Renders the illustrated background map. 
*   **Interactions:** Users can pinch-to-zoom and drag-to-pan (`pixi-viewport` plugin highly recommended).
*   **Pin Rendering:** Pins are rendered as interactive sprites on the PixiJS stage.
*   **Tap Animation:** Tapping a pin triggers an event. PixiJS centers/zooms on the pin, and Angular overlays an animated transition opening the Note/Memory reading UI (PrimeNG `p-dialog` or bottom-anchored `p-sidebar`).

### 5.4 Add/Edit Pin Flow
*   **Map Placement:** User taps an empty spot on the map or drags a crosshair to drop a pin.
*   **Creation Modal (Angular Overlay):** Uses PrimeNG `p-dialog` containing:
    *   Input field for "Name the pin" (`p-inputText`).
    *   Horizontal selection list of distinct icons (e.g., Spellbook, Medusa, Scroll, Elf, Viking).
    *   Buttons: "Create random" (auto-assigns icon/placeholder name) and "Create" (PrimeNG `p-button`).
*   **Context Menu:** Ability to "Delete" or "Share" a pin (requires standard icons as indicated in the mockups). PrimeNG `p-menu` (acting as a bottom sheet) or `p-confirmDialog` for deletion alerts.

### 5.5 Note Management (Inside a Pin)
*   **Pin Detail View:** Opened when tapping a Pin. Acts as a folder/container for multiple Notes.
*   **Top Bar:** Back Arrow, Search Bar (`p-inputText`), and a Pin icon/indicator.
*   **Action Bar:** Contains an Add Note button ("+" icon), "Map" chip, "Pin" chip (e.g., `p-toggleButton` or styled chips), and a context menu ("three dots" opening `p-menu`).
*   **Note Editor:** Selecting an existing note or creating a new one opens a clean interface with:
    *   `Title` field (large typography, `p-inputText` styled seamlessly without borders).
    *   `Note` field (multi-line, auto-expanding `p-textarea`/editor for the content).

## 6. Business Logic Flows

### 1. Initializing the Map Space
1. Angular navigates to the Map Route.
2. `MapDataService` queries IndexedDB for the Map details and all associated Pins.
3. `MapRenderingService` initializes the PixiJS Application, passing the map image and pin arrays.
4. PixiJS loads textures and draws the scene.

### 2. Creating a Memory (Pin)
1. User interacts with the "Add" button or taps the map canvas.
2. Angular opens the "Create Pin" Modal.
3. User fills out details and selects an icon, then hits "Create".
4. Angular creates a `Pin` object in memory and writes it to IndexedDB via `StorageService`.
5. Upon successful local write, Angular signals the `MapRenderingService` to add the new Pin sprite to the PixiJS stage at the specified coordinates.

### 3. Opening a Memory Place (Pin) & Reading Notes
1. User taps a Pin sprite on the PixiJS canvas.
2. PixiJS emits a `pinSelected` event containing the Pin ID.
3. Angular catches the event, queries IndexedDB for the Pin details and all associated `Note` models where `pinId` matches.
4. Angular triggers a route change or modal overlay (PrimeNG `p-sidebar` or full page transition) to display the Pin Detail View with its list of notes.
5. User taps a note to view/edit, or hits the "+" button to open the Note Editor for a new Note.
6. Angular saves the new/edited `Note` to IndexedDB linking it to the active Pin.

## 7. Next Steps & Implementation Roadmap
1.  **Phase 1: Project Setup:** Initialize Angular Workspace, set up Capacitor, install PrimeNG and PixiJS, configure SCSS architecture and PrimeNG theme variables.
2.  **Phase 2: Data Layer:** Implement Dexie.js for offline-first IndexedDB services. Define Typescript interfaces for Maps and Pins.
3.  **Phase 3: UI Shell:** Build the layout, Bottom Nav, Top Bar, and Dashboard views.
4.  **Phase 4: PixiJS Integration:** Create the reusable Map Component handling WebGL canvas, viewport controls (pan/zoom), and placing mockup pins.
5.  **Phase 5: The Glue:** Connect the Angular Modals (Add Pin) to the PixiJS map layer to dynamically add, edit, and open memories.
