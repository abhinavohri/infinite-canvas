# Infinite Canvas Base Code Prompt

## Purpose

Use this document as a build prompt for generating the **base code only** for a viewport-driven infinite canvas application.

This prompt is intentionally designed to produce:

- a clean frontend scaffold
- clear module boundaries
- placeholder APIs and mocks
- typed contracts
- minimal UI wiring
- no hard optimization work solved yet

This prompt must **not** produce a finished optimized solution.

It should create a codebase that is ready for later work on:

- viewport-based fetching
- caching
- request cancellation
- prefetching
- tile eviction
- level-of-detail switching
- worker offloading
- performance instrumentation

The initial output should only establish the foundation.

---

## Project Goal

Build the base code for a frontend application that lets users pan and zoom around a very large 2D world, similar in interaction style to a graph explorer, but **without graph edges**.

The world contains many spatial entities, for example:

- buildings
- rooms
- desks
- devices
- racks
- sensors
- annotations

The app should behave like an infinite canvas:

- the user can drag to pan
- the user can zoom in and out
- visible content changes based on the viewport
- entity detail should conceptually increase with zoom
- clicking an entity opens a side panel

Do not implement smart fetching, caching, or large-scale optimization yet. Only create the base structure that would support those decisions later.

---

## Deliverable

Generate a starter codebase with:

- React + TypeScript
- a canvas-like rendering surface
- viewport state management
- mock API layer
- domain types
- basic entity rendering
- side panel shell
- debug overlay shell
- state containers/hooks
- TODO markers where optimization logic will later go

Do not build a complete product.

Do not solve scalability.

Do not implement advanced optimizations.

---

## Constraints

### Must Do

- use TypeScript everywhere
- structure the code for future scale work
- keep modules small and explicit
- separate rendering concerns from data concerns
- separate viewport logic from entity data logic
- include mock backend contracts
- include clear TODO comments for future optimization hooks
- keep UI functional enough to move around and inspect placeholder entities

### Must Not Do

- do not implement tile caching
- do not implement request deduplication
- do not implement prefetching
- do not implement eviction policies
- do not implement workers
- do not implement virtualization tricks
- do not implement level-of-detail switching logic beyond placeholders
- do not implement complex hit-testing
- do not implement backend/database logic beyond mocks/interfaces

---

## Product Framing

Think of this as:

- a warehouse explorer
- or a campus/floor-plan explorer
- or a spatial operations dashboard

The exact theme is less important than the interaction model.

The world should feel large enough that future viewport-based loading obviously makes sense.

---

## Recommended Stack

Use:

- React
- TypeScript
- Vite

For rendering, prefer one of these:

- plain HTML canvas
- SVG if kept intentionally simple
- or a lightweight 2D rendering abstraction

Do not pull in heavy GIS or graph libraries unless truly necessary for the starter scaffold.

If choosing between simplicity and sophistication, prefer simplicity.

---

## Expected App Structure

Create a codebase with a structure similar to this:

```text
src/
  app/
    App.tsx
    providers/
      AppProviders.tsx
  components/
    canvas/
      InfiniteCanvas.tsx
      CanvasLayer.tsx
      EntityLayer.tsx
      SelectionLayer.tsx
      ViewportSurface.tsx
    panels/
      EntityDetailsPanel.tsx
      DebugPanel.tsx
    controls/
      ZoomControls.tsx
      ResetViewButton.tsx
    layout/
      Shell.tsx
  domain/
    entities.ts
    viewport.ts
    tiles.ts
    api.ts
  hooks/
    useViewport.ts
    useCanvasPanZoom.ts
    useVisibleRegion.ts
    useSpatialEntities.ts
    useSelectedEntity.ts
  services/
    api/
      canvasApi.ts
      canvasApi.mock.ts
    mappers/
      entityMappers.ts
  state/
    viewportStore.ts
    entityStore.ts
    uiStore.ts
  utils/
    math.ts
    bounds.ts
    coordinates.ts
    debounce.ts
  data/
    mockEntities.ts
  styles/
    globals.css
```

The exact structure can vary slightly, but it must preserve clear separation of concerns.

---

## Core Concepts To Model

The starter code should define types and placeholders for the following concepts.

### 1. Viewport

Model the canvas viewport with:

- center position
- zoom level
- canvas width/height
- world bounds visible in the viewport

Example concepts:

- world coordinates
- screen coordinates
- scale
- pan offset

### 2. Spatial Entity

Each entity should have:

- `id`
- `kind`
- `label`
- `x`
- `y`
- optional `width`
- optional `height`
- metadata object

Kinds may include:

- `building`
- `room`
- `desk`
- `device`
- `sensor`
- `annotation`

### 3. Region Query

Define a contract for requesting entities by region, such as:

- viewport bounding box
- zoom level
- optional entity kinds

Do not optimize the query execution yet. Only define the shape.

### 4. Selection

Model:

- hovered entity id
- selected entity id
- selected entity details state

### 5. Debug Information

Add placeholder UI/state for:

- current zoom
- current viewport bounds
- number of rendered entities
- last fetch params
- loading state

This is just scaffolding for future debugging.

---

## Functional Scope For The Starter

The generated base code should support the following minimal behavior.

### Canvas Interaction

- render a large canvas area
- allow mouse drag to pan
- allow wheel or trackpad zoom
- show current viewport values in a debug box
- render a set of mock entities in world space

### Entity Interaction

- clicking an entity selects it
- selected entity opens a right-side details panel
- hovering can show a simple visual state if easy to support

### Data Flow

- viewport changes trigger a placeholder data request flow
- the request can use a mocked API module
- the mocked API can return entities from an in-memory mock dataset
- the request layer should be written as if a real backend will later replace it

### Layout

- full-page application shell
- main canvas area
- right-side details panel
- small debug overlay
- optional top toolbar

---

## Important Architectural Rules

### Rendering Layer Must Be Dumb

The rendering components should receive already-prepared entity data and viewport state.

Do not bury fetch logic inside low-level rendering components.

### Hooks Must Own Interaction Logic

Keep interaction logic in hooks such as:

- `useCanvasPanZoom`
- `useViewport`
- `useSpatialEntities`

### Service Layer Must Own API Calls

Put all fetch-like behavior behind a service module such as:

- `canvasApi.ts`

This should make it easy to replace the mock with a real API later.

### Domain Types Must Be Explicit

Avoid loose objects.

Define proper interfaces/types for:

- viewport
- bounds
- entity
- entity detail
- region query
- API response

---

## Required Type Definitions

Define types similar to the following concepts.

Do not implement business logic here beyond simple typing.

```ts
export type EntityKind =
  | "building"
  | "room"
  | "desk"
  | "device"
  | "sensor"
  | "annotation";

export interface WorldPoint {
  x: number;
  y: number;
}

export interface WorldBounds {
  minX: number;
  minY: number;
  maxX: number;
  maxY: number;
}

export interface ViewportState {
  centerX: number;
  centerY: number;
  zoom: number;
  width: number;
  height: number;
}

export interface SpatialEntity {
  id: string;
  kind: EntityKind;
  label: string;
  x: number;
  y: number;
  width?: number;
  height?: number;
  metadata?: Record<string, unknown>;
}

export interface EntityDetails extends SpatialEntity {
  description?: string;
  updatedAt?: string;
}

export interface VisibleRegionQuery {
  bounds: WorldBounds;
  zoom: number;
  kinds?: EntityKind[];
}

export interface RegionEntitiesResponse {
  entities: SpatialEntity[];
  totalInRegion?: number;
  nextCursor?: string | null;
}
```

These do not have to match exactly, but the codebase should include equivalent typed contracts.

---

## Mock Backend Requirements

Create a mock API layer with functions like:

- `fetchEntitiesForRegion(query)`
- `fetchEntityDetails(entityId)`

The mock implementation should:

- read from a local in-memory dataset
- filter by bounds in the simplest reasonable way
- optionally simulate latency
- return typed results

The mock should intentionally remain naive.

Do not attempt to simulate production-grade spatial indexing.

Add TODO comments such as:

- `TODO: replace with tile-based endpoint`
- `TODO: add request cancellation`
- `TODO: add cache by region/zoom`
- `TODO: support progressive or paged region results`

---

## Suggested UI Components

### `Shell`

Responsible for:

- arranging toolbar, canvas, and side panel
- applying page layout

### `InfiniteCanvas`

Responsible for:

- owning the render surface
- connecting viewport state to layers
- delegating panning and zooming behavior

### `EntityLayer`

Responsible for:

- drawing or positioning entities
- using viewport transforms to place them on screen

Keep it simple. Rectangles or circles are fine.

### `EntityDetailsPanel`

Responsible for:

- showing selected entity info
- empty state when nothing is selected
- loading state placeholder if details are fetched separately

### `DebugPanel`

Responsible for showing:

- zoom
- center
- visible bounds
- rendered entity count
- loading
- current selected entity id

---

## Interaction Rules

Implement only base interaction:

- drag to pan
- wheel to zoom
- click entity to select
- reset view button

Do not implement:

- lasso selection
- box select
- minimap
- inertial panning
- keyboard movement
- multi-select
- smart hover hit grids

Those can be left as future TODOs.

---

## Data Strategy For The Starter

The starter should mimic a scalable app without actually solving scale.

That means:

- include a `useSpatialEntities` hook
- have it react to viewport changes
- call a mock API method
- store returned entities in component or store state
- expose loading and error states

But do not:

- dedupe overlapping requests
- debounce aggressively
- prefetch nearby regions
- cache previous regions
- split entities by tile

Add explicit TODO notes where these would later live.

---

## Coordinate System Utilities

Create utility functions for:

- world-to-screen conversion
- screen-to-world conversion
- viewport-bounds calculation
- zoom clamping

Keep these utilities standalone and pure where possible.

This is important because future optimization work will likely depend on these functions being reliable and testable.

---

## Styling Guidance

Keep the UI minimal but intentional.

Use:

- a neutral shell
- a distinct canvas area
- a readable side panel
- a compact debug overlay

Avoid over-designing the starter.

The goal is developer ergonomics, not polished product design.

---

## State Management Guidance

Use either:

- React state and context
- or a very light store if needed

Do not introduce complicated global state machinery unless it clearly improves separation.

Keep these concerns separate:

- viewport state
- fetched entity data
- UI selection state

---

## What To Stub With TODOs

The base code should include TODO markers for future scale work, including:

- viewport fetch debouncing
- stale request cancellation
- tile or region caching
- speculative prefetch of neighboring regions
- entity LOD by zoom level
- data normalization
- worker-based heavy computations
- eviction strategy for old regions
- performance tracing hooks
- render budget instrumentation

These should be clearly written but not implemented.

---

## What Good Base Code Looks Like

The output should feel like a serious starter, not a toy snippet.

It should have:

- file organization that can scale
- meaningful naming
- clear types
- working interaction skeleton
- basic mock data flow
- no premature complexity

Someone should be able to open the project and immediately see where future optimization work belongs.

---

## Explicit Non-Goals

Do not implement any of the following:

- real backend
- real database
- tile generation pipeline
- spatial index
- advanced zoom-level data switching
- batching logic
- offline persistence
- WebSocket live sync
- request retry strategy
- performance profiling dashboards
- production auth

These can be referenced only as future extension points.

---

## Acceptance Criteria

The generated starter is complete if:

- the app runs locally
- the user can pan and zoom
- mock entities render in world space
- entity selection works
- a details panel appears
- viewport changes go through a dedicated data hook/service path
- the project includes typed API contracts
- TODO markers clearly indicate future scale optimizations
- the code does not pretend to solve scale already

---

## Optional Seed Data Guidance

Provide a local mock dataset with enough entities to make the canvas feel spatial, for example:

- 200 to 1000 entities
- mixed entity kinds
- entities spread across a large coordinate space

This is only to exercise the scaffold and interaction model.

Do not simulate millions of entities yet.

---

## Suggested Prompt To Use Verbatim

Use the following instruction to generate the starter code:

> Build a React + TypeScript starter codebase for a viewport-driven infinite canvas explorer. The app should allow panning and zooming around a large 2D world and render mock spatial entities such as buildings, rooms, desks, devices, and annotations. Create only the base architecture and working scaffold. Include typed domain models, a viewport state hook, coordinate conversion utilities, a mock API service for fetching entities by visible region, a simple render surface, entity selection, a details side panel, and a debug overlay. Keep the rendering and data layers separate. Add clear TODO markers for future scale work such as caching, prefetching, deduplication, request cancellation, LOD, workers, and region eviction. Do not implement those optimizations yet. Do not solve the scale problem. The result should be clean, modular, and ready for future performance work.

---

## Extension Ideas For Later

These are not part of the base code, but the code structure should make them possible later:

- tile-based region fetching
- level-of-detail entity representations
- chunked network responses
- abortable requests
- canvas-only rendering
- worker-driven visibility calculations
- minimap
- hover clustering
- search by entity id/label
- URL-synced viewport
- persisted view state

---

## Final Instruction

Generate the base code as if this were the first commit of a larger scale-oriented frontend system.

Keep it clean.

Keep it modular.

Do not be clever.

Do not solve the hard problems yet.
