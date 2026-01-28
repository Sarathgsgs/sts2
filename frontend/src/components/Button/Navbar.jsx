import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <nav style={{ padding: 10, borderBottom: "1px solid #ccc" }}>
      <Link to="/create">Create</Link> |{" "}
      <Link to="/my-tickets">My Tickets</Link> |{" "}
      {user?.role === "admin" && <Link to="/admin">Admin</Link>} |{" "}
      <button onClick={logout}>Logout</button>
    </nav>
  );
}
