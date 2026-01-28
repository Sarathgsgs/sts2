import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { loginUser } from "../services/auth.service";
import AuthLayout from "../layouts/AuthLayout";
import useAuth from "../hooks/useAuth";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const submit = async () => {
    const res = await loginUser({ email, password });
    localStorage.setItem("token", res.data.token);
    login(res.data.user);
    navigate("/dashboard");
  };

  return (
    <AuthLayout>
      <h2 className="text-2xl font-semibold mb-6">Login</h2>
      <input className="input" placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
      <input className="input mt-4" type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} />
      <button className="btn-primary mt-6" onClick={submit}>Sign in</button>
      <p className="text-sm mt-4">
        No account? <Link to="/register" className="text-primary">Register</Link>
      </p>
    </AuthLayout>
  );
}
