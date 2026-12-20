const SessionTimer = ({ session }) => {
  const { current, index, schedule, isRunning, isDone, msLeft } = session;

  const totalSeconds = Math.ceil(msLeft / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;

  if (isDone) {
    return (
      <div className="mt-6">
        <p className="text-2xl font-bold">Session complete 🎉</p>
        <button
          className="mt-4 px-6 py-3 rounded-lg bg-bg cursor-pointer"
          onClick={session.restart}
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
        onClick={isRunning ? ___ : session.start}
      >
        {isRunning ? "Pause" : "Start"}
      </button>
    </div>
  );
};

export default SessionTimer;
