import { useNavigate } from "react-router-dom";
import useAuth from "../../hooks/useAuth";

export default function Topbar() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const signOut = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="h-16 bg-white border-b border-border flex justify-between items-center px-6">
      <div>
        <h2 className="font-semibold text-textDark">Dashboard</h2>
        <p className="text-xs text-textLight">Ticket overview</p>
      </div>

      <div className="flex items-center gap-4">
        <span className="text-sm">{user?.email}</span>
        <button
          onClick={signOut}
          className="border px-4 py-2 rounded-xl hover:bg-secondary"
        >
          Logout
        </button>
      </div>
    </header>
  );
}
