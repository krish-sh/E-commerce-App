import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { AuthProvider } from "./Context/AuthContext.jsx";
import { BrowserRouter } from "react-router-dom";
import { PageLoadingProvider } from "./Context/PageLoadingContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <BrowserRouter>
        <PageLoadingProvider>
          <App />
        </PageLoadingProvider>
      </BrowserRouter>
    </AuthProvider>
  </StrictMode>,
);
