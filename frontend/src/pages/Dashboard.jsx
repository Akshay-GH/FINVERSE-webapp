import { useEffect, useState, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import { LogOut } from "lucide-react";
import { UserComponent } from "../Components/UserComponent";
import { Lodder } from "../Components/Lodder";
import { BackgroundGradient } from "../Components/ui/background-gradient";
import { motion } from "framer-motion";

export function Dashboard() {
  const API_BASE = "https://finverse-webapp.onrender.com/api/v1";
  const [balance, setBalance] = useState(0);
  const [filter, setFilter] = useState("");
  const [users, setUsers] = useState([]);
  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [total, setTotal] = useState(0);
  const [open, setOpen] = useState(false);
  const [balanceLoading, setBalanceLoading] = useState(true);
  const [usersLoading, setUsersLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const token = localStorage.getItem("token")?.split(" ")[1];

  const { fullName, currentUserId } = useMemo(() => {
    if (!token) {
      return { fullName: "", currentUserId: "" };
    }

    try {
      const { firstName, lastName, userId } = jwtDecode(token);
      return {
        fullName: `${firstName} ${lastName}`.trim(),
        currentUserId: userId ? String(userId) : "",
      };
    } catch (e) {
      console.error("Invalid token:", e);
      return { fullName: "", currentUserId: "" };
    }
  }, [token]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/signin");
  };

  useEffect(() => {
    if (!token) {
      navigate("/signin");
    }
  }, [token, navigate]);

  // Fetch balance
  useEffect(() => {
    const loadBalance = async () => {
      setBalanceLoading(true);
      setError("");
      try {
        const res = await fetch(`${API_BASE}/accounts/balance`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `${localStorage.getItem("token")}`,
          },
        });
        if (!res.ok) {
          throw new Error("Insufficient Balance");
        }
        const data = await res.json();
        setBalance(data.balance ?? 0);
      } catch (err) {
        setError(err.message || "Balance fetch failed.");
      } finally {
        setBalanceLoading(false);
      }
    };
    loadBalance();
  }, []);

  // Fetch users
  useEffect(() => {
    const loadUsers = async () => {
      setUsersLoading(true);
      setError("");
      try {
        const params = new URLSearchParams({
          filter,
          page: String(page),
          limit: String(limit),
        });

        const res = await fetch(`${API_BASE}/users/bulk?${params.toString()}`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `${localStorage.getItem("token")}`,
          },
        });
        if (!res.ok) {
          throw new Error("Unable to load users right now.");
        }
        const data = await res.json();
        const list = Array.isArray(data.items) ? data.items : [];
        setUsers(list);
        setTotal(data.total ?? 0);
      } catch (err) {
        setError(err.message || "Users fetch failed.");
      } finally {
        setUsersLoading(false);
      }
    };
    loadUsers();
  }, [filter, page, limit, currentUserId]);

  useEffect(() => {
    setPage(1);
  }, [filter]);

  const totalPages = useMemo(() => {
    return Math.max(1, Math.ceil(total / limit));
  }, [total, limit]);

  return (
    <div className="min-h-screen bg-[var(--brand-surface)]">
      <header className="border-b border-slate-200 bg-white/80 backdrop-blur sticky top-0 z-50">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
              Dashboard
            </p>
            <h1 className="text-2xl font-semibold text-[var(--brand-deep)]">
              Finverse
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/transactions"
              className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
            >
              Transaction history
            </Link>
            <div className="relative flex items-center gap-3">
              <p className="hidden text-sm font-semibold text-slate-600 md:block">
                Hello, {fullName || "Guest"}
              </p>
              <button
                type="button"
                onClick={() => setOpen(!open)}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-slate-100 text-sm font-semibold text-slate-700 hover:bg-slate-200 transition"
              >
                {fullName[0]?.toUpperCase() || "G"}
              </button>
              <div
                className={`absolute right-0 top-12 transform transition-all duration-300 ${
                  open
                    ? "opacity-100 translate-y-0"
                    : "pointer-events-none -translate-y-2 opacity-0"
                }`}
              >
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white shadow hover:bg-slate-800 transition"
                >
                  <LogOut className="h-4 w-4" />
                  Logout
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl space-y-8 px-6 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <BackgroundGradient containerClassName="w-full" className="surface-card flex flex-col gap-6 p-6 md:flex-row md:items-center md:justify-between bg-white w-full">
            <div>
              <p className="text-sm font-semibold text-slate-500">Your balance</p>
              {balanceLoading ? (
                <div className="mt-3">
                  <Lodder label="Loading balance" />
                </div>
              ) : (
                <p className="mt-2 text-4xl font-semibold text-[var(--brand-deep)] tracking-tight">
                  Rs {balance.toLocaleString("en-IN")}
                </p>
              )}
            </div>
            <div className="rounded-xl bg-[var(--brand-soft)] px-5 py-4">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--brand-primary-ink)]">
                Insights
              </p>
              <p className="text-sm font-semibold text-slate-700 mt-1">
                Keep transfers under control with real-time updates.
              </p>
            </div>
          </BackgroundGradient>
        </motion.div>

        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="surface-card p-6"
        >
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-[var(--brand-deep)]">
                Send money
              </h2>
              <p className="text-sm text-slate-500">
                Search by name to transfer instantly.
              </p>
            </div>
            <input
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-[var(--brand-primary)] focus:ring-2 focus:ring-[var(--brand-primary)]/30 md:w-80"
              type="text"
              placeholder="Search users..."
              onChange={(e) => setFilter(e.target.value)}
            />
          </div>

          {error && (
            <div
              className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600"
              role="alert"
            >
              {error}
            </div>
          )}

          <div className="mt-6 space-y-3">
            {usersLoading ? (
              <Lodder label="Loading users" />
            ) : users.length === 0 ? (
              <p className="text-sm text-slate-500">
                No users found. Try another search.
              </p>
            ) : (
              <motion.div
                initial="hidden"
                animate="visible"
                variants={{
                  hidden: { opacity: 0 },
                  visible: {
                    opacity: 1,
                    transition: { staggerChildren: 0.05 },
                  },
                }}
                className="space-y-3"
              >
                {users.map((user) => (
                  <motion.div
                    key={user.userId}
                    variants={{
                      hidden: { opacity: 0, x: -10 },
                      visible: { opacity: 1, x: 0 },
                    }}
                  >
                    <UserComponent
                      name={`${user.firstName} ${user.lastName}`}
                      Id={user.userId}
                    />
                  </motion.div>
                ))}
              </motion.div>
            )}
          </div>

          <div className="mt-6 flex flex-col items-center justify-between gap-3 text-sm text-slate-600 md:flex-row">
            <p>
              Page {page} of {totalPages} • {total} total
            </p>
            <div className="flex items-center gap-2">
              <button
                className="btn-secondary px-4 py-2 text-xs font-semibold disabled:opacity-60"
                onClick={() => setPage((prev) => Math.max(1, prev - 1))}
                disabled={page <= 1 || usersLoading}
              >
                Previous
              </button>
              <button
                className="btn-primary px-4 py-2 text-xs font-semibold disabled:opacity-60"
                onClick={() =>
                  setPage((prev) => Math.min(totalPages, prev + 1))
                }
                disabled={page >= totalPages || usersLoading}
              >
                Next
              </button>
            </div>
          </div>
        </motion.section>
      </main>
    </div>
  );
}
