import { useState } from "react";
import Home from "./pages/Home";
import Sidebar from "./components/Sidebar";
import { Routes, Route } from "react-router";
import Todo from "./pages/Todo";
import Games from "./pages/Games";
import Pomodoro from "./pages/Pomodoro";

const App = () => {
  const [isDark, setIsDark] = useState(false);
  const [isOpen, setIsOpen] = useState(true);
  return (
    <div
      className={`flex min-h-screen bg-bg text-text ${isDark ? "dark" : ""}`}
    >
      <Sidebar isOpen={isOpen} onToggle={() => setIsOpen(!isOpen)} />
      <main className="flex-1 p-8">
        <div className="bg-card p-8 rounded-xl">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/todo" element={<Todo />} />
            <Route path="/games" element={<Games />} />
            <Route path="/pomodoro" element={<Pomodoro />} />
          </Routes>
          <button
            className="mt-6 px-4 py-2 rounded-lg bg-bg cursor-pointer"
            onClick={() => setIsDark(!isDark)}
          >
            {isDark ? "Light mode" : "Dark mode"}
          </button>
        </div>
      </main>
    </div>
  );
};

export default App;
