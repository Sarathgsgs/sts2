import { useNavigate } from "react-router-dom";

export default function Topbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <header className="h-16 bg-white border-b border-border flex items-center justify-between px-6">
      <div>
        <h2 className="text-lg font-semibold text-textDark">
          {user?.role === "admin" ? "Admin Dashboard" : "Dashboard"}
        </h2>
        <p className="text-xs text-textLight">
          Manage tickets and track progress
        </p>
      </div>

      <div className="flex items-center gap-4">
        <div className="text-right">
          <p className="text-sm font-medium text-textDark">
            {user?.name}
          </p>
          <p className="text-xs text-textLight">
            {user?.email}
          </p>
        </div>

        <button
          onClick={logout}
          className="px-4 py-2 text-sm rounded-xl border border-border hover:bg-secondary transition"
        >
          Logout
        </button>
      </div>
    </header>
  );
}
