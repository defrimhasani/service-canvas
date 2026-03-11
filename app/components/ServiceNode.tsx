"use client";

import { memo, useCallback } from "react";
import { Handle, Position, NodeProps } from "reactflow";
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
  Trash2,
} from "lucide-react";
import { ServiceNodeData } from "../store/diagram";
import { NODE_TYPE_CONFIGS } from "../config/nodeTypes";
import { useDiagramStore } from "../store/diagram";

const ICONS: Record<string, React.ComponentType<{ size?: number; className?: string; style?: React.CSSProperties; color?: string }>> = {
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

function ServiceNode({ id, data, selected }: NodeProps<ServiceNodeData>) {
  const config = NODE_TYPE_CONFIGS[data.serviceType] ?? NODE_TYPE_CONFIGS.backend;
  const IconComponent = ICONS[config.icon] ?? Server;
  const deleteNode = useDiagramStore((s) => s.deleteNode);
  const setSelectedNodeId = useDiagramStore((s) => s.setSelectedNodeId);

  const handleDelete = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      deleteNode(id);
    },
    [deleteNode, id]
  );

  const handleClick = useCallback(() => {
    setSelectedNodeId(id);
  }, [setSelectedNodeId, id]);

  return (
    <div
      onClick={handleClick}
      className="relative min-w-[180px] rounded-xl shadow-md transition-all duration-150 cursor-pointer"
      style={{
        background: config.bgColor,
        border: `2px solid ${selected ? config.color : config.borderColor + "80"}`,
        boxShadow: selected
          ? `0 0 0 3px ${config.color}40, 0 4px 16px ${config.color}20`
          : "0 2px 8px rgba(0,0,0,0.08)",
      }}
    >
      {/* Delete button */}
      {selected && (
        <button
          onClick={handleDelete}
          className="absolute -top-2 -right-2 w-5 h-5 rounded-full flex items-center justify-center z-10 transition-colors"
          style={{ background: "#ef4444", color: "#fff" }}
          title="Delete node"
        >
          <Trash2 size={10} />
        </button>
      )}

      {/* Header */}
      <div
        className="flex items-center gap-2 px-3 pt-3 pb-2"
        style={{ borderBottom: `1px solid ${config.color}20` }}
      >
        <div
          className="flex items-center justify-center w-7 h-7 rounded-lg flex-shrink-0"
          style={{ background: config.color + "20" }}
        >
          <IconComponent size={14} style={{ color: config.color }} />
        </div>
        <div className="flex-1 min-w-0">
          <div
            className="font-semibold text-sm leading-tight truncate"
            style={{ color: "#1a1a1a" }}
          >
            {data.name}
          </div>
          <div className="text-xs mt-0.5" style={{ color: config.color }}>
            {config.label}
          </div>
        </div>
      </div>

      {/* Metadata */}
      <div className="px-3 py-2 space-y-1">
        {data.language && (
          <div className="flex items-center gap-1.5">
            <span className="text-xs text-gray-400 w-14 flex-shrink-0">Language</span>
            <span className="text-xs font-medium text-gray-700 truncate">{data.language}</span>
          </div>
        )}
        {data.port && (
          <div className="flex items-center gap-1.5">
            <span className="text-xs text-gray-400 w-14 flex-shrink-0">Port</span>
            <span className="text-xs font-medium text-gray-700">{data.port}</span>
          </div>
        )}
        {data.description && (
          <div className="flex items-start gap-1.5">
            <span className="text-xs text-gray-400 w-14 flex-shrink-0 mt-0.5">Notes</span>
            <span className="text-xs text-gray-500 line-clamp-2">{data.description}</span>
          </div>
        )}
      </div>

      {/* Handles */}
      <Handle
        type="target"
        position={Position.Left}
        className="!w-3 !h-3 !rounded-full !border-2"
        style={{
          background: config.color,
          borderColor: "#fff",
          left: -6,
        }}
      />
      <Handle
        type="source"
        position={Position.Right}
        className="!w-3 !h-3 !rounded-full !border-2"
        style={{
          background: config.color,
          borderColor: "#fff",
          right: -6,
        }}
      />
      <Handle
        type="target"
        id="top"
        position={Position.Top}
        className="!w-3 !h-3 !rounded-full !border-2"
        style={{
          background: config.color,
          borderColor: "#fff",
          top: -6,
        }}
      />
      <Handle
        type="source"
        id="bottom"
        position={Position.Bottom}
        className="!w-3 !h-3 !rounded-full !border-2"
        style={{
          background: config.color,
          borderColor: "#fff",
          bottom: -6,
        }}
      />
    </div>
  );
}

export default memo(ServiceNode);
