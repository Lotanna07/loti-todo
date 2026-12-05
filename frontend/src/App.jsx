import { useState } from "react";
import Home from "./pages/Home";
import Sidebar from "./components/Sidebar";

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
          <Home />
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
