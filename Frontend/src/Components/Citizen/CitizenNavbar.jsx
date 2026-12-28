import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaBell } from "react-icons/fa";
import axios from "axios";

export default function CitizenNavbar() {
  const navigate = useNavigate();
  const [showNotifications, setShowNotifications] = useState(false);
  const notifRef = useRef();
  const [name, setName] = useState("");

  // Fetch citizen name on mount
  useEffect(() => {
    const fetchName = async () => {
      try {
        const uuid = localStorage.getItem("UUID");
        if (!uuid) return;
        const res = await axios.get(`http://localhost:9090/api/citizen/${uuid}`, { withCredentials: true });
        setName(res.data.name);
      } catch (err) {
        setName("");
      }
    };
    fetchName();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('citizen_token');
    navigate('/citizenLogin');
  };

  // Close notifications dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (notifRef.current && !notifRef.current.contains(event.target)) {
        setShowNotifications(false);
      }
    }
    if (showNotifications) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [showNotifications]);

  return (
    <nav
      style={{
        width: "100%",
        background: "#fff",
        boxShadow: "0 2px 12px 0 rgba(31, 38, 135, 0.07)",
        borderRadius: "0 0 1.2rem 1.2rem",
        padding: "0.7rem 2.5rem",
        display: "flex",
        alignItems: "center",
        position: "sticky",
        top: 0,
        zIndex: 10,
        fontFamily: "'Poppins', 'Roboto', sans-serif",
        justifyContent: "space-between"
      }}
    >
      {/* Logo Section */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          userSelect: "none",
          cursor: "pointer",
          minWidth: 180,
        }}
        onClick={() => navigate("/citizenDashboard")}
      >
        <img
          src="/crimealert.svg"
          alt="CrimeAlerto Logo"
          style={{
            width: "15rem",
            padding: 2,
          }}
        />
      </div>
      {/* Links Section */}
      <ul
        style={{
          display: "flex",
          gap: "2.2rem",
          listStyle: "none",
          margin: 0,
          padding: 0,
          letterSpacing: 0,
          flex: 1,
          justifyContent: "center",
        }}
      >
        <li>
          <Link
            to="/citizen/complaints"
            style={{
              color: "#1976d2",
              textDecoration: "none",
              fontWeight: 600,
              fontSize: "1.08rem",
              padding: "0.3rem 0.7rem",
              borderRadius: "0.5rem",
              transition: "background 0.15s, color 0.15s",
              letterSpacing: 0,
            }}
            onMouseOver={e => {
              e.target.style.background = "#e3f0fc";
              e.target.style.color = "#0d47a1";
            }}
            onMouseOut={e => {
              e.target.style.background = "transparent";
              e.target.style.color = "#1976d2";
            }}
          >
            My Complaints
          </Link>
        </li>
        <li>
          <Link
            to="/citizen/registerComplaint"
            style={{
              color: "#1976d2",
              textDecoration: "none",
              fontWeight: 600,
              fontSize: "1.08rem",
              padding: "0.3rem 0.7rem",
              borderRadius: "0.5rem",
              transition: "background 0.15s, color 0.15s",
              letterSpacing: 0,
            }}
            onMouseOver={e => {
              e.target.style.background = "#e3f0fc";
              e.target.style.color = "#0d47a1";
            }}
            onMouseOut={e => {
              e.target.style.background = "transparent";
              e.target.style.color = "#1976d2";
            }}
          >
            Register Complaint
          </Link>
        </li>
        <li>
          <Link
            to="/citizen/nearest-police"
            style={{
              color: "#1976d2",
              textDecoration: "none",
              fontWeight: 600,
              fontSize: "1.08rem",
              padding: "0.3rem 0.7rem",
              borderRadius: "0.5rem",
              transition: "background 0.15s, color 0.15s",
              letterSpacing: 0,
            }}
            onMouseOver={e => {
              e.target.style.background = "#e3f0fc";
              e.target.style.color = "#0d47a1";
            }}
            onMouseOut={e => {
              e.target.style.background = "transparent";
              e.target.style.color = "#1976d2";
            }}
          >
            Nearest Police Station
          </Link>
        </li>
      </ul>
      {/* Right Controls Section */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "1.2rem",
          position: "relative",
          minWidth: 260,
          justifyContent: "flex-end",
        }}
        ref={notifRef}
      >
        <div style={{ color: "#1976d2", fontWeight: 600, fontSize: "1.1rem" }}>
          {name && `Jai Hind, ${name}`}
        </div>
        {/* Notification Icon */}
        <button
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            padding: 0,
            position: "relative",
            color: "#1976d2",
            fontSize: "1.45rem",
            display: "flex",
            alignItems: "center",
            letterSpacing: 0,
          }}
          title="Notifications"
          aria-label="Notifications"
          onClick={() => setShowNotifications(v => !v)}
        >
          <FaBell />
          <span style={{
            position: "absolute",
            top: 2,
            right: 2,
            width: 9,
            height: 9,
            background: "#d32f2f",
            borderRadius: "50%",
            border: "2px solid #fff"
          }} />
        </button>
        {/* Notification Dropdown */}
        {showNotifications && (
          <div
            style={{
              position: "absolute",
              top: 38,
              right: 0,
              background: "#fff",
              boxShadow: "0 4px 24px #1976d211",
              borderRadius: "0.8rem",
              minWidth: 260,
              zIndex: 100,
              padding: "0.7rem 0.5rem",
              letterSpacing: 0,
            }}
          >
            <div style={{ fontWeight: 700, color: "#1976d2", fontSize: "1.08rem", marginBottom: 8, paddingLeft: 8, letterSpacing: 0 }}>
              Notifications
            </div>
            <ul style={{ listStyle: "none", margin: 0, padding: 0, letterSpacing: 0 }}>
              <li style={{ padding: "0.7rem 0.7rem", borderBottom: "1px solid #f0f0f0", fontSize: "0.98rem", color: "#333", letterSpacing: 0 }}>
                🚨 Your complaint #12345 has been updated.
              </li>
              <li style={{ padding: "0.7rem 0.7rem", fontSize: "0.98rem", color: "#333", letterSpacing: 0 }}>
                📢 New notice: Water supply disruption on 7th June.
              </li>
            </ul>
          </div>
        )}
        <button
          onClick={handleLogout}
          style={{
            background: "#1976d2",
            color: "#fff",
            border: "none",
            borderRadius: "0.7rem",
            padding: "0.5rem 1.2rem",
            fontWeight: 700,
            fontSize: "1.05rem",
            cursor: "pointer",
            boxShadow: "0 2px 8px #1976d233",
            transition: "background 0.15s",
            letterSpacing: 0,
          }}
          onMouseOver={e => (e.target.style.background = "#0d47a1")}
          onMouseOut={e => (e.target.style.background = "#1976d2")}
        >
          Logout
        </button>
      </div>
    </nav>
  );
}