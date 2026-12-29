import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { LockKeyhole, ArrowRight } from "lucide-react";
import toast from "react-hot-toast";
import { useAdminAuth } from "../../context/AdminAuthContext";

export default function AdminLogin() {
  const { admin, login } = useAdminAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (admin) {
    return <Navigate to="/admin" replace />;
  }

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);

    try {
      await login(email.trim(), password);
      toast.success("Welcome to THREADORA Admin.");
      navigate("/admin", { replace: true });
    } catch (error) {
      console.error("Admin login error:", error);
      toast.error(
        error.response?.data?.message || error.message || "Unable to log in.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-threadora-light flex items-center justify-center px-5 py-12">
      <div className="w-full max-w-md">
        <Link
          to="/"
          className="block text-center font-display text-3xl tracking-[0.2em] mb-3"
        >
          THREADORA
        </Link>

        <p className="text-center text-xs tracking-[0.25em] text-threadora-stone uppercase mb-10">
          Administration Portal
        </p>

        <div className="bg-white border border-threadora-sand/60 p-7 sm:p-10">
          <div className="flex items-center gap-3 mb-7">
            <div className="bg-threadora-dark text-white p-3">
              <LockKeyhole size={20} />
            </div>
            <div>
              <h1 className="font-display text-2xl">Admin Sign In</h1>
              <p className="text-sm text-threadora-stone mt-1">
                Sign in to manage your store.
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm mb-2" htmlFor="admin-email">
                Email address
              </label>
              <input
                id="admin-email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="admin@example.com"
                autoComplete="username"
                required
                className="w-full border border-threadora-sand bg-transparent px-4 py-3 outline-none focus:border-threadora-dark"
              />
            </div>

            <div>
              <label className="block text-sm mb-2" htmlFor="admin-password">
                Password
              </label>
              <input
                id="admin-password"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Enter your password"
                autoComplete="current-password"
                required
                className="w-full border border-threadora-sand bg-transparent px-4 py-3 outline-none focus:border-threadora-dark"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-threadora-dark text-white py-3 flex items-center justify-center gap-3 text-sm tracking-widest uppercase hover:bg-threadora-stone disabled:opacity-60"
            >
              {submitting ? "Signing in..." : "Sign In"}
              {!submitting && <ArrowRight size={17} />}
            </button>
          </form>

          <p className="text-center text-xs text-threadora-stone mt-7">
            Authorized administrators only.
          </p>
        </div>

        <Link
          to="/"
          className="block text-center text-sm text-threadora-stone mt-6 hover:text-threadora-dark"
        >
          Return to Store
        </Link>
      </div>
    </main>
  );
}
