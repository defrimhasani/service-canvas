"use client";

import { memo, useCallback } from "react";
import {
  EdgeProps,
  BaseEdge,
  EdgeLabelRenderer,
  getSmoothStepPath,
} from "reactflow";
import { EdgeData } from "../store/diagram";
import { useDiagramStore } from "../store/diagram";

const PROTOCOL_COLORS: Record<string, string> = {
  HTTP: "#0284c7",
  gRPC: "#7c3aed",
  WebSocket: "#0891b2",
  Queue: "#b91c1c",
  TCP: "#4b5563",
  AMQP: "#b45309",
};

function ServiceEdge({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  data,
  selected,
  markerEnd,
}: EdgeProps<EdgeData>) {
  const setSelectedEdgeId = useDiagramStore((s) => s.setSelectedEdgeId);
  const selectedEdgeId = useDiagramStore((s) => s.selectedEdgeId);
  const deleteEdge = useDiagramStore((s) => s.deleteEdge);

  const isSelected = selected || selectedEdgeId === id;

  const protocol = data?.protocol ?? "HTTP";
  const color = PROTOCOL_COLORS[protocol] ?? "#6b7280";

  const [edgePath, labelX, labelY] = getSmoothStepPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
    borderRadius: 8,
  });

  const handleClick = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      setSelectedEdgeId(id);
    },
    [setSelectedEdgeId, id]
  );

  const handleDelete = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      deleteEdge(id);
    },
    [deleteEdge, id]
  );

  const label = data?.label ?? protocol;

  return (
    <>
      <BaseEdge
        id={id}
        path={edgePath}
        markerEnd={markerEnd}
        style={{
          stroke: isSelected ? color : color + "99",
          strokeWidth: isSelected ? 2.5 : 1.5,
          cursor: "pointer",
        }}
        interactionWidth={12}
      />
      <EdgeLabelRenderer>
        <div
          onClick={handleClick}
          style={{
            position: "absolute",
            transform: `translate(-50%, -50%) translate(${labelX}px,${labelY}px)`,
            pointerEvents: "all",
          }}
          className="nodrag nopan"
        >
          <div
            style={{
              background: isSelected ? color : "#fff",
              color: isSelected ? "#fff" : color,
              border: `1.5px solid ${color}`,
              borderRadius: 6,
              padding: "2px 7px",
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: "0.01em",
              whiteSpace: "nowrap",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: 4,
              boxShadow: isSelected
                ? `0 0 0 2px ${color}40`
                : "0 1px 4px rgba(0,0,0,0.08)",
            }}
          >
            {label}
            {isSelected && (
              <button
                onClick={handleDelete}
                style={{
                  marginLeft: 2,
                  background: "rgba(255,255,255,0.25)",
                  border: "none",
                  borderRadius: 3,
                  color: "#fff",
                  cursor: "pointer",
                  fontSize: 10,
                  lineHeight: 1,
                  padding: "1px 3px",
                }}
                title="Delete connection"
              >
                ×
              </button>
            )}
          </div>
        </div>
      </EdgeLabelRenderer>
    </>
  );
}

export default memo(ServiceEdge);
