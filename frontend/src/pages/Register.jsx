import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api/axios";
import AuthLayout from "../layouts/MainLayout";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const submit = async () => {
    await api.post("/auth/register", { name, email, password });
    navigate("/");
  };

  return (
    <AuthLayout>
      <h2 className="text-2xl font-semibold text-textDark mb-2">
        Create account
      </h2>
      <p className="text-sm text-textLight mb-6">
        Start managing tickets efficiently
      </p>

      <div className="space-y-4">
        <input
          className="w-full px-4 py-3 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary"
          placeholder="Full name"
          onChange={(e) => setName(e.target.value)}
        />

        <input
          className="w-full px-4 py-3 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary"
          placeholder="Email address"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          className="w-full px-4 py-3 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={submit}
          className="w-full py-3 bg-primary text-white rounded-xl font-medium hover:opacity-90 transition"
        >
          Create account
        </button>
      </div>

      <p className="text-sm text-textLight mt-6">
        Already have an account?{" "}
        <Link className="text-primary font-medium" to="/">
          Sign in
        </Link>
      </p>
    </AuthLayout>
  );
}
