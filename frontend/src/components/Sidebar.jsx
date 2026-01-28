import { NavLink } from "react-router-dom";

const base =
  "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all";

export default function Sidebar() {
  return (
    <aside className="w-64 bg-white border-r border-border p-4">
      <div className="mb-10 px-2">
        <h1 className="text-xl font-bold text-primary">
          Smart<span className="text-textDark">Desk</span>
        </h1>
        <p className="text-xs text-textLight">
          Unified IT Ticketing
        </p>
      </div>

      <nav className="space-y-1">
        <NavLink
          to="/dashboard"
          className={({ isActive }) =>
            `${base} ${
              isActive
                ? "bg-primary text-white shadow-sm"
                : "text-textDark hover:bg-secondary"
            }`
          }
        >
          📊 Dashboard
        </NavLink>

        <NavLink
          to="/create"
          className={({ isActive }) =>
            `${base} ${
              isActive
                ? "bg-primary text-white shadow-sm"
                : "text-textDark hover:bg-secondary"
            }`
          }
        >
          ➕ Create Ticket
        </NavLink>

        <NavLink
          to="/my-tickets"
          className={({ isActive }) =>
            `${base} ${
              isActive
                ? "bg-primary text-white shadow-sm"
                : "text-textDark hover:bg-secondary"
            }`
          }
        >
          🎫 My Tickets
        </NavLink>

        <NavLink
          to="/admin"
          className={({ isActive }) =>
            `${base} ${
              isActive
                ? "bg-primary text-white shadow-sm"
                : "text-textDark hover:bg-secondary"
            }`
          }
        >
          🛠 Admin Panel
        </NavLink>
      </nav>
    </aside>
  );
}
