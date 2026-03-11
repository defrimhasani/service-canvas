# Service Canvas

A visual microservice architecture diagramming tool. Drag, connect, and annotate service nodes to map out your system topology — then save it to local storage for later.

## Features

- **10 service types** — Frontend, Backend, API Gateway, Auth, Database, Cache, Message Queue, Worker, External API, Storage — each with its own colour and icon
- **Drag-and-drop** — drag any service type from the sidebar onto the canvas
- **Connect services** — draw edges between nodes; each connection carries a protocol label (HTTP, gRPC, WebSocket, Queue, TCP, AMQP)
- **Inspector panel** — click any node or edge to edit its name, language, port, version, description, protocol, and notes
- **Keyboard shortcuts**
  - `Ctrl/Cmd + A` — select all nodes
  - `Ctrl/Cmd + C` — copy selected nodes
  - `Ctrl/Cmd + V` — paste (offset per paste so copies don't stack)
  - `Delete / Backspace` — delete selected nodes or edges
- **Auto Layout** — one-click left-to-right Dagre layout
- **Persistence** — diagrams are saved to `localStorage` and restored on reload
- **Mini-map** — bird's-eye view of the full diagram

## Tech stack

| Package | Purpose |
|---|---|
| [Next.js 16](https://nextjs.org) | App framework (App Router) |
| [React Flow 11](https://reactflow.dev) | Canvas rendering, node/edge graph |
| [Zustand 5](https://zustand-demo.pmnd.rs) | Global state management |
| [@dagrejs/dagre](https://github.com/dagrejs/dagre) | Auto-layout algorithm |
| [Lucide React](https://lucide.dev) | Icons |
| [Tailwind CSS 4](https://tailwindcss.com) | Utility styling |

## Project structure

```
app/
├── components/
│   ├── DiagramCanvas.tsx   # ReactFlow canvas, toolbar, keyboard shortcuts
│   ├── InspectorPanel.tsx  # Right-side node/edge property editor
│   ├── ServiceEdge.tsx     # Custom edge with protocol label
│   ├── ServiceNode.tsx     # Custom node card
│   └── Sidebar.tsx         # Draggable service type palette
├── config/
│   └── nodeTypes.ts        # Colour, icon, and label config for all 10 types
├── store/
│   └── diagram.ts          # Zustand store — nodes, edges, selection, persistence
├── utils/
│   └── autoLayout.ts       # Dagre-based auto-layout utility
├── icon.svg                # Favicon
├── apple-icon.svg          # iOS touch icon
├── layout.tsx              # Root layout + metadata
└── page.tsx                # App entry — composes the three-panel layout
```

## Getting started

```bash
bun install
bun dev
```

Open [http://localhost:3000](http://localhost:3000).

To build for production:

```bash
bun run build
bun start
```
