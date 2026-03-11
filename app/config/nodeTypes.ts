import { ServiceType } from "../store/diagram";

export interface NodeTypeConfig {
  type: ServiceType;
  label: string;
  icon: string;
  color: string;
  bgColor: string;
  borderColor: string;
  description: string;
}

export const NODE_TYPE_CONFIGS: Record<ServiceType, NodeTypeConfig> = {
  frontend: {
    type: "frontend",
    label: "Frontend",
    icon: "Monitor",
    color: "#7c3aed",
    bgColor: "#f5f3ff",
    borderColor: "#7c3aed",
    description: "Web or mobile client application",
  },
  backend: {
    type: "backend",
    label: "Backend Service",
    icon: "Server",
    color: "#0284c7",
    bgColor: "#f0f9ff",
    borderColor: "#0284c7",
    description: "Business logic microservice",
  },
  "api-gateway": {
    type: "api-gateway",
    label: "API Gateway",
    icon: "GitBranch",
    color: "#0369a1",
    bgColor: "#e0f2fe",
    borderColor: "#0369a1",
    description: "Routes and manages API traffic",
  },
  database: {
    type: "database",
    label: "Database",
    icon: "Database",
    color: "#065f46",
    bgColor: "#ecfdf5",
    borderColor: "#065f46",
    description: "Persistent data store",
  },
  cache: {
    type: "cache",
    label: "Cache",
    icon: "Zap",
    color: "#b45309",
    bgColor: "#fffbeb",
    borderColor: "#b45309",
    description: "In-memory caching layer",
  },
  queue: {
    type: "queue",
    label: "Message Queue",
    icon: "Layers",
    color: "#b91c1c",
    bgColor: "#fef2f2",
    borderColor: "#b91c1c",
    description: "Async message broker",
  },
  "external-api": {
    type: "external-api",
    label: "External API",
    icon: "Globe",
    color: "#6b7280",
    bgColor: "#f9fafb",
    borderColor: "#6b7280",
    description: "Third-party API integration",
  },
  worker: {
    type: "worker",
    label: "Worker",
    icon: "Cpu",
    color: "#4f46e5",
    bgColor: "#eef2ff",
    borderColor: "#4f46e5",
    description: "Background job processor",
  },
  auth: {
    type: "auth",
    label: "Auth Service",
    icon: "Shield",
    color: "#9d174d",
    bgColor: "#fdf2f8",
    borderColor: "#9d174d",
    description: "Authentication & authorization",
  },
  storage: {
    type: "storage",
    label: "Storage",
    icon: "HardDrive",
    color: "#92400e",
    bgColor: "#fef3c7",
    borderColor: "#92400e",
    description: "Object or file storage",
  },
};

export const SIDEBAR_NODE_TYPES: ServiceType[] = [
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
