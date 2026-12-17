import { useState, useEffect } from "react";

const toMs = (minutes) => minutes * 60 * 1000;

export const useSession = () => {
  const [schedule, setSchedule] = useState(null);
  const [index, setIndex] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [isDone, setIsDone] = useState(false);
  const [endTime, setEndTime] = useState(null);
  const [remainingMs, setRemainingMs] = useState(0);
  const [now, setNow] = useState(0);

  const msLeft = isRunning ? Math.max(endTime - now, 0) : remainingMs;
  const current = schedule ? schedule[index] : null;

  const begin = (newSchedule) => {
    setSchedule(newSchedule);
    setIndex(0);
    setIsRunning(false);
    setIsDone(false);
    setRemainingMs(toMs(newSchedule[0].minutes));
  };

  const end = () => {
    setSchedule(null);
    setIsRunning(false);
    setIsDone(false);
  };

  const start = () => {
    setEndTime(Date.now() + toMs(schedule[index].minutes));
    setNow(Date.now());
    setIsRunning(true);
  };

  const pause = () => {
    setRemainingMs(Math.max(endTime - Date.now(), 0));
    setIsRunning(false);
  };

  const restart = () => begin(schedule);

  useEffect(() => {
    if (!isRunning || !schedule) return;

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

  return {
    schedule,
    current,
    index,
    isRunning,
    isDone,
    msLeft,
    begin,
    end,
    start,
    pause,
    restart,
  };
};
