import { create } from "zustand";
import {
  Node,
  Edge,
  Connection,
  addEdge,
  applyNodeChanges,
  applyEdgeChanges,
  NodeChange,
  EdgeChange,
} from "reactflow";

export type ServiceType =
  | "frontend"
  | "backend"
  | "api-gateway"
  | "database"
  | "cache"
  | "queue"
  | "external-api"
  | "worker"
  | "auth"
  | "storage";

export type Protocol = "HTTP" | "gRPC" | "WebSocket" | "Queue" | "TCP" | "AMQP";

export interface ServiceNodeData {
  name: string;
  serviceType: ServiceType;
  language?: string;
  port?: string;
  description?: string;
  version?: string;
  tags?: string[];
}

export interface EdgeData {
  protocol?: Protocol;
  notes?: string;
  label?: string;
  animated?: boolean;
}

interface DiagramState {
  nodes: Node<ServiceNodeData>[];
  edges: Edge<EdgeData>[];
  selectedNodeId: string | null;
  selectedEdgeId: string | null;
  diagramName: string;
  lastSaved: Date | null;

  // Node actions
  onNodesChange: (changes: NodeChange[]) => void;
  onEdgesChange: (changes: EdgeChange[]) => void;
  onConnect: (connection: Connection) => void;
  addNode: (node: Node<ServiceNodeData>) => void;
  updateNodeData: (id: string, data: Partial<ServiceNodeData>) => void;
  deleteNode: (id: string) => void;
  setSelectedNodeId: (id: string | null) => void;
  setSelectedEdgeId: (id: string | null) => void;
  updateEdgeData: (id: string, data: Partial<EdgeData>) => void;
  deleteEdge: (id: string) => void;

  // Diagram actions
  setDiagramName: (name: string) => void;
  setNodes: (nodes: Node<ServiceNodeData>[]) => void;
  setEdges: (edges: Edge<EdgeData>[]) => void;
  saveDiagram: () => void;
  loadDiagram: () => void;
  clearDiagram: () => void;
}

const STORAGE_KEY = "service-canvas-diagram";

const defaultNodes: Node<ServiceNodeData>[] = [
  {
    id: "1",
    type: "serviceNode",
    position: { x: 100, y: 200 },
    data: {
      name: "Frontend",
      serviceType: "frontend",
      language: "React",
      port: "3000",
      description: "Web client application",
    },
  },
  {
    id: "2",
    type: "serviceNode",
    position: { x: 400, y: 200 },
    data: {
      name: "API Gateway",
      serviceType: "api-gateway",
      language: "Node.js",
      port: "8080",
      description: "Routes requests to services",
    },
  },
  {
    id: "3",
    type: "serviceNode",
    position: { x: 700, y: 100 },
    data: {
      name: "Auth Service",
      serviceType: "auth",
      language: "Go",
      port: "8081",
      description: "Handles authentication and JWT",
    },
  },
  {
    id: "4",
    type: "serviceNode",
    position: { x: 700, y: 300 },
    data: {
      name: "Orders Service",
      serviceType: "backend",
      language: "Python",
      port: "8082",
      description: "Manages order lifecycle",
    },
  },
  {
    id: "5",
    type: "serviceNode",
    position: { x: 1000, y: 100 },
    data: {
      name: "PostgreSQL",
      serviceType: "database",
      description: "Primary relational database",
      port: "5432",
    },
  },
  {
    id: "6",
    type: "serviceNode",
    position: { x: 1000, y: 300 },
    data: {
      name: "Redis Cache",
      serviceType: "cache",
      description: "In-memory cache",
      port: "6379",
    },
  },
];

const defaultEdges: Edge<EdgeData>[] = [
  {
    id: "e1-2",
    source: "1",
    target: "2",
    type: "serviceEdge",
    data: { protocol: "HTTP", notes: "REST", label: "HTTP/REST" },
  },
  {
    id: "e2-3",
    source: "2",
    target: "3",
    type: "serviceEdge",
    data: { protocol: "HTTP", notes: "JWT validation", label: "HTTP" },
  },
  {
    id: "e2-4",
    source: "2",
    target: "4",
    type: "serviceEdge",
    data: { protocol: "gRPC", notes: "Order creation", label: "gRPC" },
  },
  {
    id: "e3-5",
    source: "3",
    target: "5",
    type: "serviceEdge",
    data: { protocol: "TCP", notes: "User data", label: "SQL" },
  },
  {
    id: "e4-6",
    source: "4",
    target: "6",
    type: "serviceEdge",
    data: { protocol: "TCP", notes: "Session cache", label: "Redis" },
  },
];

export const useDiagramStore = create<DiagramState>((set, get) => ({
  nodes: defaultNodes,
  edges: defaultEdges,
  selectedNodeId: null,
  selectedEdgeId: null,
  diagramName: "My Architecture",
  lastSaved: null,

  onNodesChange: (changes) =>
    set((state) => ({ nodes: applyNodeChanges(changes, state.nodes) as Node<ServiceNodeData>[] })),

  onEdgesChange: (changes) =>
    set((state) => ({ edges: applyEdgeChanges(changes, state.edges) as Edge<EdgeData>[] })),

  onConnect: (connection) =>
    set((state) => ({
      edges: addEdge(
        {
          ...connection,
          type: "serviceEdge",
          data: { protocol: "HTTP", label: "HTTP" },
        },
        state.edges
      ) as Edge<EdgeData>[],
    })),

  addNode: (node) =>
    set((state) => ({ nodes: [...state.nodes, node] })),

  updateNodeData: (id, data) =>
    set((state) => ({
      nodes: state.nodes.map((n) =>
        n.id === id ? { ...n, data: { ...n.data, ...data } } : n
      ),
    })),

  deleteNode: (id) =>
    set((state) => ({
      nodes: state.nodes.filter((n) => n.id !== id),
      edges: state.edges.filter((e) => e.source !== id && e.target !== id),
      selectedNodeId: state.selectedNodeId === id ? null : state.selectedNodeId,
    })),

  setSelectedNodeId: (id) =>
    set({ selectedNodeId: id, selectedEdgeId: null }),

  setSelectedEdgeId: (id) =>
    set({ selectedEdgeId: id, selectedNodeId: null }),

  updateEdgeData: (id, data) =>
    set((state) => ({
      edges: state.edges.map((e) =>
        e.id === id ? { ...e, data: { ...e.data, ...data } } : e
      ),
    })),

  deleteEdge: (id) =>
    set((state) => ({
      edges: state.edges.filter((e) => e.id !== id),
      selectedEdgeId: state.selectedEdgeId === id ? null : state.selectedEdgeId,
    })),

  setDiagramName: (name) => set({ diagramName: name }),

  setNodes: (nodes) => set({ nodes }),

  setEdges: (edges) => set({ edges }),

  saveDiagram: () => {
    const { nodes, edges, diagramName } = get();
    const payload = { nodes, edges, diagramName, savedAt: new Date().toISOString() };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    set({ lastSaved: new Date() });
  },

  loadDiagram: () => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    try {
      const { nodes, edges, diagramName } = JSON.parse(raw);
      set({ nodes, edges, diagramName });
    } catch {
      // ignore parse errors
    }
  },

  clearDiagram: () =>
    set({ nodes: [], edges: [], selectedNodeId: null, selectedEdgeId: null }),
}));
