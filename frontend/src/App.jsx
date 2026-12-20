import { useState } from "react";
import { Moon, Sun } from "lucide-react";
import { Routes, Route } from "react-router";
import Home from "./pages/Home";
import Todo from "./pages/Todo";
import Games from "./pages/Games";
import Pomodoro from "./pages/Pomodoro";
import Sidebar from "./components/Sidebar";
import { useSession } from "./hooks/useSession";

const App = () => {
  const [isDark, setIsDark] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const session = useSession();
  return (
    <div
      className={`flex min-h-screen bg-bg text-text transition-colors duration-500 ${isDark ? "dark" : ""}`}
    >
      <Sidebar isOpen={isOpen} onToggle={() => setIsOpen(!isOpen)} />
      <main className="flex-1 p-8">
        <div className="mb-4 flex justify-end">
          <button
            className="p-2 rounded-lg bg-card cursor-pointer transition-colors duration-500"
            onClick={() => setIsDark(!isDark)}
          >
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>

        <div className="bg-card p-8 rounded-xl transition-colors duration-500">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/todo" element={<Todo />} />
            <Route path="/games" element={<Games />} />
            <Route path="/pomodoro" element={<Pomodoro session={session} />} />
          </Routes>
        </div>
      </main>
    </div>
  );
};

export default App;
