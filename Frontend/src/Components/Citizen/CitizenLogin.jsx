import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import './css/CitizenNavbar.css'
import { ToastContainer, toast } from 'react-toastify';

export default function CitizenLogin() {
  const [data, setData] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setData({
      ...data,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("http://localhost:9090/api/citizen/login", data, {
        withCredentials: true,
        headers: { "Content-Type": "application/json" }
      });

      localStorage.setItem("citizen_token", response.data.token);
      localStorage.setItem("UUID", response.data.UUID);
      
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

      setTimeout(()=> window.location = "/citizenDashboard",1000);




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
      console.error("Error logging in:", error.response?.data || error.message);
    }
  };

  return (
  <>
    {/* Background radial gradient */}
    <div
      style={{
        minHeight: "100vh",
        width: "100vw",
        position: "relative",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "'Poppins', 'Roboto', sans-serif",
        overflow: "hidden",
        background: "#fff",
      }}
    >
      {/* Blurred Indian flag background */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 0,
          background: "linear-gradient(to bottom, #ff9933 0%, #ff9933 33.33%, #fff 33.33%, #fff 66.66%, #138808 66.66%, #138808 100%)",
          filter: "blur(18px)",
          opacity: 0.7,
          pointerEvents: "none",
        }}
      />
      {/* Optional: subtle overlay for extra softness */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 1,
          background: "rgba(255,255,255,0.25)",
          pointerEvents: "none",
        }}
      />
      {/* Centered content */}
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          gap: "3rem",
          alignItems: "center",
          justifyContent: "center",
          width: "100%",
          maxWidth: 900,
          zIndex: 2,
        }}
      >
        {/* Left: Welcome/Info */}
        <div
          style={{
            flex: 1,
            minWidth: 260,
            maxWidth: 350,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "2rem 1rem",
          }}
        >
          <div
            style={{
              fontSize: "2.5rem",
              marginBottom: "1rem",
              color: "#1976d2",
              fontWeight: 900,
              letterSpacing: 0, // <-- set to 0
              textAlign: "center",
            }}
          >
            Welcome!
          </div>
          <div
            style={{
              color: "#444",
              fontSize: "1.15rem",
              textAlign: "center",
              fontWeight: 500,
              marginBottom: "1.5rem",
              lineHeight: 1.5,
            }}
          >
            India's trusted portal for citizens to file complaints and access services. <br />
            <span style={{ color: "#ff9933", fontWeight: 700 }}>Your voice matters.</span>
          </div>
        </div>
        {/* Right: Login Card */}
        <form
          onSubmit={handleSubmit}
          style={{
            background: "#fff",
            borderRadius: "1.5rem",
            boxShadow: "0 8px 32px 0 rgba(31, 38, 135, 0.13)",
            padding: "2.5rem 2rem",
            minWidth: 320,
            maxWidth: 370,
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            position: "relative",
            border: "1.5px solid #e0e0e0",
          }}
        >
          {/* CrimeAlert */}
          <div
            style={{
              // background: "#fff",
              // borderRadius: "50%",
              // width: 70,
              // height: 70,
              // display: "flex",
              // alignItems: "center",
              // justifyContent: "center",
              // marginBottom: "1.2rem",
              // boxShadow: "0 0 0 6px #1976d2, 0 2px 16px #1976d244",
              // border: "2.5px solid #1976d2",
              // position: "relative",
              // overflow: "hidden",
            }}
          >
            <img
              src="/crimealert.svg"
              alt="CrimeAlert"
              style={{
                width: 100,
                height: 100,
                objectFit: "contain",
                opacity: 0.92,
                // filter: "drop-shadow(0 0 6px #1976d2aa)",
                userSelect: "none",
                pointerEvents: "none",
              }}
            />
          </div>
          <h2
            style={{
              color: "#1976d2",
              fontWeight: 900,
              marginBottom: "1.2rem",
              letterSpacing: 0, // <-- set to 0
              fontSize: "1.5rem",
              textAlign: "center",
            }}
          >
            Citizen Login
          </h2>
          <input
            type="email"
            placeholder="Email"
            name="email"
            id="email"
            onChange={handleChange}
            value={data.email}
            required
            style={{
              width: "100%",
              padding: "1rem 1.1rem",
              marginBottom: "1.1rem",
              border: "1.5px solid #d1d9e6",
              borderRadius: "0.75rem",
              fontSize: "1rem",
              outline: "none",
              transition: "border 0.2s, box-shadow 0.2s",
              boxShadow: "0 1px 4px #1976d211",
              background: "#f8fafc",
            }}
            onFocus={e => (e.target.style.border = "1.5px solid #1976d2")}
            onBlur={e => (e.target.style.border = "1.5px solid #d1d9e6")}
          />
          <input
            type="password"
            placeholder="Password"
            name="password"
            id="password"
            onChange={handleChange}
            value={data.password}
            required
            style={{
              width: "100%",
              padding: "1rem 1.1rem",
              marginBottom: "1.3rem",
              border: "1.5px solid #d1d9e6",
              borderRadius: "0.75rem",
              fontSize: "1rem",
              outline: "none",
              transition: "border 0.2s, box-shadow 0.2s",
              boxShadow: "0 1px 4px #1976d211",
              background: "#f8fafc",
            }}
            onFocus={e => (e.target.style.border = "1.5px solid #1976d2")}
            onBlur={e => (e.target.style.border = "1.5px solid #d1d9e6")}
          />
          <button
            type="submit"
            style={{
              width: "100%",
              padding: "0.95rem",
              background: "#1976d2",
              color: "#fff",
              border: "none",
              borderRadius: "0.75rem",
              fontWeight: 700,
              fontSize: "1.08rem",
              marginBottom: "1rem",
              cursor: "pointer",
              transition: "background 0.18s, box-shadow 0.18s",
              boxShadow: "0 2px 8px #1976d233",
              letterSpacing: 0, // <-- set to 0
            }}
          >
            Login
          </button>
          <button
            type="button"
            onClick={() => navigate("/citizenRegister")}
            style={{
              width: "100%",
              padding: "0.95rem",
              background: "#fff",
              color: "#1976d2",
              border: "2px solid #1976d2",
              borderRadius: "0.75rem",
              fontWeight: 700,
              fontSize: "1.08rem",
              cursor: "pointer",
              marginBottom: "0.5rem",
              transition: "background 0.18s, color 0.18s, border 0.18s",
              letterSpacing: 0, // <-- set to 0
            }}
            onMouseOver={e => {
              e.target.style.background = "#1976d2";
              e.target.style.color = "#fff";
            }}
            onMouseOut={e => {
              e.target.style.background = "#fff";
              e.target.style.color = "#1976d2";
            }}
          >
            Register
          </button>
        </form>
      </div>
      
    </div>
    <ToastContainer />
  </>
);
}