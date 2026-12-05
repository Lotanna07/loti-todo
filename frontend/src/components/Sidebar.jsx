const Sidebar = ({ isOpen, onToggle }) => {
  return (
    <aside className={`${isOpen ? "w-64" : "w-16"} bg-card p-6`}>
      <button onClick={onToggle} className="cursor-pointer">
        {isOpen ? "Close" : "Open"}
      </button>

      {isOpen && (
        <>
          <h2 className="text-2xl font-bold">Loti's Todo</h2>
          <nav className="mt-8">
            <ul>
              <li>Home</li>
              <li>Todo</li>
              <li>Games</li>
              <li>Pomodoro timer</li>
            </ul>
          </nav>
        </>
      )}
    </aside>
  );
};

export default Sidebar;
