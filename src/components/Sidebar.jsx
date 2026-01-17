import React, { useContext, useState } from "react";
import { ThemeContext } from "../context/themeContext";

const Sidebar = ({ setPage }) => {
  const { toggleDarkMode, darkMode } = useContext(ThemeContext);
  const [active, setActive] = useState("dashboard");

  const navBtn = (page) => `
    w-full text-left px-4 py-2 rounded-xl text-sm font-medium
    transition-all duration-200 ease-in-out
    ${
      active === page
        ? "bg-blue-500 text-white shadow"
        : `
          text-gray-700
          hover:bg-blue-50 hover:text-blue-600
          dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-blue-400
        `
    }
  `;

  return (
    <aside
      className="
        w-72 min-h-screen p-6 flex flex-col
        bg-gray-50 dark:bg-gray-900
        border-r border-gray-200 dark:border-gray-800
        transition-colors duration-300
      "
    >
      {/* TITLE */}
      <h1 className="text-2xl font-bold mb-10 text-gray-900 dark:text-white">
        Finance Dashboard
      </h1>

      {/* NAV */}
      <nav className="flex flex-col gap-2">
        <button
          onClick={() => {
            setPage("dashboard");
            setActive("dashboard");
          }}
          className={navBtn("dashboard")}
        >
          Dashboard
        </button>

        <button
          onClick={() => {
            setPage("add");
            setActive("add");
          }}
          className={navBtn("add")}
        >
          Add Transaction
        </button>

        <button
          onClick={() => {
            setPage("reports");
            setActive("reports");
          }}
          className={navBtn("reports")}
        >
          Reports
        </button>
      </nav>

      {/* DARK / LIGHT TOGGLE */}
      <button
        onClick={toggleDarkMode}
        className="
          mt-auto
          flex items-center justify-center gap-2
          px-4 py-2 rounded-xl text-sm font-semibold
          bg-white text-gray-700
          border border-gray-300
          hover:border-blue-400 hover:text-blue-600 hover:scale-[1.02]
          dark:bg-gray-800 dark:text-gray-200 dark:border-gray-700
          dark:hover:border-blue-500 dark:hover:text-blue-400
          transition-all duration-200 ease-in-out
        "
      >
        {darkMode ? "🌙 Dark mode" : "☀️ Light mode"}
      </button>
    </aside>
  );
};

export default Sidebar;
