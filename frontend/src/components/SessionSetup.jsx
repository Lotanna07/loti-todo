import { useState } from "react";
import { buildSchedule } from "../utils/schedule";
import SessionTimer from "./SessionTimer";

const SessionSetup = () => {
  const [hours, setHours] = useState("2");
  const [extraMinutes, setExtraMinutes] = useState("0");
  const [useBreaks, setUseBreaks] = useState(true);
  const [focusMinutes, setFocusMinutes] = useState("25");
  const [breakMinutes, setBreakMinutes] = useState("5");
  const [activeSchedule, setActiveSchedule] = useState(null);

  const totalMinutes = Number(hours) * 60 + Number(extraMinutes);
  const breakLength = useBreaks ? Number(breakMinutes) : 0;
  const schedule = buildSchedule(
    totalMinutes,
    Number(focusMinutes),
    breakLength,
  );

  if (activeSchedule) {
    return (
      <section className="mt-10">
        <SessionTimer schedule={activeSchedule} />
        <button
          className="mt-6 px-6 py-3 rounded-lg bg-bg cursor-pointer"
          onClick={() => setActiveSchedule(null)}
        >
          End session
        </button>
      </section>
    );
  }

  return (
    <section className="mt-10">
      <h2 className="text-2xl font-bold">Plan a session</h2>

      <div className="mt-4 flex flex-wrap items-center gap-4">
        <label>
          Hours
          <input
            type="number"
            min="0"
            max="12"
            value={hours}
            onChange={(e) => setHours(e.target.value)}
            className="ml-2 w-20 px-3 py-2 rounded-lg bg-bg"
          />
        </label>

        <label>
          Minutes
          <input
            type="number"
            min="0"
            max="59"
            value={extraMinutes}
            onChange={(e) => setExtraMinutes(e.target.value)}
            className="ml-2 w-20 px-3 py-2 rounded-lg bg-bg"
          />
        </label>

        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={useBreaks}
            onChange={(e) => setUseBreaks(e.target.checked)}
          />
          Include breaks
        </label>

        {useBreaks && (
          <>
            <label>
              Focus block (min)
              <input
                type="number"
                min="1"
                value={focusMinutes}
                onChange={(e) => setFocusMinutes(e.target.value)}
                className="ml-2 w-20 px-3 py-2 rounded-lg bg-bg"
              />
            </label>

            <label>
              Break
              <select
                value={breakMinutes}
                onChange={(e) => setBreakMinutes(e.target.value)}
                className="ml-2 px-3 py-2 rounded-lg bg-bg"
              >
                <option value="5">5 minutes</option>
                <option value="10">10 minutes</option>
                <option value="15">15 minutes</option>
              </select>
            </label>
          </>
        )}
      </div>

      <ol className="mt-6 space-y-1">
        {schedule.map((segment, index) => (
          <li key={index}>
            {segment.type === "focus" ? "Focus" : "Break"}: {segment.minutes}{" "}
            min
          </li>
        ))}
      </ol>

      <button
        className="mt-6 px-6 py-3 rounded-lg bg-bg cursor-pointer"
        onClick={() => setActiveSchedule(schedule)}
        disabled={schedule.length === 0}
      >
        Begin session
      </button>
    </section>
  );
};

export default SessionSetup;
