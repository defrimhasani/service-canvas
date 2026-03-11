"use client";

import { useCallback } from "react";
import {
  Monitor,
  Server,
  GitBranch,
  Database,
  Zap,
  Layers,
  Globe,
  Cpu,
  Shield,
  HardDrive,
} from "lucide-react";
import { SIDEBAR_NODE_TYPES, NODE_TYPE_CONFIGS } from "../config/nodeTypes";
import { ServiceType } from "../store/diagram";

const ICONS: Record<string, React.ComponentType<{ size?: number; style?: React.CSSProperties }>> = {
  Monitor,
  Server,
  GitBranch,
  Database,
  Zap,
  Layers,
  Globe,
  Cpu,
  Shield,
  HardDrive,
};

export default function Sidebar() {
  const onDragStart = useCallback(
    (event: React.DragEvent, serviceType: ServiceType) => {
      event.dataTransfer.setData("application/reactflow-type", serviceType);
      event.dataTransfer.effectAllowed = "move";
    },
    []
  );

  return (
    <aside
      style={{
        width: 200,
        flexShrink: 0,
        background: "#fff",
        borderRight: "1px solid #e5e7eb",
        display: "flex",
        flexDirection: "column",
        overflowY: "auto",
      }}
    >
      <div
        style={{
          padding: "14px 14px 8px",
          fontWeight: 700,
          fontSize: 13,
          color: "#374151",
          letterSpacing: "0.04em",
          textTransform: "uppercase",
          borderBottom: "1px solid #f3f4f6",
        }}
      >
        Services
      </div>
      <div style={{ padding: "8px 10px", display: "flex", flexDirection: "column", gap: 4 }}>
        {SIDEBAR_NODE_TYPES.map((type) => {
          const config = NODE_TYPE_CONFIGS[type];
          const IconComponent = ICONS[config.icon] ?? Server;
          return (
            <div
              key={type}
              draggable
              onDragStart={(e) => onDragStart(e, type)}
              title={config.description}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                padding: "7px 10px",
                borderRadius: 8,
                cursor: "grab",
                background: config.bgColor,
                border: `1.5px solid ${config.borderColor}30`,
                transition: "box-shadow 0.12s, border-color 0.12s",
                userSelect: "none",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.boxShadow = `0 0 0 2px ${config.color}50`;
                (e.currentTarget as HTMLDivElement).style.borderColor = config.color + "80";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.boxShadow = "";
                (e.currentTarget as HTMLDivElement).style.borderColor = config.borderColor + "30";
              }}
            >
              <div
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: 7,
                  background: config.color + "20",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <IconComponent size={14} style={{ color: config.color }} />
              </div>
              <div>
                <div style={{ fontSize: 12, fontWeight: 600, color: "#1a1a1a", lineHeight: 1.3 }}>
                  {config.label}
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <div
        style={{
          marginTop: "auto",
          padding: "10px 14px",
          borderTop: "1px solid #f3f4f6",
          fontSize: 11,
          color: "#9ca3af",
          lineHeight: 1.5,
        }}
      >
        Drag a service onto the canvas to add it.
      </div>
    </aside>
  );
}
