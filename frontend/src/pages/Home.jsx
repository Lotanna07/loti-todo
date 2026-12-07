import { Link } from "react-router";

const Home = () => {
  return (
    <div>
      <h1 className="text-5xl font-bold">Welcome to Loti's Todo</h1>
      <p className="mt-4 text-lg">Get started by creating your first todo!</p>
      <Link
        to="/todo"
        className="mt-6 inline-block px-6 py-3 rounded-lg bg-blue-500 text-white hover:bg-blue-600"
      >
        View Todos
      </Link>
      <section className="mt-16">
        <h2 className="text-3xl font-bold">About the creator</h2>
        <p className="mt-4 text-lg max-w-xl">
          Hi, I'm Loti! I created this simple todo app to help me stay
          organized.
        </p>
      </section>
    </div>
  );
};

export default Home;
