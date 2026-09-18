import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabaseClient";

const C = {
  teal: "#0D8182",
  tealDark: "#03383d",
  tealSoft: "#e8f5f3",
  text: "#1a1a1a",
  muted: "#4a6b67",
  border: "rgba(6,96,104,0.16)",
  red: "#e05252",
};

export default function AdminLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setError(error.message || "Login failed");
      setLoading(false);
      return;
    }

    navigate("/admin/leads", { replace: true });
  };

  return (
    <main className="admin-login-page">
      <div className="admin-login-card">
        <div className="admin-login-head">
          <span>Excelcare Admin</span>
          <h1>Secure Login</h1>
          <p>Sign in to access the appointment leads dashboard.</p>
        </div>

        <form onSubmit={handleLogin} className="admin-login-form">
          <label>
            <span>Email</span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@excelcare.com"
              required
            />
          </label>

          <label>
            <span>Password</span>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
            />
          </label>

          {error && <div className="admin-login-error">{error}</div>}

          <button type="submit" disabled={loading}>
            {loading ? "Signing in..." : "Login"}
          </button>
        </form>
      </div>

      <style>{`
        .admin-login-page {
          min-height: 100vh;
          display: grid;
          place-items: center;
          padding: 24px;
          background: linear-gradient(135deg, #f7fbfb, #e8f5f3);
          font-family: "DM Sans", system-ui, sans-serif;
        }

        .admin-login-card {
          width: min(100%, 440px);
          background: #fff;
          border: 1px solid ${C.border};
          border-radius: 24px;
          box-shadow: 0 24px 60px rgba(1, 50, 56, 0.10);
          padding: 32px;
        }

        .admin-login-head span {
          font-size: 11px;
          font-weight: 900;
          letter-spacing: .14em;
          text-transform: uppercase;
          color: ${C.teal};
        }

        .admin-login-head h1 {
          margin: 10px 0 8px;
          color: ${C.tealDark};
          font-family: "DM Serif Display", Georgia, serif;
          font-size: 40px;
          font-weight: 400;
          line-height: 1.05;
        }

        .admin-login-head p {
          margin: 0 0 24px;
          color: ${C.muted};
          line-height: 1.6;
        }

        .admin-login-form {
          display: grid;
          gap: 16px;
        }

        .admin-login-form label {
          display: grid;
          gap: 8px;
        }

        .admin-login-form label span {
          font-size: 13px;
          font-weight: 800;
          color: ${C.tealDark};
        }

        .admin-login-form input {
          min-height: 48px;
          border: 1px solid ${C.border};
          border-radius: 14px;
          padding: 0 14px;
          font: inherit;
          font-size: 14px;
          color: ${C.text};
          outline: none;
        }

        .admin-login-form input:focus {
          border-color: ${C.teal};
          box-shadow: 0 0 0 3px rgba(13, 129, 130, 0.12);
        }

        .admin-login-error {
          padding: 12px 14px;
          border-radius: 14px;
          background: #fff5f5;
          border: 1px solid rgba(224, 82, 82, 0.2);
          color: ${C.red};
          font-size: 13px;
          font-weight: 700;
        }

        .admin-login-form button {
          min-height: 50px;
          border: 0;
          border-radius: 14px;
          background: ${C.teal};
          color: #fff;
          font: inherit;
          font-size: 14px;
          font-weight: 900;
          cursor: pointer;
        }

        .admin-login-form button:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }
      `}</style>
    </main>
  );
}