"use client";

import { useCallback } from "react";
import { useDiagramStore, Protocol } from "../store/diagram";
import { NODE_TYPE_CONFIGS } from "../config/nodeTypes";
import { ServiceType } from "../store/diagram";

const PROTOCOLS: Protocol[] = ["HTTP", "gRPC", "WebSocket", "Queue", "TCP", "AMQP"];

const SERVICE_TYPES: ServiceType[] = [
  "frontend",
  "backend",
  "api-gateway",
  "auth",
  "database",
  "cache",
  "queue",
  "worker",
  "external-api",
  "storage",
];

export default function InspectorPanel() {
  const selectedNodeId = useDiagramStore((s) => s.selectedNodeId);
  const selectedEdgeId = useDiagramStore((s) => s.selectedEdgeId);
  const nodes = useDiagramStore((s) => s.nodes);
  const edges = useDiagramStore((s) => s.edges);
  const updateNodeData = useDiagramStore((s) => s.updateNodeData);
  const updateEdgeData = useDiagramStore((s) => s.updateEdgeData);
  const deleteNode = useDiagramStore((s) => s.deleteNode);
  const deleteEdge = useDiagramStore((s) => s.deleteEdge);
  const setSelectedNodeId = useDiagramStore((s) => s.setSelectedNodeId);
  const setSelectedEdgeId = useDiagramStore((s) => s.setSelectedEdgeId);

  const selectedNode = nodes.find((n) => n.id === selectedNodeId);
  const selectedEdge = edges.find((e) => e.id === selectedEdgeId);

  const handleNodeChange = useCallback(
    (field: string, value: string) => {
      if (!selectedNodeId) return;
      updateNodeData(selectedNodeId, { [field]: value });
    },
    [updateNodeData, selectedNodeId]
  );

  const handleEdgeChange = useCallback(
    (field: string, value: string) => {
      if (!selectedEdgeId) return;
      updateEdgeData(selectedEdgeId, { [field]: value });
    },
    [updateEdgeData, selectedEdgeId]
  );

  const panelStyle: React.CSSProperties = {
    width: 240,
    flexShrink: 0,
    background: "#fff",
    borderLeft: "1px solid #e5e7eb",
    display: "flex",
    flexDirection: "column",
    overflowY: "auto",
  };

  const headerStyle: React.CSSProperties = {
    padding: "14px 14px 8px",
    fontWeight: 700,
    fontSize: 13,
    color: "#374151",
    letterSpacing: "0.04em",
    textTransform: "uppercase",
    borderBottom: "1px solid #f3f4f6",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
  };

  const fieldStyle: React.CSSProperties = {
    display: "flex",
    flexDirection: "column",
    gap: 4,
    marginBottom: 12,
  };

  const labelStyle: React.CSSProperties = {
    fontSize: 11,
    fontWeight: 600,
    color: "#6b7280",
    textTransform: "uppercase",
    letterSpacing: "0.05em",
  };

  const inputStyle: React.CSSProperties = {
    padding: "6px 9px",
    border: "1.5px solid #e5e7eb",
    borderRadius: 7,
    fontSize: 13,
    color: "#111827",
    background: "#f9fafb",
    outline: "none",
    width: "100%",
    boxSizing: "border-box",
  };

  const selectStyle: React.CSSProperties = {
    ...inputStyle,
    cursor: "pointer",
  };

  const deleteButtonStyle: React.CSSProperties = {
    margin: "16px 14px 0",
    padding: "7px 0",
    border: "1.5px solid #fecaca",
    borderRadius: 8,
    background: "#fff5f5",
    color: "#dc2626",
    fontSize: 13,
    fontWeight: 600,
    cursor: "pointer",
    width: "calc(100% - 28px)",
  };

  if (selectedNode) {
    const data = selectedNode.data;
    const config = NODE_TYPE_CONFIGS[data.serviceType] ?? NODE_TYPE_CONFIGS.backend;

    return (
      <aside style={panelStyle}>
        <div style={headerStyle}>
          <span>Node</span>
          <button
            onClick={() => setSelectedNodeId(null)}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              color: "#9ca3af",
              fontSize: 18,
              lineHeight: 1,
              padding: 0,
            }}
            title="Close"
          >
            ×
          </button>
        </div>
        <div style={{ padding: "12px 14px" }}>
          {/* Accent bar */}
          <div
            style={{
              height: 4,
              borderRadius: 4,
              background: config.color,
              marginBottom: 14,
              opacity: 0.8,
            }}
          />

          <div style={fieldStyle}>
            <label style={labelStyle}>Name</label>
            <input
              style={inputStyle}
              value={data.name}
              onChange={(e) => handleNodeChange("name", e.target.value)}
            />
          </div>

          <div style={fieldStyle}>
            <label style={labelStyle}>Service Type</label>
            <select
              style={selectStyle}
              value={data.serviceType}
              onChange={(e) => handleNodeChange("serviceType", e.target.value)}
            >
              {SERVICE_TYPES.map((t) => (
                <option key={t} value={t}>
                  {NODE_TYPE_CONFIGS[t].label}
                </option>
              ))}
            </select>
          </div>

          <div style={fieldStyle}>
            <label style={labelStyle}>Language / Runtime</label>
            <input
              style={inputStyle}
              value={data.language ?? ""}
              placeholder="e.g. Node.js, Python, Go"
              onChange={(e) => handleNodeChange("language", e.target.value)}
            />
          </div>

          <div style={fieldStyle}>
            <label style={labelStyle}>Port</label>
            <input
              style={inputStyle}
              value={data.port ?? ""}
              placeholder="e.g. 8080"
              onChange={(e) => handleNodeChange("port", e.target.value)}
            />
          </div>

          <div style={fieldStyle}>
            <label style={labelStyle}>Version</label>
            <input
              style={inputStyle}
              value={data.version ?? ""}
              placeholder="e.g. 1.0.0"
              onChange={(e) => handleNodeChange("version", e.target.value)}
            />
          </div>

          <div style={fieldStyle}>
            <label style={labelStyle}>Description / Notes</label>
            <textarea
              style={{ ...inputStyle, minHeight: 64, resize: "vertical" }}
              value={data.description ?? ""}
              placeholder="Notes about this service..."
              onChange={(e) => handleNodeChange("description", e.target.value)}
            />
          </div>
        </div>

        <button
          style={deleteButtonStyle}
          onClick={() => deleteNode(selectedNode.id)}
        >
          Delete Node
        </button>
      </aside>
    );
  }

  if (selectedEdge) {
    const data = selectedEdge.data ?? {};
    const sourceNode = nodes.find((n) => n.id === selectedEdge.source);
    const targetNode = nodes.find((n) => n.id === selectedEdge.target);

    return (
      <aside style={panelStyle}>
        <div style={headerStyle}>
          <span>Connection</span>
          <button
            onClick={() => setSelectedEdgeId(null)}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              color: "#9ca3af",
              fontSize: 18,
              lineHeight: 1,
              padding: 0,
            }}
            title="Close"
          >
            ×
          </button>
        </div>
        <div style={{ padding: "12px 14px" }}>
          {sourceNode && targetNode && (
            <div
              style={{
                fontSize: 12,
                color: "#6b7280",
                marginBottom: 14,
                padding: "6px 10px",
                background: "#f9fafb",
                borderRadius: 7,
                border: "1px solid #e5e7eb",
              }}
            >
              <span style={{ fontWeight: 600, color: "#111827" }}>{sourceNode.data.name}</span>
              <span style={{ margin: "0 6px" }}>→</span>
              <span style={{ fontWeight: 600, color: "#111827" }}>{targetNode.data.name}</span>
            </div>
          )}

          <div style={fieldStyle}>
            <label style={labelStyle}>Protocol</label>
            <select
              style={selectStyle}
              value={data.protocol ?? "HTTP"}
              onChange={(e) => handleEdgeChange("protocol", e.target.value)}
            >
              {PROTOCOLS.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>

          <div style={fieldStyle}>
            <label style={labelStyle}>Label</label>
            <input
              style={inputStyle}
              value={data.label ?? ""}
              placeholder="e.g. REST, GraphQL"
              onChange={(e) => handleEdgeChange("label", e.target.value)}
            />
          </div>

          <div style={fieldStyle}>
            <label style={labelStyle}>Notes</label>
            <textarea
              style={{ ...inputStyle, minHeight: 60, resize: "vertical" }}
              value={data.notes ?? ""}
              placeholder="Notes about this connection..."
              onChange={(e) => handleEdgeChange("notes", e.target.value)}
            />
          </div>
        </div>

        <button
          style={deleteButtonStyle}
          onClick={() => deleteEdge(selectedEdge.id)}
        >
          Delete Connection
        </button>
      </aside>
    );
  }

  return (
    <aside style={panelStyle}>
      <div style={headerStyle}>
        <span>Inspector</span>
      </div>
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: 24,
          color: "#9ca3af",
          fontSize: 13,
          textAlign: "center",
          gap: 8,
        }}
      >
        <div style={{ fontSize: 32 }}>☞</div>
        <div>Select a node or connection to inspect and edit its properties.</div>
      </div>
    </aside>
  );
}
