import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
// Bootstrap CSS & JS
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "bootstrap-icons/font/bootstrap-icons.css"; // Bootstrap Icons
import { TodoProvider } from "./context/TodoContext";
import { ConfirmProvider } from "./context/ConfirmContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <TodoProvider>
      <ConfirmProvider>
        <App />
      </ConfirmProvider>
    </TodoProvider>
  </React.StrictMode>
);
