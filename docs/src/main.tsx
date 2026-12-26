import { createRoot } from "react-dom/client";
import "virtual:relevo.css";
import "./docs.css";
import { App } from "./App";

createRoot(document.getElementById("root")!).render(<App />);
