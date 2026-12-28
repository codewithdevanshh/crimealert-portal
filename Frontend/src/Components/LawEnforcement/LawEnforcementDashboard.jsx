import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Noticeboard from "../Noticeboard";

export default function LawEnforcementDashboard() {
  const [complaints, setComplaints] = useState([]);
  const [allComplaints, setAllComplaints] = useState([]);
  const [notice, setNotice] = useState("");
  const [noticeSuccess, setNoticeSuccess] = useState("");
  const [noticeError, setNoticeError] = useState("");
  const [recentActivity, setRecentActivity] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchComplaints();
    fetchRecentActivity();
  }, []);

  async function fetchComplaints() {
    try {
      const api = "http://localhost:9090/api/complaints/all";
      const response = await axios.get(api, { withCredentials: true });
      setComplaints(response.data);
      setAllComplaints(response.data);
    } catch (error) {
      console.error("Error fetching complaints:", error);
    }
  }

  async function fetchRecentActivity() {
    setRecentActivity([
      { id: 1, text: "Complaint #1234 marked as Solved" },
      { id: 2, text: 'Notice posted: "Beware of online scams"' },
      { id: 3, text: "Complaint #1235 assigned to Officer John" }
    ]);
  }

  const handleLogout = () => {
  localStorage.removeItem("law_token");
  navigate("/lawEnforcementLogin");
};

  // --- Styling ---
  const mainBg = {
    minHeight: "100vh",
    background: "linear-gradient(120deg, #e3f0fc 0%, #f6f8fa 100%)",
    padding: 0,
    margin: 0,
    fontFamily: "Segoe UI, Arial, sans-serif"
  };

  const navbar = {
    width: "100%",
    background: "linear-gradient(90deg, #232526 60%, #1976d2 100%)",
    color: "#fff",
    padding: "0",
    margin: 0,
    boxShadow: "0 2px 12px #23252633",
    borderBottom: "1px solid #e0e0e0",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    position: "sticky",
    top: 0,
    zIndex: 200,
    minHeight: 72
  };

  const navLeft = {
    display: "flex",
    alignItems: "center",
    padding: "0 2.5rem",
    height: "72px"
  };

  const navTitle = {
    fontWeight: 900,
    fontSize: "1.8rem",
    color: "#fff",
    marginRight: 28,
    letterSpacing: 0
  };

  const navDate = {
    fontSize: "1.08rem",
    fontWeight: 400,
    color: "#bbdefb"
  };

  const navRight = {
    display: "flex",
    alignItems: "center",
    padding: "0 2.5rem"
  };

  const logoutBtn = {
    background: "linear-gradient(90deg, #d32f2f 60%, #ff5252 100%)",
    color: "#fff",
    border: "none",
    borderRadius: "2rem",
    padding: "10px 32px",
    fontWeight: 700,
    fontSize: "1.08rem",
    cursor: "pointer",
    marginLeft: 18,
    boxShadow: "0 2px 8px #d32f2f22",
    transition: "background 0.2s"
  };

  const container = {
    maxWidth: 1250,
    margin: "40px auto 0 auto",
    padding: "0 1.5rem"
  };

  // --- Dashboard Cards ---
  const cardsRow = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))",
    gap: "2.5rem",
    margin: "0 0 38px 0"
  };

  const card = {
    background: "linear-gradient(120deg, #fff 70%, #e3f0fc 100%)",
    borderRadius: "1.3rem",
    boxShadow: "0 4px 24px #1976d222",
    padding: "2.3rem 2.1rem 1.7rem 2.1rem",
    minHeight: 220,
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    transition: "box-shadow 0.18s, transform 0.18s",
    cursor: "pointer",
    border: "1.5px solid #e3e8ee",
    position: "relative"
  };

  const cardTitle = {
    fontWeight: 900,
    fontSize: "1.35rem",
    color: "#1976d2",
    marginBottom: "0.7rem",
    textAlign: "left"
  };

  const cardDesc = {
    fontWeight: 400,
    fontSize: "1.09rem",
    color: "#444",
    marginBottom: "1.2rem",
    textAlign: "left"
  };

  const cardBtn = {
    background: "linear-gradient(90deg, #1976d2 60%, #64b5f6 100%)",
    color: "#fff",
    border: "none",
    borderRadius: "2rem",
    padding: "10px 28px",
    fontWeight: 700,
    fontSize: "1.08rem",
    marginTop: "0.7rem",
    cursor: "pointer",
    boxShadow: "0 2px 8px #1976d222",
    transition: "background 0.18s"
  };

  const noticeInput = {
    width: "100%",
    padding: "12px 14px",
    borderRadius: "0.9rem",
    border: "1.2px solid #b2bec3",
    fontSize: "1rem",
    marginBottom: "0.7rem",
    outline: "none",
    background: "#f7faff",
    color: "#222",
    transition: "border 0.2s, box-shadow 0.2s, background 0.3s"
  };

  const noticeBtn = {
    ...cardBtn,
    background: "linear-gradient(90deg, #43a047 60%, #81c784 100%)"
  };

  // --- Notice Submit Handler ---
  const handleNoticeSubmit = async (e) => {
    e.preventDefault();
    setNoticeSuccess("");
    setNoticeError("");
    if (!notice.trim()) {
      setNoticeError("Notice cannot be empty.");
      return;
    }
    try {
      await axios.post("http://localhost:9090/api/notices", { notice }, { withCredentials: true });
      setNoticeSuccess("Notice added successfully!");
      setNotice("");
      fetchRecentActivity();
    } catch (err) {
      setNoticeError("Failed to add notice. Try again.");
    }
  };

  // --- Stat Bar ---
  const statBar = {
    display: "flex",
    gap: "2rem",
    justifyContent: "center",
    alignItems: "center",
    margin: "0 0 38px 0",
    flexWrap: "wrap"
  };

  const statBox = color => ({
    background: "#fff",
    borderRadius: "1.1rem",
    boxShadow: "0 2px 8px #1976d211",
    padding: "1.1rem 2.2rem",
    minWidth: 160,
    textAlign: "center",
    borderTop: `5px solid ${color}`,
    border: `2px solid ${color}22`,
    userSelect: "none",
    transition: "box-shadow 0.18s, transform 0.18s"
  });

  // --- Recent Activity Section ---
  const activitySection = {
    background: "#fff",
    borderRadius: "1.3rem",
    boxShadow: "0 2px 16px #1976d222",
    padding: "2rem 2.5rem",
    margin: "0 0 2.5rem 0"
  };

  // --- Icon helper ---
  const iconStyle = color => ({
    fontSize: 36,
    marginBottom: 12,
    color,
    opacity: 0.85
  });

  return (
    <div style={mainBg}>
      <nav style={navbar}>
        <div style={navLeft}>
          <span style={navTitle}>Law Enforcement Dashboard</span>
          <span style={navDate}>{new Date().toLocaleDateString()}</span>
        </div>
        <div style={navRight}>
          <button onClick={handleLogout} style={logoutBtn}>
            Log Out
          </button>
        </div>
      </nav>
      <div style={container}>
        {/* Stat Bar */}
        <div style={statBar}>
          <div style={statBox("#1976d2")}>
            <div style={{ fontWeight: 900, fontSize: "1.5rem", color: "#1976d2" }}>
              {allComplaints.length}
            </div>
            <div style={{ color: "#1976d2", fontWeight: 700, fontSize: "1.05rem" }}>
              Total Complaints
            </div>
          </div>
          <div style={statBox("#ff9800")}>
            <div style={{ fontWeight: 900, fontSize: "1.5rem", color: "#ff9800" }}>
              {allComplaints.filter(c => c.status === "Pending").length}
            </div>
            <div style={{ color: "#ff9800", fontWeight: 700, fontSize: "1.05rem" }}>
              Pending
            </div>
          </div>
          <div style={statBox("#43a047")}>
            <div style={{ fontWeight: 900, fontSize: "1.5rem", color: "#43a047" }}>
              {allComplaints.filter(c => c.status === "Solved").length}
            </div>
            <div style={{ color: "#43a047", fontWeight: 700, fontSize: "1.05rem" }}>
              Solved
            </div>
          </div>
          <div style={statBox("#d32f2f")}>
            <div style={{ fontWeight: 900, fontSize: "1.5rem", color: "#d32f2f" }}>
              {allComplaints.filter(c => c.status === "Rejected").length}
            </div>
            <div style={{ color: "#d32f2f", fontWeight: 700, fontSize: "1.05rem" }}>
              Rejected
            </div>
          </div>
        </div>
        {/* Dashboard Cards */}
        <div style={cardsRow}>
          {/* All Complaints Card */}
          <div
            style={card}
            onClick={() => navigate("/lawEnforcementDashboard/allComplaints")}
            tabIndex={0}
            onKeyDown={e => {
              if (e.key === "Enter" || e.key === " ") navigate("/lawEnforcementDashboard/allComplaints");
            }}
          >
            <span style={iconStyle("#1976d2")}>📋</span>
            <div style={cardTitle}>All Complaints</div>
            <div style={cardDesc}>
              View and manage all complaints received by law enforcement.
            </div>
            <button
              style={cardBtn}
              onClick={e => {
                // e.stopPropagation();
                navigate("/lawEnforcementDashboard/allComplaints");
              }}
            >
              Go to Complaints
            </button>
          </div>
          {/* Add Notice Card */}
          <div style={{ ...card, cursor: "default" }}>
            <span style={iconStyle("#43a047")}>📢</span>
            <div style={cardTitle}>Add Notice</div>
            <div style={cardDesc}>
              Post a notice for citizens. It will be visible on the citizen dashboard.
            </div>
            <form onSubmit={handleNoticeSubmit} style={{ width: "100%" }}>
              <textarea
                style={noticeInput}
                rows={3}
                placeholder="Type your notice here..."
                value={notice}
                onChange={e => setNotice(e.target.value)}
              />
              {noticeError && (
                <div style={{ color: "#d32f2f", fontWeight: 600, marginBottom: 6 }}>{noticeError}</div>
              )}
              {noticeSuccess && (
                <div style={{ color: "#43a047", fontWeight: 600, marginBottom: 6 }}>{noticeSuccess}</div>
              )}
              <button type="submit" style={noticeBtn}>
                Add Notice
              </button>
            </form>
          </div>
          <Noticeboard isLawEnforcement={true} />
          {/* Analytics Card */}
          <div style={card}>
            <span style={iconStyle("#ffa000")}>📊</span>
            <div style={cardTitle}>Analytics</div>
            <div style={cardDesc}>
              <b>Total Complaints:</b> {allComplaints.length}<br />
              <b>Solved:</b> {allComplaints.filter(c => c.status === "Solved").length}<br />
              <b>Pending:</b> {allComplaints.filter(c => c.status === "Pending").length}<br />
              <b>Rejected:</b> {allComplaints.filter(c => c.status === "Rejected").length}
            </div>
            <button
              style={cardBtn}
              onClick={() => navigate("/lawEnforcementDashboard/analytics")}
            >
              View Analytics
            </button>
          </div>
          {/* Assigned Cases Card */}
          <div style={card}>
            <span style={iconStyle("#388e3c")}>👮‍♂️</span>
            <div style={cardTitle}>Assigned Cases</div>
            <div style={cardDesc}>
              View and manage cases assigned to your station or yourself.
            </div>
            <button
              style={cardBtn}
              onClick={() => navigate("/lawEnforcementDashboard/assignedCases")}
            >
              View Assigned Cases
            </button>
          </div>
        </div>
        {/* Recent Activity Section */}
        <div style={activitySection}>
          <div style={{ fontWeight: 800, fontSize: "1.18rem", color: "#1976d2", marginBottom: "1rem" }}>
            Recent Activity
          </div>
          <ul style={{ margin: 0, padding: 0, listStyle: "none" }}>
            {recentActivity.length === 0 ? (
              <li style={{ color: "#888" }}>No recent activity.</li>
            ) : (
              recentActivity.map(item => (
                <li key={item.id} style={{ marginBottom: 8, color: "#444" }}>{item.text}</li>
              ))
            )}
          </ul>
        </div>
      </div>
      <footer
        style={{
          width: "100%",
          background: "#fff",
          color: "#888",
          textAlign: "center",
          padding: "10px 0 6px 0",
          fontSize: "0.97rem",
          borderTop: "1px solid #e0e0e0",
          position: "fixed",
          left: 0,
          bottom: 0,
          zIndex: 100
        }}
      >
        © {new Date().getFullYear()} Citizen Complaint Portal
      </footer>
    </div>
  );
}