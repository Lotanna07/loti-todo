import { useState, useEffect } from "react";

const DEFAULTS = { focus: 25, break: 5 };

const toSeconds = (text, fallbackMinutes) =>
  (Number(text) > 0 ? Number(text) : fallbackMinutes) * 60;

const Pomodoro = () => {
  const [mode, setMode] = useState("focus");
  const [secondsLeft, setSecondsLeft] = useState(DEFAULTS.focus * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [focusMinutes, setFocusMinutes] = useState(String(DEFAULTS.focus));
  const [breakMinutes, setBreakMinutes] = useState(String(DEFAULTS.break));

  const isActive = isRunning && secondsLeft > 0;

  const minutesText = mode === "focus" ? focusMinutes : breakMinutes;
  const setMinutesText = mode === "focus" ? setFocusMinutes : setBreakMinutes;
  const chosenSeconds = toSeconds(minutesText, DEFAULTS[mode]);

  useEffect(() => {
    if (!isActive) return;

    const id = setInterval(() => {
      setSecondsLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(id);
  }, [isActive]);

  const handleMinutesChange = (e) => {
    const value = e.target.value;
    setMinutesText(value);
    if (Number(value) > 0) {
      setSecondsLeft(Number(value) * 60);
    }
  };

  const switchMode = (newMode) => {
    const text = newMode === "focus" ? focusMinutes : breakMinutes;
    setMode(newMode);
    setIsRunning(false);
    setSecondsLeft(toSeconds(text, DEFAULTS[newMode]));
  };

  const minutes = Math.floor(secondsLeft / 60);
  const seconds = secondsLeft % 60;

  return (
    <div>
      <h1 className="text-5xl font-bold">Pomodoro</h1>

      <div className="mt-6 flex gap-3">
        {["focus", "break"].map((m) => (
          <button
            key={m}
            onClick={() => switchMode(m)}
            className={`px-4 py-2 rounded-lg cursor-pointer capitalize ${
              mode === m ? "bg-bg font-bold" : ""
            }`}
          >
            {m}
          </button>
        ))}
      </div>

      <label className="mt-6 block">
        {mode === "focus" ? "Focus" : "Break"} minutes
        <input
          type="number"
          min="1"
          max="180"
          value={minutesText}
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
