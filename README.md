# MindFlow — Interactive Mind Map Builder

![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=next.js)
![React](https://img.shields.io/badge/React-18-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-06B6D4?logo=tailwindcss)
![Zustand](https://img.shields.io/badge/Zustand-4-orange)
![React Flow](https://img.shields.io/badge/React_Flow-11-FF0072)
![Tests](https://img.shields.io/badge/tests-60_passing-22C55E)
![License](https://img.shields.io/badge/license-MIT-blue)

**Visual thinking, beautifully organized.** MindFlow is a browser-based mind mapping tool that lets you create, organize, and export rich mind maps with drag-and-drop nodes, animated edges, 6 gorgeous themes, auto-layout algorithms, and one-click export to PNG, JSON, and Markdown.

---

## Problem Statement

Thinking is non-linear — ideas branch, connect, and loop. But most tools force you into flat lists or rigid outlines. When you're brainstorming a new project, planning your week, or studying complex material, you need to see the shape of your thoughts at a glance.

Existing mind map tools are either too heavy (requiring sign-up, subscriptions, or heavy desktop installs) or too basic (no keyboard shortcuts, no themes, no real export). There's a gap for something that's both delightfully fast and genuinely powerful — something you can spin up instantly in a browser tab and still feel proud of the output.

MindFlow bridges that gap: it runs entirely in the browser, stores data locally so your maps are always private, and delivers a visual experience that makes thinking enjoyable.

---

## Features

- **Drag-and-drop canvas** — Pan, zoom, and freely position nodes using React Flow's production-grade graph engine
- **Keyboard-driven editing** — `Tab` adds a child, `Enter` adds a sibling, `Delete` removes a node, `Escape` deselects; double-click any node to edit inline
- **6 visual themes** — Ocean, Forest, Sunset, Monochrome, Candy, Neon — each with cohesive node colors, animated edge gradients, and a themed background
- **Auto-layout engine** — Dagre-powered hierarchical layout in four directions: Left→Right, Top→Bottom, Right→Left, Bottom→Top
- **Collapsible branches** — Click the collapse button on any node to hide its subtree; the node shows a badge with the child count
- **Node customization** — Set a custom hex color, attach an emoji icon, and write rich Markdown notes per node
- **Multi-map workspace** — Manage unlimited mind maps in the sidebar; create, rename, duplicate, and delete maps
- **Export everywhere** — Export to PNG (high-res 2×), JSON (round-trip importable), or Markdown outline; copy Markdown to clipboard in one click
- **Glassmorphism + Neubrutalism UI** — Frosted glass panels, animated edges, depth-aware node gradients, and micro-interaction hover states
- **Persistent state** — All maps auto-save to `localStorage`; your work is there when you come back
- **Live stats bar** — See node count, leaf count, tree depth, and last-save time at a glance
- **Minimap** — Navigate large maps with the interactive minimap overlay

---

## Tech Stack

| Technology | Purpose | Why chosen |
|---|---|---|
| **Next.js 14** | App framework | App Router for clean routing, standalone output for Docker |
| **React 18** | UI library | Concurrent rendering for smooth canvas interactions |
| **TypeScript (strict)** | Type safety | Catches shape mismatches across the node/edge data model |
| **React Flow 11** | Graph canvas | Battle-tested interactive graph engine with custom node/edge support |
| **Zustand 4** | State management | Minimal boilerplate, built-in `persist` middleware for localStorage |
| **Dagre** | Auto-layout | Industry-standard DAG layout for hierarchical trees |
| **Framer Motion 11** | Animations | Declarative spring animations for node mount/unmount and panel transitions |
| **Tailwind CSS 3** | Styling | Utility-first rapid styling with dark mode and arbitrary value support |
| **html2canvas** | PNG export | DOM-to-canvas rendering for high-resolution screenshot export |
| **Jest + ts-jest** | Testing | First-class TypeScript test runner with jsdom environment |

---

## Architecture

```
┌──────────────────────────────────────────────────────────┐
│                      Browser (Client)                     │
│                                                          │
│  ┌─────────────┐  ┌──────────────────────────────────┐  │
│  │   Sidebar   │  │         MindMapCanvas             │  │
│  │  (map list) │  │   ┌──────────────────────────┐   │  │
│  │  + themes   │  │   │   ReactFlow Provider     │   │  │
│  └─────────────┘  │   │  ┌──────────┐  ┌──────┐ │   │  │
│                   │   │  │CustomNode│  │Custom│ │   │  │
│  ┌─────────────┐  │   │  │ (React)  │  │ Edge │ │   │  │
│  │   Toolbar   │  │   │  └──────────┘  └──────┘ │   │  │
│  │ (export/    │  │   │   Controls / Minimap     │   │  │
│  │  layout)    │  │   └──────────────────────────┘   │  │
│  └─────────────┘  │   ┌──────────┐                   │  │
│                   │   │NodePanel │ (selected node)    │  │
│  ┌─────────────┐  │   └──────────┘                   │  │
│  │  StatsBar   │  └──────────────────────────────────┘  │
│  └─────────────┘                                        │
│                                                          │
│  ┌──────────────────────────────────────────────────┐   │
│  │              Zustand Store (persisted)            │   │
│  │  maps[] | activeMapId | isDarkMode | layoutDir   │   │
│  └──────────────────────────────────────────────────┘   │
│                                                          │
│  ┌──────────────────────────────────────────────────┐   │
│  │                  localStorage                     │   │
│  └──────────────────────────────────────────────────┘   │
└──────────────────────────────────────────────────────────┘
```

All state lives in Zustand and is synced to `localStorage` via the `persist` middleware. No server, no database — 100% client-side. React Flow owns the rendering canvas; the Zustand store owns the data model.

---

## Project Structure

```
mind-map-builder/
├── src/
│   ├── app/
│   │   ├── globals.css          # Tailwind base + custom scrollbar, glassmorphism, shimmer
│   │   ├── layout.tsx           # Root layout with Next.js metadata
│   │   └── page.tsx             # Entry point — composes Sidebar + Canvas + Toolbar
│   ├── components/
│   │   └── MindMap/
│   │       ├── CustomNode.tsx   # Animated draggable node with inline edit, hover controls
│   │       ├── CustomEdge.tsx   # Animated dashed bezier edge
│   │       ├── MindMapCanvas.tsx # ReactFlow canvas + keyboard shortcuts
│   │       ├── NodePanel.tsx    # Slide-in panel: notes, color picker, emoji selector
│   │       ├── Sidebar.tsx      # Map list, create/rename/delete/duplicate, theme picker
│   │       ├── StatsBar.tsx     # Bottom stats bar + keyboard shortcut hints
│   │       └── Toolbar.tsx      # Layout dropdown, export menu, import, dark mode toggle
│   ├── hooks/
│   │   └── useInitMaps.ts       # Seeds starter map on first load
│   ├── lib/
│   │   ├── export.ts            # PNG, JSON, Markdown export + import
│   │   ├── layout.ts            # Dagre auto-layout wrapper (4 directions)
│   │   ├── mindmap.ts           # Pure functions: create, add, update, delete, collapse nodes
│   │   ├── storage.ts           # localStorage helpers + starter map builder
│   │   ├── themes.ts            # 6 theme definitions + color accessors
│   │   └── utils.ts             # cn(), formatDate(), truncate(), generateId(), EMOJI_LIST
│   ├── store/
│   │   └── mindMapStore.ts      # Zustand store with all actions + React Flow handlers
│   └── types/
│       └── index.ts             # MindMap, MindMapNode, MindMapEdge, Theme, ThemeName types
├── tests/
│   └── lib/
│       ├── export.test.ts       # 8 tests for import/export functions
│       ├── layout.test.ts       # 8 tests for Dagre layout directions
│       ├── mindmap.test.ts      # 33 tests for core mind map logic
│       ├── themes.test.ts       # 7 tests for theme definitions
│       └── utils.test.ts        # 4 tests for utility functions
├── public/                      # Static assets
├── Dockerfile                   # Multi-stage production build
├── docker-compose.yml           # Production one-command deploy
├── docker-compose.dev.yml       # Dev with hot reload
├── jest.config.ts               # Jest + next/jest config
├── next.config.js               # Next.js config (standalone output)
├── tailwind.config.ts           # Tailwind with custom animations and colors
├── tsconfig.json                # TypeScript strict mode
└── .env.example                 # Environment variable reference
```

---

## Quick Start (Docker)

```bash
# 1. Clone
git clone https://github.com/AgastyaTeja1/project-2026-04-24-mind-map-builder.git
cd project-2026-04-24-mind-map-builder

# 2. Configure
cp .env.example .env.local

# 3. Run
docker-compose up -d

# 4. Open
open http://localhost:3000
```

---

## Local Dev Setup

### Prerequisites

- Node.js 20+
- npm 9+

### Install

```bash
git clone https://github.com/AgastyaTeja1/project-2026-04-24-mind-map-builder.git
cd project-2026-04-24-mind-map-builder
npm install
```

### Configure

```bash
cp .env.example .env.local
# Edit .env.local if needed (no required vars for local dev)
```

### Run

```bash
npm run dev        # http://localhost:3000
```

### Test

```bash
npm test           # Run all 60 tests
npm run test:coverage   # With coverage report
npm run lint       # ESLint check
```

### Build

```bash
npm run build      # Production build
npm start          # Serve production build
```

---

## Environment Variables

| Variable | Required | Default | Description | Example |
|---|---|---|---|---|
| `NEXT_PUBLIC_APP_NAME` | No | `MindFlow` | Application display name | `My Mind Maps` |
| `NEXT_PUBLIC_APP_URL` | No | `http://localhost:3000` | Public URL for metadata | `https://mindflow.app` |

No API keys or database credentials required — all data is stored in the browser.

---

## API Documentation

MindFlow is a fully client-side application with no backend API. All data operations happen in the browser via the Zustand store.

### Zustand Store Actions

| Action | Parameters | Description |
|---|---|---|
| `createMap(name, theme?)` | `name: string`, `theme?: ThemeName` | Create a new mind map |
| `deleteMap(id)` | `id: string` | Delete a map and its nodes |
| `renameMap(id, name)` | `id: string`, `name: string` | Rename a map |
| `setActiveMap(id)` | `id: string` | Switch to a different map |
| `importMap(map)` | `map: MindMap` | Import a map from JSON |
| `duplicateMap(id)` | `id: string` | Clone a map with a new ID |
| `updateMapTheme(id, theme)` | `id: string`, `theme: ThemeName` | Change map theme |
| `addChild(parentId, label?)` | `parentId: string` | Add child node |
| `addSibling(nodeId)` | `nodeId: string` | Add sibling node |
| `updateLabel(nodeId, label)` | `nodeId: string`, `label: string` | Update node text |
| `updateNotes(nodeId, notes)` | `nodeId: string`, `notes: string` | Update node notes |
| `updateColor(nodeId, color)` | `nodeId: string`, `color: string` | Set node color |
| `updateEmoji(nodeId, emoji)` | `nodeId: string`, `emoji: string` | Set node emoji |
| `removeNode(nodeId)` | `nodeId: string` | Delete node + descendants |
| `collapseNode(nodeId)` | `nodeId: string` | Toggle collapse/expand |

### Export Functions (src/lib/export.ts)

| Function | Description |
|---|---|
| `exportToPNG(elementId, filename)` | Renders canvas to 2× PNG and downloads |
| `exportToJSON(map)` | Downloads map as importable JSON file |
| `exportToMarkdown(map)` | Downloads map as indented Markdown outline |
| `importFromJSON(jsonString)` | Parses JSON string → MindMap object |
| `copyMarkdownToClipboard(map)` | Copies Markdown outline to clipboard |

---

## Data Model

```
MindMap {
  id: string              ── unique map identifier
  name: string            ── display name (also the root node label)
  nodes: MindMapNode[]    ── all nodes in the graph
  edges: MindMapEdge[]    ── all directed connections
  createdAt: string       ── ISO 8601 timestamp
  updatedAt: string       ── ISO 8601 timestamp
  theme: ThemeName        ── 'ocean' | 'forest' | 'sunset' | 'monochrome' | 'candy' | 'neon'
}

MindMapNode {
  id: string
  type: 'mindMapNode'
  position: { x: number; y: number }
  hidden?: boolean        ── true when parent is collapsed
  data: {
    label: string         ── node text
    depth: number         ── 0 = root, 1 = first-level child, ...
    notes?: string        ── optional Markdown notes
    color?: string        ── optional custom hex color
    emoji?: string        ── optional emoji prefix
    collapsed?: boolean   ── whether children are hidden
    childCount?: number   ── number of direct children
  }
}

MindMapEdge {
  id: string
  source: string          ── parent node id
  target: string          ── child node id
  type: 'mindMapEdge'
  hidden?: boolean        ── true when parent is collapsed
}
```

### Node Relationship Diagram

```
Root (depth=0)
├── Child A (depth=1)
│   ├── Grandchild A1 (depth=2)
│   └── Grandchild A2 (depth=2)
└── Child B (depth=1)
    └── Grandchild B1 (depth=2)

Edges: Root→ChildA, Root→ChildB, ChildA→GA1, ChildA→GA2, ChildB→GB1
```

---

## Deployment Guide

### Railway

```bash
# Connect GitHub repo → Railway auto-detects Next.js → Deploy
# Set env vars in Railway dashboard if needed
```

### Fly.io

```bash
fly auth login
fly launch --name mindflow --dockerfile Dockerfile
fly deploy
```

### DigitalOcean App Platform

1. Connect GitHub repository
2. Select `Dockerfile` as build method
3. Set port to `3000`
4. Deploy

### VPS (Ubuntu)

```bash
# Install Docker
curl -fsSL https://get.docker.com | sh

# Clone and run
git clone https://github.com/AgastyaTeja1/project-2026-04-24-mind-map-builder.git
cd project-2026-04-24-mind-map-builder
docker-compose up -d

# With nginx reverse proxy, set upstream to localhost:3000
```

---

## Design System

### Colors

| Role | Value | Usage |
|---|---|---|
| Root node | `#7c3aed → #4f46e5` | Gradient on the central topic |
| Depth-1 nodes | `#2563eb → #1d4ed8` | First-level children |
| Depth-2 nodes | `#0891b2 → #0e7490` | Second-level children |
| Canvas background | Per-theme radial gradient | Immersive context |
| Glass panels | `rgba(15,20,40,0.85)` + blur | Sidebar, toolbar, node panel |
| Edges | `rgba(255,255,255,0.4)` dashed | Animated signal flow |

### Typography

- Font: `Inter` (Next.js Google Fonts)
- Root node: `text-base font-bold`
- Depth-1 nodes: `text-sm font-semibold`
- Depth-2+ nodes: `text-xs font-medium`
- UI chrome: `text-xs` to `text-sm`

### Design Trends Implemented

1. **Glassmorphism** — Sidebar, toolbar, node panel, and dropdown menus use `backdrop-blur-[20px]` with `rgba` backgrounds and `border rgba(255,255,255,0.1)` borders
2. **Motion UI (Framer Motion)** — Nodes animate in with `opacity + scale` on mount; the NodePanel slides in from the right; dropdown menus fade+translate
3. **Micro-interactions** — Node hover shows floating action buttons (scale-in); buttons have `active:scale-95`; emoji picker has `hover:scale-125`; theme swatches have `hover:scale-105`
4. **Gradient accents** — Each depth level has a unique `bg-gradient-to-br` class; selected nodes pulse with an animated box-shadow; the toolbar logo uses `bg-gradient-to-br from-purple-500 to-blue-600`
5. **Animated edges** — Custom dashed edges with CSS `@keyframes dashdraw` create a flowing signal animation
6. **Dark mode** — Full dark-first design; light mode toggle persisted in Zustand store
7. **Neubrutalism elements** — Bold node padding with strong shadow contrasts; selected nodes get a hard `ring-2 ring-white` with scale transform

---

## Performance

- **localStorage persistence** — Instant load, no network round-trips
- **React Flow virtualization** — Only visible nodes are rendered; large maps stay smooth
- **Zustand `partialize`** — Only serializable state (nodes/edges/settings) is written to localStorage, never functions
- **Next.js standalone output** — Docker image excludes dev dependencies; production image is ~150MB
- **`useMemo` for node/edge types** — Custom node/edge type objects are stable refs to prevent React Flow re-renders

---

## Security

- **No server, no auth** — Attack surface is minimal; all data stays in the user's browser
- **No external API calls** — No tokens, no credentials, no third-party data transmission
- **Content Security Policy** — Next.js default headers; no `dangerouslySetInnerHTML` usage
- **Input sanitization** — Node labels are rendered as text (not HTML); emoji and color inputs are validated client-side
- **`localStorage` only** — Data never leaves the device unless the user explicitly exports

---

## Known Limitations

- **Single device** — No cloud sync; maps are stored in `localStorage` and don't roam between browsers or devices
- **PNG export quality** — `html2canvas` may misrender complex CSS gradients in some browsers; Firefox support is limited
- **No undo/redo** — Command history is not implemented in this version
- **Mobile** — Touch drag for repositioning nodes is limited by React Flow's mobile support
- **Large maps** — Maps with 500+ nodes may experience layout performance degradation with Dagre
- **No collaboration** — No real-time multiplayer; each user has their own local workspace

---

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feat/your-feature`
3. Follow the coding standards:
   - TypeScript strict mode — no `any` without justification
   - Pure functions for data transformations in `src/lib/`
   - React components use hooks, never class components
   - Tests required for new `src/lib/` functions
4. Run `npm test && npm run build` — both must pass
5. Open a pull request with a clear description of the change

---

## License

MIT © 2026 Daily Project Builder

Permission is hereby granted, free of charge, to any person obtaining a copy of this software to use, copy, modify, merge, publish, distribute, and sublicense, subject to the standard MIT terms.
