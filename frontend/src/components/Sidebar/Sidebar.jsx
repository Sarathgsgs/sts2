import { NavLink } from "react-router-dom";

export default function Sidebar() {
  const base =
    "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition";

  return (
    <aside className="w-64 bg-white border-r border-border p-4">
      <h1 className="text-xl font-bold text-primary mb-8">
        Smart<span className="text-textDark">Desk</span>
      </h1>

      <nav className="space-y-1">
        {[
          { to: "/dashboard", label: "📊 Dashboard" },
          { to: "/create", label: "➕ Create Ticket" },
          { to: "/my-tickets", label: "🎫 My Tickets" },
          { to: "/admin", label: "🛠 Admin" }
        ].map((l) => (
          <NavLink
            key={l.to}
            to={l.to}
            className={({ isActive }) =>
              `${base} ${
                isActive
                  ? "bg-primary text-white"
                  : "hover:bg-secondary text-textDark"
              }`
            }
          >
            {l.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
