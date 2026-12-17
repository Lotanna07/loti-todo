import { useState, useEffect } from "react";

const toMs = (minutes) => minutes * 60 * 1000;

const SessionTimer = ({ schedule }) => {
  const [index, setIndex] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [isDone, setIsDone] = useState(false);
  const [endTime, setEndTime] = useState(null);
  const [remainingMs, setRemainingMs] = useState(toMs(schedule[0].minutes));
  const [now, setNow] = useState(0);

  const current = schedule[index];
  const msLeft = isRunning ? Math.max(endTime - now, 0) : remainingMs;
  const totalSeconds = Math.ceil(msLeft / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;

  const start = () => {
    setEndTime(Date.now() + msLeft);
    setNow(Date.now());
    setIsRunning(true);
  };

  const pause = () => {
    setRemainingMs(Math.max(endTime - Date.now(), 0));
    setIsRunning(false);
  };

  const restart = () => {
    setIndex(0);
    setIsDone(false);
    setRemainingMs(toMs(schedule[0].minutes));
  };

  useEffect(() => {
    if (!isRunning) return;

    const id = setInterval(() => {
      const t = Date.now();
      setNow(t);
      if (t < endTime) return;

      const next = index + 1;
      if (next < schedule.length) {
        setIndex(next);
        setEndTime(t + toMs(schedule[next].minutes));
      } else {
        setIsRunning(false);
        setRemainingMs(0);
        setIsDone(true);
      }
    }, 250);

    return () => clearInterval(id);
  }, [isRunning, endTime, index, schedule]);

  if (isDone) {
    return (
      <div className="mt-6">
        <p className="text-2xl font-bold">Session complete 🎉</p>
        <button
          className="mt-4 px-6 py-3 rounded-lg bg-bg cursor-pointer"
          onClick={restart}
        >
          Start again
        </button>
      </div>
    );
  }

  return (
    <div className="mt-6">
      <p className="text-xl capitalize">
        {current.type} · block {index + 1} of {schedule.length}
      </p>
      <p className="text-7xl font-bold tabular-nums">
        {String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")}
      </p>
      <button
        className="mt-4 px-6 py-3 rounded-lg bg-bg cursor-pointer"
        onClick={isRunning ? pause : start}
      >
        {isRunning ? "Pause" : "Start"}
      </button>
    </div>
  );
};

export default SessionTimer;
