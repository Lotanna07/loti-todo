import { useState, useEffect } from "react";

const DEFAULT_MINUTES = 25;

const Pomodoro = () => {
  const [secondsLeft, setSecondsLeft] = useState(DEFAULT_MINUTES * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [focusMinutes, setFocusMinutes] = useState(String(DEFAULT_MINUTES));

  const isActive = isRunning && secondsLeft > 0;

  useEffect(() => {
    if (!isActive) return;

    const id = setInterval(() => {
      setSecondsLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(id);
  }, [isActive]);

  const chosenSeconds =
    Number(focusMinutes) > 0 ? Number(focusMinutes) * 60 : DEFAULT_MINUTES * 60;

  const handleMinutesChange = (e) => {
    const value = e.target.value;
    setFocusMinutes(value);
    if (Number(value) > 0) {
      setSecondsLeft(Number(value) * 60);
    }
  };

  const minutes = Math.floor(secondsLeft / 60);
  const seconds = secondsLeft % 60;

  return (
    <div>
      <h1 className="text-5xl font-bold">Pomodoro</h1>

      <label className="mt-6 block">
        Minutes
        <input
          type="number"
          min="1"
          max="180"
          value={focusMinutes}
          onChange={handleMinutesChange}
          disabled={isActive}
          className="ml-3 w-24 px-3 py-2 rounded-lg bg-bg"
        />
      </label>

      <p className="mt-6 text-7xl font-bold tabular-nums">
        {String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")}
      </p>

      <button
        className="mt-6 px-6 py-3 rounded-lg bg-bg cursor-pointer"
        onClick={() => setIsRunning(!isRunning)}
      >
        {isActive ? "Pause" : "Start"}
      </button>

      <button
        className="mt-6 ml-4 px-6 py-3 rounded-lg bg-bg cursor-pointer"
        onClick={() => {
          setSecondsLeft(chosenSeconds);
          setIsRunning(false);
        }}
      >
        Reset
      </button>
    </div>
  );
};

export default Pomodoro;
