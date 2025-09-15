import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { initializeCapacitor } from "./capacitor-plugins";

// Initialize Capacitor plugins
initializeCapacitor();

createRoot(document.getElementById("root")!).render(<App />);
