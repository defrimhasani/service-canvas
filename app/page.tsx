import DiagramCanvas from "./components/DiagramCanvas";
import Sidebar from "./components/Sidebar";
import InspectorPanel from "./components/InspectorPanel";

export default function Home() {
  return (
    <div
      style={{
        display: "flex",
        height: "100vh",
        width: "100vw",
        overflow: "hidden",
        fontFamily:
          "var(--font-geist-sans, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif)",
      }}
    >
      <Sidebar />
      <DiagramCanvas />
      <InspectorPanel />
    </div>
  );
}
