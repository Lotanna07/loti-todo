import { PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { NavLink } from "react-router";
const Sidebar = ({ isOpen, onToggle }) => {
  if (!isOpen) {
    return (
      <button onClick={onToggle} className="fixed top-4 left-4 cursor-pointer">
        <PanelLeftOpen />
      </button>
    );
  }

  return (
    <aside className="w-64 bg-card p-4">
      <button onClick={onToggle} className="cursor-pointer">
        <PanelLeftClose />
      </button>

      <h2 className="text-2xl font-bold">Loti's Todo</h2>
      <nav className="mt-8">
        <ul>
          <li>
            <NavLink to="/">Home</NavLink>
          </li>
          <li>
            <NavLink to="/todo">Todo</NavLink>
          </li>
          <li>
            <NavLink to="/games">Games</NavLink>
          </li>
          <li>
            <NavLink to="/pomodoro">Pomodoro timer</NavLink>
          </li>
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;
