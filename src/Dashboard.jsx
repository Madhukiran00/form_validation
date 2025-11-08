import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./style.css";

export default function Dashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  // ✅ If user is not logged in → redirect to Login
  useEffect(() => {
    if (!user) {
      navigate("/");
    }
  }, [navigate, user]);

  return (
    <div className="page">
      <div className="form-box" style={{ textAlign: "center" }}>
        <h2>Welcome, {user?.name}!</h2>
        <button className="btn" onClick={() => navigate("/")}>
          Logout
        </button>
      </div>
    </div>
  );
}
