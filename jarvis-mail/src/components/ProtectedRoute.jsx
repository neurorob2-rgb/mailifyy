import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import API from "../config/api";

function ProtectedRoute({ children }) {
  const [authenticated, setAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuthentication = async () => {
      try {
        const response = await fetch(API.CURRENT_USER, {
          method: "GET",
          credentials: "include",
        });

        if (!response.ok) {
          setAuthenticated(false);
          return;
        }

        const data = await response.json();

        setAuthenticated(data.success === true);
      } catch (error) {
        console.error("Authentication Error:", error);
        setAuthenticated(false);
      } finally {
        setLoading(false);
      }
    };

    checkAuthentication();
  }, []);

  if (loading) {
    return (
      <div className="auth-loading">
        <h2>MAILIFYY</h2>
        <p>Checking your account...</p>
      </div>
    );
  }

  if (!authenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

export default ProtectedRoute;