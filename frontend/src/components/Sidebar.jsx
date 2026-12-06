import {
  PanelLeftClose,
  PanelLeftOpen,
  House,
  ListTodo,
  Gamepad2,
  Timer,
} from "lucide-react";
import { NavLink } from "react-router";

const links = [
  { to: "/", label: "Home", icon: House },
  { to: "/todo", label: "Todo", icon: ListTodo },
  { to: "/games", label: "Games", icon: Gamepad2 },
  { to: "/pomodoro", label: "Pomodoro timer", icon: Timer },
];

const Sidebar = ({ isOpen, onToggle }) => {
  return (
    <>
      {!isOpen && (
        <button
          onClick={onToggle}
          className="fixed top-4 left-4 cursor-pointer"
        >
          <PanelLeftOpen />
        </button>
      )}

      <aside
        className={`overflow-hidden bg-card transition-all duration-500 ${
          isOpen ? "w-64" : "w-0"
        }`}
      >
        <div className="w-64 p-4">
          <button onClick={onToggle} className="cursor-pointer">
            <PanelLeftClose />
          </button>

          <h2 className="text-2xl font-bold">Loti's Todo</h2>
          <nav className="mt-8">
            <ul>
              {links.map((link) => (
                <li key={link.to}>
                  <NavLink
                    to={link.to}
                    className={({ isActive }) =>
                      `flex items-center gap-3 px-4 py-2 rounded-lg ${isActive ? "bg-bg font-bold" : ""}`
                    }
                  >
                    <link.icon size={20} />
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
