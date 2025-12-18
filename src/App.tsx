import React from "react";
import "./App.css";
import { AnimatePresence } from "framer-motion";
import DashboardPage from "./pages/DashboardPage";

function App() {
  return (
    <AnimatePresence mode="wait">
      <DashboardPage />
    </AnimatePresence>
  );
}

export default App;
