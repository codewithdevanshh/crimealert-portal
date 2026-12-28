import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { FaRegQuestionCircle, FaPhoneAlt } from "react-icons/fa";
import Alerts from "./Alerts";
import Noticeboard from "../Noticeboard";
import CitizenNavbar from "./CitizenNavbar";
import axios from "axios";

export default function CitizenDashboard() {
  const navigate = useNavigate();
  const [faqOpen, setFaqOpen] = useState(null);
  const [stats, setStats] = useState([
    { label: "Total Complaints", value: 0, color: "#1976d2" },
    { label: "Open", value: 0, color: "#ff9800" },
    { label: "Resolved", value: 0, color: "#43a047" },
  ]);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const uuid = localStorage.getItem("UUID");
        if (!uuid) return;
        const res = await axios.get(
          `http://localhost:9090/api/citizen/${uuid}/complaintStats`,
          {
            withCredentials: true,
          }
        );
        // Expected response: { total: number, open: number, resolved: number }
        setStats([
          { label: "Total Complaints", value: res.data.total, color: "#1976d2" },
          { label: "Open", value: res.data.open, color: "#ff9800" },
          { label: "Resolved", value: res.data.resolved, color: "#43a047" },
        ]);
      } catch (err) {
        // Optionally handle error
      }
    };

    fetchStats();
  }, []);

  // Example tips
  const safetyTips = [
    "Always keep emergency numbers handy.",
    "Report suspicious activity immediately.",
    "Do not share personal information with strangers.",
    "Keep your complaint ID safe for future reference.",
  ];

  const faqs = [
    {
      question: "How do I register a new complaint?",
      answer: "Click the 'Register Complaint' button and fill out the required details in the form.",
    },
    {
      question: "How can I track my complaint status?",
      answer: "Go to 'View My Complaints' to see the status and details of your submitted complaints.",
    },
    {
      question: "What should I do in case of an emergency?",
      answer: "Call the emergency helpline numbers listed below or visit your nearest police station.",
    },
  ];

  const emergencyContacts = [
    { label: "Police", number: "100" },
    { label: "Women Helpline", number: "1091" },
    { label: "Ambulance", number: "102" },
    { label: "Fire", number: "101" },
  ];

  return (
    <>
      <CitizenNavbar />
      <div
        style={{
          minHeight: "calc(100vh - 64px)",
          background: "linear-gradient(120deg, #f5faff 0%, #fff 100%)",
          padding: "2.5rem 0",
          display: "flex",
          flexDirection: "row",
          gap: "2.5rem",
          alignItems: "flex-start",
          justifyItems : "space-evenly",
          flexWrap: "wrap",
          maxWidth: 1200,
          margin: "0 auto",
          paddingLeft: "1.5rem",
          paddingRight: "1.5rem",
        }}
      >
        {/* Main Card */}
        <div
          style={{
            background: "#fff",
            borderRadius: "1.5rem",
            boxShadow: "0 8px 32px 0 rgba(31, 38, 135, 0.10)",
            padding: "2.5rem 2rem",
            minWidth: 280,
            maxWidth: 500,
            width: "100%",
            flex: 2,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            position: "relative",
          }}
        >
          <div
            style={{
              background: "#e3f0fc",
              borderRadius: "50%",
              width: 70,
              height: 70,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: "1.2rem",
              boxShadow: "0 2px 12px #1976d244",
              border: "2.5px solid #1976d2",
            }}
          >
            <span
              style={{
                fontSize: "2.2rem",
                color: "#1976d2",
                userSelect: "none",
              }}
              role="img"
              aria-label="Dashboard"
            >
              🏠
            </span>
          </div>
          <h2
            style={{
              color: "#1976d2",
              fontWeight: 900,
              marginBottom: "0.5rem",
              fontSize: "1.7rem",
              textAlign: "center",
            }}
          >
            Welcome to your Dashboard
          </h2>
          <div
            style={{
              color: "#444",
              fontSize: "1.08rem",
              textAlign: "center",
              fontWeight: 500,
              marginBottom: "2rem",
              lineHeight: 1.5,
            }}
          >
            Here you can register a new complaint, view your previous complaints, and stay updated with the latest notices.
          </div>
          {/* Quick Stats */}
          <div
            style={{
              display: "flex",
              gap: "1.2rem",
              marginBottom: "2rem",
              width: "100%",
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            {stats.map((stat) => (
              <div
                key={stat.label}
                style={{
                  background: "#f5faff",
                  borderRadius: "1rem",
                  boxShadow: "0 2px 8px #1976d211",
                  padding: "1rem 1.5rem",
                  minWidth: 120,
                  textAlign: "center",
                  borderTop: `4px solid ${stat.color}`,
                }}
              >
                <div
                  style={{
                    fontSize: "1.5rem",
                    fontWeight: 800,
                    color: stat.color,
                    marginBottom: 2,
                  }}
                >
                  {stat.value}
                </div>
                <div
                  style={{
                    color: "#555",
                    fontSize: "1rem",
                    fontWeight: 600,
                  }}
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
          {/* Actions */}
          <div style={{ display: "flex", gap: "1.2rem", marginBottom: "2rem", width: "100%", justifyContent: "center", flexWrap: "wrap" }}>
            <button
              onClick={() => navigate("/citizen/registerComplaint")}
              style={{
                background: "#1976d2",
                color: "#fff",
                border: "none",
                borderRadius: "0.8rem",
                padding: "0.9rem 1.6rem",
                fontWeight: 700,
                fontSize: "1.08rem",
                cursor: "pointer",
                boxShadow: "0 2px 8px #1976d233",
                transition: "background 0.18s",
              }}
              onMouseOver={e => (e.target.style.background = "#0d47a1")}
              onMouseOut={e => (e.target.style.background = "#1976d2")}
            >
              Register Complaint
            </button>
            <button
              onClick={() => navigate("/citizen/complaints")}
              style={{
                background: "#fff",
                color: "#1976d2",
                border: "2px solid #1976d2",
                borderRadius: "0.8rem",
                padding: "0.9rem 1.6rem",
                fontWeight: 700,
                fontSize: "1.08rem",
                cursor: "pointer",
                boxShadow: "0 2px 8px #1976d211",
                transition: "background 0.18s, color 0.18s, border 0.18s",
              }}
              onMouseOver={e => {
                e.target.style.background = "#e3f0fc";
                e.target.style.color = "#0d47a1";
                e.target.style.border = "2px solid #0d47a1";
              }}
              onMouseOut={e => {
                e.target.style.background = "#fff";
                e.target.style.color = "#1976d2";
                e.target.style.border = "2px solid #1976d2";
              }}
            >
              View My Complaints
            </button>
          </div>
          <button
            onClick={() => {
              localStorage.removeItem("citizen_token");
              navigate("/citizenLogin");
            }}
            style={{
              background: "#fff",
              color: "#d32f2f",
              border: "2px solid #d32f2f",
              borderRadius: "0.8rem",
              padding: "0.7rem 1.3rem",
              fontWeight: 700,
              fontSize: "1.05rem",
              cursor: "pointer",
              marginTop: "0.5rem",
              boxShadow: "0 1px 6px #d32f2f22",
              transition: "background 0.18s, color 0.18s, border 0.18s",
            }}
            onMouseOver={e => {
              e.target.style.background = "#ffeaea";
              e.target.style.color = "#b71c1c";
              e.target.style.border = "2px solid #b71c1c";
            }}
            onMouseOut={e => {
              e.target.style.background = "#fff";
              e.target.style.color = "#d32f2f";
              e.target.style.border = "2px solid #d32f2f";
            }}
          >
            Logout
          </button>
        </div>
        {/* Right Column: Notice, Tips, Emergency, FAQ */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "1.5rem",
            width: "100%",
            maxWidth: 400,
            minWidth: 260,
            margin: "0 auto",
            flex: 1,
          }}
        >
          {/* Notice Board */}
          <div
            style={{
              background: "#fff",
              borderRadius: "1.5rem",
              boxShadow: "0 8px 32px 0 rgba(31, 38, 135, 0.10)",
              padding: "2rem 1.5rem",
              width: "100%",
              marginBottom: 0,
            }}
          >
            <div
              style={{
                fontWeight: 800,
                fontSize: "1.25rem",
                color: "#1976d2",
                marginBottom: "1.1rem",
              }}
            >
              Notice Board
            </div>
            <Noticeboard isLawEnforcement={false} />
          </div>
          {/* Safety Tips Section */}
          <div
            style={{
              background: "#e3f0fc",
              borderRadius: "1.2rem",
              boxShadow: "0 2px 8px #1976d211",
              padding: "1.5rem 1.5rem",
              width: "100%",
            }}
          >
            <div
              style={{
                fontWeight: 800,
                fontSize: "1.15rem",
                color: "#1976d2",
                marginBottom: "0.8rem",
              }}
            >
              Safety Tips
            </div>
            <ul style={{ paddingLeft: 18, margin: 0, color: "#333", fontSize: "1.01rem" }}>
              {safetyTips.map((tip, idx) => (
                <li key={idx} style={{ marginBottom: 7 }}>{tip}</li>
              ))}
            </ul>
          </div>
          {/* Emergency Contacts */}
          <div
            style={{
              background: "#fff",
              borderRadius: "1.2rem",
              boxShadow: "0 2px 8px #1976d211",
              padding: "1.5rem 1.5rem",
              width: "100%",
            }}
          >
            <div
              style={{
                fontWeight: 800,
                fontSize: "1.15rem",
                color: "#1976d2",
                marginBottom: "0.8rem",
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              <FaPhoneAlt style={{ fontSize: 18 }} /> Emergency Contacts
            </div>
            <ul style={{ paddingLeft: 18, margin: 0, color: "#333", fontSize: "1.01rem" }}>
              {emergencyContacts.map((c, idx) => (
                <li key={idx} style={{ marginBottom: 7 }}>
                  <span style={{ fontWeight: 600 }}>{c.label}:</span>{" "}
                  <a href={`tel:${c.number}`} style={{ color: "#1976d2", textDecoration: "none" }}>
                    {c.number}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          {/* FAQ Section */}
          <div
            style={{
              background: "#fff",
              borderRadius: "1.2rem",
              boxShadow: "0 2px 8px #1976d211",
              padding: "1.5rem 1.5rem",
              width: "100%",
              marginBottom: "2rem",
            }}
          >
            <div
              style={{
                fontWeight: 800,
                fontSize: "1.15rem",
                color: "#1976d2",
                marginBottom: "0.8rem",
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              <FaRegQuestionCircle style={{ fontSize: 18 }} /> Frequently Asked Questions
            </div>
            <ul style={{ paddingLeft: 0, margin: 0, width: "100%" }}>
              {faqs.map((faq, idx) => (
                <li key={idx} style={{ marginBottom: 10, listStyle: "none" }}>
                  <button
                    onClick={() => setFaqOpen(faqOpen === idx ? null : idx)}
                    style={{
                      background: "none",
                      border: "none",
                      color: "#1976d2",
                      fontWeight: 600,
                      fontSize: "1.01rem",
                      cursor: "pointer",
                      padding: 0,
                      textAlign: "left",
                    }}
                  >
                    {faq.question}
                  </button>
                  {faqOpen === idx && (
                    <div style={{ color: "#444", fontSize: "0.98rem", marginTop: 4, paddingLeft: 8 }}>
                      {faq.answer}
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
        {/* Responsive styles */}
        <style>
          {`
            @media (max-width: 1100px) {
              div[style*="display: flex"][style*="flex-direction: row"] {
                flex-direction: column !important;
                gap: 2rem !important;
              }
              div[style*="max-width: 400px"] {
                margin-left: auto !important;
                margin-right: auto !important;
              }
            }
            @media (max-width: 700px) {
              div[style*="padding: 2.5rem 2rem"] {
                padding: 1.2rem 0.5rem !important;
              }
              div[style*="padding: 2rem 1.5rem"], 
              div[style*="padding: 1.5rem 1.5rem"] {
                padding: 1rem 0.5rem !important;
              }
              div[style*="max-width: 1200px"] {
                padding: 0 0.2rem !important;
              }
            }
          `}
        </style>
      </div>
    </>
  );
}