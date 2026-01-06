import { useState } from "react";
import { Dashboard } from "./components/Dashboard";
import { LightsControl } from "./components/LightsControl";
import  Arduino from "./components/Arduino";

export default function App() {
  const [currentPage, setCurrentPage] = useState("dashboard");
  const [darkMode, setDarkMode] = useState(true);

  return (
    <div className={darkMode ? "dark" : ""}>
      <Arduino>
        
        </Arduino>
      
      <div className="min-h-screen bg-gradient-to-br from-pink-100 via-rose-200 to-purple-200 dark:from-pink-950 dark:via-rose-950 dark:to-purple-950 transition-colors duration-500">
        {currentPage === "dashboard" ? (
          <Dashboard
            onNavigateToLights={() => setCurrentPage("lights")}
            darkMode={darkMode}
            onToggleDarkMode={() => setDarkMode(!darkMode)}
          />
          
        ) : (
          <LightsControl
            onBack={() => setCurrentPage("dashboard")}
            darkMode={darkMode}
          />
        )}
      </div>
    </div>
  );
}
