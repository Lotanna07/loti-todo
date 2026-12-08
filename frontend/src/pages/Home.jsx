import { Link } from "react-router";
import { SiGithub, SiInstagram, SiX } from "@icons-pack/react-simple-icons";

const socials = [
  { label: "GitHub", href: "https://github.com/Lotanna07", icon: SiGithub },
  { label: "Instagram", href: "https://www.instagram.com/amloti.ok/", icon: SiInstagram },
  { label: "X", href:" https://x.com/Loticlips", icon: SiX },
];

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
        <div className="mt-4 max-w-xl space-y-4 text-lg">
          <p>
            Hi, I'm Loti! Welcome to my simple to-do app. I created it to help
            me stay organized in everything I do. With so many things to keep
            track of each day, I wanted one place where I could write down my
            tasks, plan what needs to be done, and see my progress. It keeps me
            in check and reminds me to take responsibility for my actions and
            follow through on the goals I set for myself.
          </p>
          <p>
            This project is also an important part of my journey as a
            programmer. Building it gives me the chance to learn how to code by
            actually creating something I can use. I'm bound to make mistakes
            along the way, but each one is an opportunity to understand things
            better, improve my skills, and grow. Though it's a simple app, it
            represents my commitment to becoming more organized, more
            responsible, and a better programmer, one task at a time.
          </p>
          <p>
            Thank you for taking the time to check it out. If you'd like to get
            in touch with me, share your thoughts, or follow my journey, here
            are my socials:
          </p>
        </div>

        <ul className="mt-4 flex gap-6">
          {socials.map((social) => (
            <li key={social.label}>
              <a
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={social.label}
                className="inline-block transition-opacity hover:opacity-70"
              >
                <social.icon size={28} color="currentColor" />
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
};

export default Home;