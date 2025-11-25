import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "./context/AuthContext";



export default function App() {
  const { user } = useContext(AuthContext);

  // 🔹 Protected Route Wrapper
  const PrivateRoute = ({ children, role }) => {
    if (!user) return <Navigate to="/login" />;
    if (role && user.role !== role) return <Navigate to="/dashboard" />;
    return children;
  };

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/login"
          element={!user ? <LoginPage /> : <Navigate to="/dashboard" />}
        />
        <Route
          path="/register"
          element={!user ? <RegisterPage /> : <Navigate to="/dashboard" />}
        />

        {/* 🔹 Main Dashboard */}
        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <DashboardPage />
            </PrivateRoute>
          }
        />

        {/* 🔹 Relationship Manager Dashboard */}
        <Route
          path="/dashboard/rm"
          element={
            <PrivateRoute role="RM">
              <RMChecklist />
            </PrivateRoute>
          }
        />

        {/* 🔹 Credit Operations Dashboard */}
        <Route
          path="/dashboard/co"
          element={
            <PrivateRoute role="CO">
              <CODashboard />
            </PrivateRoute>
          }
        />
      </Routes>
    </Router>
  );
}
