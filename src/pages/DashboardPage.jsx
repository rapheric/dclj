import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { Navigate, Link } from "react-router-dom";

export default function DashboardPage() {
  const { user, logout } = useContext(AuthContext);

  if (!user) return <Navigate to="/login" />;

  return (
    <div className="h-screen bg-gray-50 flex flex-col items-center justify-center">
      <h1 className="text-2xl font-semibold mb-4">
        Welcome, {user.name} ({user.role})
      </h1>

      <div className="flex gap-4">
        {user.role === "RM" && (
          <Link
            to="/dashboard/rm"
            className="px-4 py-2 bg-green-600 text-white rounded"
          >
            Go to RM Dashboard
          </Link>
        )}
        {user.role === "CO" && (
          <Link
            to="/dashboard/co"
            className="px-4 py-2 bg-blue-600 text-white rounded"
          >
            Go to CO Dashboard
          </Link>
        )}
        <button
          onClick={logout}
          className="px-4 py-2 bg-red-500 text-white rounded"
        >
          Logout
        </button>
      </div>
    </div>
  );
}
