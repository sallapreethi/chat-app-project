import React, { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import ChatWindow from "./components/ChatWindow";
import ThemeToggle from "./components/ThemeToggle";

function App() {
  const [theme, setTheme] = useState(
    localStorage.getItem("theme") || "light"
  );

  // Apply theme to <html> tag
  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <BrowserRouter>
      <div className="bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100 min-h-screen flex">

        {/* LEFT SIDEBAR */}
        <Sidebar />

        {/* RIGHT AREA */}
        <div className="flex-1 flex flex-col">

          {/* HEADER */}
          <header className="p-4 flex justify-end border-b dark:border-gray-700">
            <ThemeToggle theme={theme} setTheme={setTheme} />
          </header>

          {/* MAIN ROUTES */}
          <main className="p-4 flex-1 overflow-auto">
            <Routes>
              <Route path="/" element={<div>Start a new chat from the sidebar.</div>} />
              <Route path="/chat/:sessionId" element={<ChatWindow />} />
            </Routes>
          </main>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;