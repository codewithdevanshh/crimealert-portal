import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import { FaShieldAlt } from "react-icons/fa";

export default function LawEnforcementLogin() {
  const navigate = useNavigate();
  const [data, setData] = useState({ email: "", password: "" });
  const [focus, setFocus] = useState({ email: false, password: false });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setData({
      ...data,
      [e.target.name]: e.target.value,
    });
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const api = "http://localhost:9090/api/lawEnforcement/login";
      const response = await axios.post(api, data, {
        withCredentials: true,
        headers: {
          "Content-Type": "application/json",
        },
      });

      localStorage.setItem("law_token", response.data.token);
      

      toast.success("Login Successful", {
        position: "bottom-right",
        autoClose: 1000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: false,
        draggable: false,
        progress: undefined,
        theme: "dark",
      });

      setTimeout(() => navigate("/lawEnforcementDashboard"), 1000);
    } catch (error) {
      toast.error("Email or Password is invalid", {
        position: "bottom-right",
        autoClose: 1000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: false,
        draggable: false,
        progress: undefined,
        theme: "dark",
      });
      setError("Invalid credentials. Please try again.");
    }
  };

  // --- Improved Split Design ---
  const bgStyle = {
    minHeight: "100vh",
    background: "linear-gradient(90deg,rgb(255, 255, 255) 60%, #1976d2 100%)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: "Poppins, Segoe UI, Arial, sans-serif",
  };

  const containerStyle = {
    display: "flex",
    alignItems: "stretch",
    justifyContent: "center",
    width: "100%",
    maxWidth: 950,
    minHeight: 480,
    boxShadow: "0 4px 32px #23252622",
    borderRadius: "1.3rem",
    overflow: "hidden",
    // background: "#fff",
  };

  const infoStyle = {
    background: "linear-gradient(135deg, #232526 80%, #1976d2 100%)",
    color: "#fff",
    // minWidth: 320,
    // maxWidth: 370,
    width: "38%",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "flex-start",
    padding: "2.7rem 2.2rem",
    borderRadius: "1.3rem 0 0 1.3rem",
    position: "relative",
    boxShadow: "2px 0 0 0 #fff",
    zIndex: 1,
  };

  const greetingStyle = {
    fontWeight: 900,
    fontSize: "1.7rem",
    marginBottom: "1.1rem",
    // letterSpacing: "0.5px",
    display: "flex",
    alignItems: "center",
    gap: 12,
    textShadow: "0 2px 8px #1976d288",
  };

  const aboutStyle = {
    fontWeight: 400,
    fontSize: "1.09rem",
    lineHeight: 1.7,
    color: "#e3eafc",
    marginBottom: "1.2rem",
  };

  const quoteStyle = {
    color: "#90caf9",
    fontWeight: 600,
    fontSize: "1.02rem",
    marginTop: 10,
    borderLeft: "3px solid #1976d2",
    paddingLeft: 12,
    fontStyle: "italic",
    opacity: 0.95,
  };

  const cardStyle = {
    background: "#fff",
    width: "62%",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: "2.5rem 2.7rem",
    borderRadius: "0 1.3rem 1.3rem 0",
    boxShadow: "none",
  };

  const badgeStyle = {
    display: "flex",
    alignItems: "center",
    gap: 8,
    color: "#1976d2",
    fontWeight: 700,
    fontSize: "1.13rem",
    marginBottom: "1.1rem",
    // letterSpacing: "1px",
    textTransform: "uppercase",
    background: "#f4f6fa",
    padding: "0.3rem 1.1rem",
    borderRadius: "1rem",
    boxShadow: "0 2px 8px #1976d211",
  };

  const titleStyle = {
    fontWeight: 900,
    fontSize: "1.6rem",
    textAlign: "center",
    color: "#222",
    marginBottom: "0.2rem",
    // letterSpacing: "0.5px",
  };

  const subtitleStyle = {
    fontWeight: 400,
    fontSize: "1.03rem",
    color: "#555",
    marginBottom: "1.1rem",
    // letterSpacing: "0.2px",
    textAlign: "center",
  };

  const labelStyle = {
    color: "#1976d2",
    fontWeight: 600,
    fontSize: "1rem",
    marginBottom: "0.2rem",
    alignSelf: "flex-start",
  };

  const inputStyle = {
    width: "100%",
    padding: "12px 16px",
    borderRadius: "0.8rem",
    border: "1.2px solid #b2bec3",
    fontSize: "1rem",
    marginBottom: "0.7rem",
    outline: "none",
    background: "#f7faff",
    color: "#222",
    transition: "border 0.2s, box-shadow 0.2s, background 0.3s",
  };

  const inputFocusStyle = {
    border: "1.2px solid #1976d2",
    background: "#e3f0fc",
    boxShadow: "0 2px 8px #1976d222",
  };

  const buttonStyle = {
    width: "100%",
    padding: "12px 0",
    borderRadius: "0.8rem",
    border: "none",
    background: "#1976d2",
    color: "#fff",
    fontWeight: 700,
    fontSize: "1.08rem",
    // letterSpacing: "1px",
    marginTop: "0.5rem",
    marginBottom: "0.2rem",
    cursor: "pointer",
    boxShadow: "0 2px 8px #1976d222",
    transition: "background 0.2s",
    textTransform: "uppercase",
  };

  const buttonAltStyle = {
    ...buttonStyle,
    background: "#fff",
    color: "#1976d2",
    border: "1.2px solid #1976d2",
    marginTop: "0.2rem",
    boxShadow: "none",
  };

  const errorStyle = {
    color: "#d32f2f",
    fontWeight: 600,
    fontSize: "0.98rem",
    marginBottom: "0.5rem",
  };

  return (
    <div style={bgStyle}>
      <div style={containerStyle}>
        <div style={infoStyle}>
          <div style={greetingStyle}>
            <FaShieldAlt size={28} />
            Welcome, Officer
          </div>
          <div style={aboutStyle}>
            <b>Police Incident Management System</b> helps you securely log in,
            manage incident reports, track case progress, and collaborate with
            your team.
            <br />
            <br />
            <span style={{ color: "#90caf9" }}>
              Your vigilance keeps the city safe.
            </span>
          </div>
          <div style={quoteStyle}>
            "Service. Integrity. Vigilance."
          </div>
        </div>
        <form style={cardStyle} onSubmit={handleSubmit} autoComplete="off">
          <div style={badgeStyle}>
            <FaShieldAlt size={20} />
            Police IMS
          </div>
          <div style={titleStyle}>Law Enforcement Login</div>
          <div style={subtitleStyle}>
            Sign in to manage incidents and reports.
          </div>
          {error && <div style={errorStyle}>{error}</div>}
          <div style={labelStyle}>Official Email</div>
          <input
            type="email"
            name="email"
            style={
              focus.email
                ? { ...inputStyle, ...inputFocusStyle }
                : inputStyle
            }
            onFocus={() => setFocus((f) => ({ ...f, email: true }))}
            onBlur={() => setFocus((f) => ({ ...f, email: false }))}
            onChange={handleChange}
            value={data.email}
            autoComplete="username"
            required
          />
          <div style={labelStyle}>Password</div>
          <input
            type="password"
            name="password"
            style={
              focus.password
                ? { ...inputStyle, ...inputFocusStyle }
                : inputStyle
            }
            onFocus={() => setFocus((f) => ({ ...f, password: true }))}
            onBlur={() => setFocus((f) => ({ ...f, password: false }))}
            onChange={handleChange}
            value={data.password}
            autoComplete="current-password"
            required
          />
          <button type="submit" style={buttonStyle}>
            Login
          </button>
          <button
            type="button"
            style={buttonAltStyle}
            onClick={() => navigate("/lawEnforcementRegister")}
          >
            Register
          </button>
        </form>
      </div>
      <ToastContainer />
    </div>
  );
}
