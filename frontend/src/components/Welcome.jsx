import { Link } from "react-router";

const Welcome = () => {
  return (
    <div className="welcome-shift p-8 rounded-xl">
      <h1 className="text-5xl font-bold">Welcome to Loti's Todo</h1>
      <p className="mt-4 text-lg">Get started by creating your first todo!</p>
      <Link
        to="/todo"
        className="mt-6 inline-block px-6 py-3 rounded-lg bg-blue-500 text-white hover:bg-blue-600"
      >
        View Todos
      </Link>
    </div>
  );
};

export default Welcome;
