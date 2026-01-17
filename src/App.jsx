import React, { useContext, useState } from "react";
import { FinanceProvider } from "./context/FinanceContext";
import { ThemeProvider, ThemeContext } from "./context/themeContext";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import AddTransaction from "./pages/AddTransaction";
import Reports from "./pages/Reports";
import { ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';

export const lightBackground = "#FDF6F0"; // mlečno-bela pozadina

function AppContent() {
  const { darkMode } = useContext(ThemeContext);
  const [page, setPage] = useState("dashboard");

  return (
    <div
      className={`flex min-h-screen ${darkMode ? "bg-gray-900 text-white" : "text-black"}`}
      style={{ backgroundColor: darkMode ? undefined : lightBackground }}
    >
      <Sidebar setPage={setPage} />
      <div className="flex-1 p-4 md:p-6">
        {page === "dashboard" && <Dashboard />}
        {page === "add" && <AddTransaction />}
        {page === "reports" && <Reports />}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <FinanceProvider>
        <AppContent />
        <ToastContainer position="top-right" autoClose={3000} />
      </FinanceProvider>
    </ThemeProvider>
  );
}
