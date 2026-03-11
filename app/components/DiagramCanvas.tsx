"use client";

import { useCallback, useRef, useEffect } from "react";
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  NodeTypes,
  EdgeTypes,
  ReactFlowProvider,
  useReactFlow,
  BackgroundVariant,
  MarkerType,
} from "reactflow";
import "reactflow/dist/style.css";

import { useDiagramStore, ServiceNodeData } from "../store/diagram";
import { NODE_TYPE_CONFIGS } from "../config/nodeTypes";
import ServiceNode from "./ServiceNode";
import ServiceEdge from "./ServiceEdge";
import { getAutoLayoutedElements } from "../utils/autoLayout";
import { ServiceType } from "../store/diagram";
import { Node } from "reactflow";

const nodeTypes: NodeTypes = {
  serviceNode: ServiceNode,
};

const edgeTypes: EdgeTypes = {
  serviceEdge: ServiceEdge,
};

const defaultEdgeOptions = {
  type: "serviceEdge" as const,
  markerEnd: { type: MarkerType.ArrowClosed, width: 14, height: 14, color: "#9ca3af" },
};

let nodeIdCounter = 100;
function generateNodeId() {
  // Always step above the highest numeric suffix already in the store
  const { nodes } = useDiagramStore.getState();
  const max = nodes.reduce((acc, n) => {
    const num = parseInt(n.id.replace(/^\D+/, ""), 10);
    return isNaN(num) ? acc : Math.max(acc, num);
  }, nodeIdCounter);
  nodeIdCounter = max + 1;
  return `node-${nodeIdCounter}`;
}

const PASTE_OFFSET = 24; // px offset per paste so stacked copies are visible

function Canvas() {
  const reactFlowWrapper = useRef<HTMLDivElement>(null);
  const { screenToFlowPosition } = useReactFlow();
  const clipboard = useRef<Node<ServiceNodeData>[]>([]);
  const pasteCount = useRef(0);

  const nodes = useDiagramStore((s) => s.nodes);
  const edges = useDiagramStore((s) => s.edges);
  const onNodesChange = useDiagramStore((s) => s.onNodesChange);
  const onEdgesChange = useDiagramStore((s) => s.onEdgesChange);
  const onConnect = useDiagramStore((s) => s.onConnect);
  const addNode = useDiagramStore((s) => s.addNode);
  const setSelectedNodeId = useDiagramStore((s) => s.setSelectedNodeId);
  const setSelectedEdgeId = useDiagramStore((s) => s.setSelectedEdgeId);
  const setNodes = useDiagramStore((s) => s.setNodes);
  const setEdges = useDiagramStore((s) => s.setEdges);
  const saveDiagram = useDiagramStore((s) => s.saveDiagram);
  const loadDiagram = useDiagramStore((s) => s.loadDiagram);
  const diagramName = useDiagramStore((s) => s.diagramName);
  const setDiagramName = useDiagramStore((s) => s.setDiagramName);
  const lastSaved = useDiagramStore((s) => s.lastSaved);
  const clearDiagram = useDiagramStore((s) => s.clearDiagram);

  // Load diagram from localStorage on mount
  useEffect(() => {
    loadDiagram();
  }, [loadDiagram]);

  // Keyboard shortcuts: Ctrl+A (select all), Ctrl+C (copy), Ctrl+V (paste)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const mod = e.ctrlKey || e.metaKey;
      if (!mod) return;

      const active = document.activeElement;
      const inInput =
        active instanceof HTMLInputElement ||
        active instanceof HTMLTextAreaElement ||
        active instanceof HTMLSelectElement;

      if (e.key === "a") {
        if (inInput) return;
        e.preventDefault();
        const { nodes: currentNodes } = useDiagramStore.getState();
        setNodes(currentNodes.map((n) => ({ ...n, selected: true })));
        return;
      }

      if (e.key === "c") {
        if (inInput) return;
        const { nodes: currentNodes } = useDiagramStore.getState();
        const selected = currentNodes.filter((n) => n.selected);
        if (selected.length === 0) return;
        clipboard.current = selected;
        pasteCount.current = 0;
        return;
      }

      if (e.key === "v") {
        if (inInput) return;
        if (clipboard.current.length === 0) return;
        e.preventDefault();
        pasteCount.current += 1;
        const offset = PASTE_OFFSET * pasteCount.current;
        const idMap: Record<string, string> = {};
        const newNodes: Node<ServiceNodeData>[] = clipboard.current.map((n) => {
          const newId = generateNodeId();
          idMap[n.id] = newId;
          return {
            ...n,
            id: newId,
            selected: true,
            position: { x: n.position.x + offset, y: n.position.y + offset },
          };
        });
        // Deselect existing nodes, then add the pasted ones
        const { nodes: currentNodes } = useDiagramStore.getState();
        setNodes([
          ...currentNodes.map((n) => ({ ...n, selected: false })),
          ...newNodes,
        ]);
        return;
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [setNodes]);

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
  }, []);

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();
      const serviceType = event.dataTransfer.getData("application/reactflow-type") as ServiceType;
      if (!serviceType) return;

      const config = NODE_TYPE_CONFIGS[serviceType];
      const position = screenToFlowPosition({ x: event.clientX, y: event.clientY });

      const newNode: Node<ServiceNodeData> = {
        id: generateNodeId(),
        type: "serviceNode",
        position,
        data: {
          name: config.label,
          serviceType,
          description: config.description,
        },
      };

      addNode(newNode);
    },
    [screenToFlowPosition, addNode]
  );

  const handlePaneClick = useCallback(() => {
    setSelectedNodeId(null);
    setSelectedEdgeId(null);
  }, [setSelectedNodeId, setSelectedEdgeId]);

  const handleAutoLayout = useCallback(() => {
    const { nodes: layoutedNodes, edges: layoutedEdges } = getAutoLayoutedElements(
      nodes,
      edges,
      "LR"
    );
    setNodes(layoutedNodes as Node<ServiceNodeData>[]);
    setEdges(layoutedEdges);
  }, [nodes, edges, setNodes, setEdges]);

  const formatSaved = lastSaved
    ? lastSaved.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    : null;

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", minHeight: 0 }}>
      {/* Toolbar */}
      <div
        style={{
          height: 48,
          background: "#fff",
          borderBottom: "1px solid #e5e7eb",
          display: "flex",
          alignItems: "center",
          padding: "0 16px",
          gap: 12,
          flexShrink: 0,
        }}
      >
        {/* Diagram name */}
        <input
          value={diagramName}
          onChange={(e) => setDiagramName(e.target.value)}
          style={{
            border: "none",
            outline: "none",
            fontSize: 15,
            fontWeight: 700,
            color: "#111827",
            background: "transparent",
            minWidth: 0,
            flex: "0 0 auto",
            maxWidth: 260,
          }}
        />

        <div style={{ flex: 1 }} />

        {formatSaved && (
          <span style={{ fontSize: 12, color: "#9ca3af" }}>Saved at {formatSaved}</span>
        )}

        <button
          onClick={handleAutoLayout}
          style={toolbarButtonStyle}
          title="Auto-arrange all nodes"
        >
          Auto Layout
        </button>

        <button onClick={saveDiagram} style={{ ...toolbarButtonStyle, ...primaryButtonStyle }}>
          Save
        </button>

        <button
          onClick={() => {
            if (confirm("Clear all nodes and edges?")) clearDiagram();
          }}
          style={{ ...toolbarButtonStyle, color: "#dc2626", borderColor: "#fecaca" }}
        >
          Clear
        </button>
      </div>

      {/* Flow canvas */}
      <div ref={reactFlowWrapper} style={{ flex: 1, minHeight: 0 }}>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onDrop={onDrop}
          onDragOver={onDragOver}
          onPaneClick={handlePaneClick}
          nodeTypes={nodeTypes}
          edgeTypes={edgeTypes}
          defaultEdgeOptions={defaultEdgeOptions}
          proOptions={{ hideAttribution: true }}
          fitView
          fitViewOptions={{ padding: 0.2 }}
          minZoom={0.2}
          maxZoom={2}
          snapToGrid
          snapGrid={[16, 16]}
          deleteKeyCode="Delete"
          style={{ background: "#f8fafc" }}
        >
          <Background variant={BackgroundVariant.Dots} gap={20} size={1} color="#d1d5db" />
          <Controls
            style={{
              bottom: 16,
              left: 16,
              boxShadow: "0 1px 6px rgba(0,0,0,0.1)",
              borderRadius: 8,
              overflow: "hidden",
              border: "1px solid #e5e7eb",
            }}
          />
          <MiniMap
            style={{
              bottom: 16,
              right: 16,
              border: "1px solid #e5e7eb",
              borderRadius: 8,
              overflow: "hidden",
            }}
            nodeColor={(node) => {
              const data = node.data as ServiceNodeData;
              return NODE_TYPE_CONFIGS[data?.serviceType]?.color ?? "#6b7280";
            }}
            maskColor="rgba(248,250,252,0.7)"
          />
        </ReactFlow>
      </div>
    </div>
  );
}

const toolbarButtonStyle: React.CSSProperties = {
  padding: "5px 12px",
  border: "1.5px solid #e5e7eb",
  borderRadius: 7,
  background: "#fff",
  color: "#374151",
  fontSize: 13,
  fontWeight: 500,
  cursor: "pointer",
  whiteSpace: "nowrap",
};

const primaryButtonStyle: React.CSSProperties = {
  background: "#111827",
  color: "#fff",
  borderColor: "#111827",
};

export default function DiagramCanvas() {
  return (
    <ReactFlowProvider>
      <Canvas />
    </ReactFlowProvider>
  );
}
