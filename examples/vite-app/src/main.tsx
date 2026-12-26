import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "relevo-ui/styles.css";
import { RelevoProvider } from "relevo-ui";
import App from "./App";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RelevoProvider theme="nevoa">
      <App />
    </RelevoProvider>
  </StrictMode>,
);
