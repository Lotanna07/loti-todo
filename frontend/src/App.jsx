import { useState } from "react";

const App = () => {
  const [isDark, setIsDark] = useState(false);
  return (
    <div className={`min-h-screen bg-bg text-text ${isDark ? "dark" : ""}`}>
      <div className="bg-card p-8 rounded-xl">
        <h1 className="text-5xl font-bold">Welcome to Loti's Todo</h1>
        <button
          className="mt-6 px-4 py-2 rounded-lg bg-bg cursor-pointer"
          onClick={() => setIsDark(!isDark)}
        >
          {isDark ? "Light mode" : "Dark mode"}
        </button>
      </div>
    </div>
  );
};

export default App;
