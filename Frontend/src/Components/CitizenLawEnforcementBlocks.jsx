import React from "react";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import PersonIcon from "@mui/icons-material/Person";
import SecurityIcon from "@mui/icons-material/Security";
import AdminPanelSettingsIcon from "@mui/icons-material/AdminPanelSettings";

const cardStyle = (color) => ({
    background: "#fff",
    borderRadius: "1.25rem",
    boxShadow: "0 4px 24px #0001",
    padding: "2.5rem 1.5rem 2rem",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    transition: "transform 0.18s, box-shadow 0.18s",
    cursor: "pointer",
    border: `2.5px solid ${color}`,
    minWidth: 220,
    minHeight: 320,
    position: "relative",
    overflow: "hidden",
});
const iconCircle = (color) => ({
    background: color,
    borderRadius: "50%",
    width: 70,
    height: 70,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 18,
    boxShadow: `0 2px 12px ${color}44`,
});
const btnStyle = (color) => ({
    marginTop: "auto",
    padding: "10px 28px",
    border: "none",
    borderRadius: "2rem",
    background: color,
    color: "#fff",
    fontWeight: 700,
    fontSize: "1.08rem",
    letterSpacing: 0.5,
    boxShadow: `0 2px 8px ${color}33`,
    cursor: "pointer",
    transition: "background 0.18s",
});

// Helper to check for valid and unexpired citizen_token in localStorage
function hasValidCitizenToken() {
    const token = localStorage.getItem("citizen_token");

    if (!token || token === "undefined") {

        return false;
    }
    try {
        const payload = JSON.parse(atob(token.split('.')[1]));

        // Check for exp (expiry) in seconds
        if (payload.exp && Date.now() / 1000 < payload.exp) {

            return true;
        } else {

        }
    } catch (e) {

        return false;
    }
    return false;
}

// Helper to check for valid and unexpired law_token in localStorage
function hasValidLawToken() {
    const token = localStorage.getItem("law_token");
    if (!token || token === "undefined") return false;
    try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        if (payload.exp && Date.now() / 1000 < payload.exp) {
            return true;
        }
    } catch (e) {
        return false;
    }
    return false;
}

export function CitizenBlock() {
    const navigate = useNavigate();
    const color = "#1976d2";

    return (
        <div
            style={cardStyle(color)}
            tabIndex={0}
            onClick={() => {
                if (hasValidCitizenToken()) {
                    toast.success("Redirecting to Dashboard");
                    setTimeout(() => navigate("/citizenDashboard"), 800);
                } else {
                    toast.success("Redirecting to Citizen Portal");
                    setTimeout(() => navigate("/citizenLogin"), 800);
                }
            }}
            onKeyDown={e => {
                if (e.key === "Enter" || e.key === " ") {
                    if (hasValidCitizenToken()) {
                        toast.success("Redirecting to Dashboard");
                        setTimeout(() => navigate("/citizenDashboard"), 800);
                    } else {
                        toast.success("Redirecting to Citizen Portal");
                        setTimeout(() => navigate("/citizenLogin"), 800);
                    }
                }
            }}
        >
            <div style={iconCircle(color)}><PersonIcon sx={{ fontSize: 48 }} /></div>
            <div style={{
                fontWeight: 800,
                fontSize: "1.25rem",
                marginBottom: 6,
                color: color,
                letterSpacing: 0.5,
            }}>Citizen</div>
            <div style={{
                fontSize: "1.05rem",
                color: "#444",
                textAlign: "center",
                marginBottom: 18,
            }}>File complaints and view your dashboard.</div>
            <button
                style={btnStyle(color)}
                onClick={e => {
                    e.stopPropagation();
                    if (hasValidCitizenToken()) {
                        toast.success("Redirecting to Dashboard");
                        setTimeout(() => navigate("/citizenDashboard"), 800);
                    } else {
                        toast.success("Redirecting to Citizen Portal");
                        setTimeout(() => navigate("/citizenLogin"), 800);
                    }
                }}
            >
                Go to Citizen
            </button>
        </div>
    );
}

export function LawEnforcementBlock() {
    const navigate = useNavigate();
    const color = "#36d1c4";
    return (
        <div
            style={cardStyle(color)}
            tabIndex={0}
            onClick={() => {
                if (hasValidLawToken()) {
                    toast.info("Redirecting to Dashboard");
                    setTimeout(() => navigate("/lawEnforcementDashboard"), 800);
                } else {
                    toast.info("Redirecting to Law Enforcement Portal");
                    setTimeout(() => navigate("/lawEnforcementLogin"), 800);
                }
            }}
            onKeyDown={e => {
                if (e.key === "Enter" || e.key === " ") {
                    if (hasValidLawToken()) {
                        toast.info("Redirecting to Dashboard");
                        setTimeout(() => navigate("/lawEnforcementDashboard"), 800);
                    } else {
                        toast.info("Redirecting to Law Enforcement Portal");
                        setTimeout(() => navigate("/lawEnforcementLogin"), 800);
                    }
                }
            }}
        >
            <div style={iconCircle(color)}><SecurityIcon sx={{ fontSize: 48 }} /></div>
            <div style={{
                fontWeight: 800,
                fontSize: "1.25rem",
                marginBottom: 6,
                color: color,
                letterSpacing: 0.5,
            }}>Law Enforcement</div>
            <div style={{
                fontSize: "1.05rem",
                color: "#444",
                textAlign: "center",
                marginBottom: 18,
            }}>Manage complaints and view analytics.</div>
            <button
                style={btnStyle(color)}
                onClick={e => {
                    e.stopPropagation();
                    if (hasValidLawToken()) {
                        toast.info("Redirecting to Dashboard");
                        setTimeout(() => navigate("/lawEnforcementDashboard"), 800);
                    } else {
                        toast.info("Redirecting to Law Enforcement Portal");
                        setTimeout(() => navigate("/lawEnforcementLogin"), 800);
                    }
                }}
            >
                Go to Law Enforcement
            </button>
        </div>
    );
}

export function AdminBlock() {
    const navigate = useNavigate();
    const color = "#ff512f";
    return (
        <>
        <div
            style={cardStyle(color)}
            tabIndex={0}
            onClick={() => {
                toast.warn("Redirecting to Admin Portal");
                setTimeout(() => navigate("/adminLogin"), 1000);
            }}
            onKeyDown={e => {
                if (e.key === "Enter" || e.key === " ") {
                    toast.warn("Redirecting to Admin Portal");
                    setTimeout(() => navigate("/adminLogin"), 1000);
                }
            }}
        >
            <div style={iconCircle(color)}><AdminPanelSettingsIcon sx={{ fontSize: 48 }} /></div>
            <div style={{
                fontWeight: 800,
                fontSize: "1.25rem",
                marginBottom: 6,
                color: color,
                letterSpacing: 0.5,
            }}>Admin</div>
            <div style={{
                fontSize: "1.05rem",
                color: "#444",
                textAlign: "center",
                marginBottom: 18,
            }}>Manage users and monitor activity.</div>
            <button
                style={btnStyle(color)}
                onClick={e => {
                    e.stopPropagation();
                    toast.warn("Redirecting to Admin Portal");
                    setTimeout(() => navigate("/adminLogin"), 1000);
                }}
            >
                Go to Admin
            </button>
        </div>
        <ToastContainer/>
        </>
    );
    
}