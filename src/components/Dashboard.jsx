import { useState, useEffect } from "react";
import { Moon, Sun, Lightbulb } from "lucide-react";
import { TemperatureCard } from "./TemperatureCard";
import { WeatherCard } from "./WeatherCard";
import { DateTimeCard } from "./DateTimeCard";
import { EnergyCard } from "./EnergyCard";

export function Dashboard({ onNavigateToLights, darkMode, onToggleDarkMode }) {
  const [temperature, setTemperature] = useState(23);
  const [humidity, setHumidity] = useState(65);
  const [batteryPercentage, setBatteryPercentage] = useState(80);
  const [batteryAmperage, setBatteryAmperage] = useState(12.5);
  /*const [solarPower, setSolarPower] = useState(3.2);*/

  useEffect(() => {
    const interval = setInterval(() => {
      setTemperature((v) => v + (Math.random() - 0.5) * 0.5);
      setHumidity((v) => Math.max(40, Math.min(80, v + (Math.random() - 0.5) * 2)));
      setBatteryPercentage((v) => Math.max(20, Math.min(100, v + (Math.random() - 0.5))));
      setBatteryAmperage((v) => Math.max(0, Math.min(20, v + (Math.random() - 0.5))));
      setSolarPower((v) => Math.max(0, Math.min(5, v + (Math.random() - 0.5) * 0.3)));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen p-4 md:p-8">
      <header className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 via-cyan-500 to-pink-500 dark:from-purple-400 dark:via-cyan-400 dark:to-pink-400 bg-clip-text text-transparent">
            Smart Home
          </h1>
          <p className="text-slate-600 dark:text-slate-400 mt-1">
            Central de Controle
          </p>
        </div>

        <button
          onClick={onToggleDarkMode}
          className="p-3 rounded-xl bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm border border-purple-200 dark:border-purple-800 hover:scale-105 transition-transform shadow-lg"
        >
          {darkMode ? (
            <Sun className="w-6 h-6 text-yellow-400" />
          ) : (
            <Moon className="w-6 h-6 text-purple-600" />
          )}
        </button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <TemperatureCard temperature={temperature} humidity={humidity} />
        <WeatherCard />
        <DateTimeCard />
        <EnergyCard
          batteryPercentage={batteryPercentage}
          batteryAmperage={batteryAmperage}
         /* solarPower={solarPower}*/
        />

        <div
          onClick={onNavigateToLights}
          className="cursor-pointer rounded-2xl bg-gradient-to-br from-amber-500 via-orange-500 to-pink-500 p-6 shadow-xl hover:scale-105 transition-all"
        >
          <Lightbulb className="w-10 h-10 text-white mb-4" />
          <h3 className="text-2xl font-bold text-white">Iluminação</h3>
          <p className="text-white/90">Gerenciar lâmpadas</p>
        </div>
      </div>
    </div>
  );
}
