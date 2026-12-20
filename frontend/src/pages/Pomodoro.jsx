import SessionSetup from "../components/SessionSetup";

const Pomodoro = ({ session }) => {
  return (
    <div>
      <h1 className="text-5xl font-bold">Pomodoro</h1>
      <SessionSetup session={session} />
    </div>
  );
};

export default Pomodoro;
