import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function GetAllComplaints() {
  const [complaints, setComplaints] = useState([]);
  const [allComplaints, setAllComplaints] = useState([]);
  const [statusFilter, setStatusFilter] = useState("All");
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("law_token");
    window.location.reload();
  };

  useEffect(() => {
  // Check for token before fetching
  const token = localStorage.getItem("law_token");
  if (!token) {
    navigate("/login");
    return;
  }
  fetchComplaints();
}, []);

  async function fetchComplaints() {
    try {
      const api = "http://localhost:9090/api/complaints/all";
      const response = await axios.get(api, {
        withCredentials: true
      });
      setComplaints(response.data);
      setAllComplaints(response.data);
    } catch (error) {
      console.error("Error fetching complaints:", error);
    }
  }

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(120deg, #e3f0fc 0%, #f7fafd 100%)",
      fontFamily: "Segoe UI, Arial, sans-serif"
    }}>
      {/* Header */}
      <header style={{
        width: "100%",
        background: "linear-gradient(90deg, #174ea6 60%, #43a047 100%)",
        color: "#fff",
        padding: "0 1rem",
        height: 48,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        boxShadow: "0 2px 8px #174ea633",
        position: "sticky",
        top: 0,
        zIndex: 100
      }}>
        <div style={{ fontWeight: 700, fontSize: "1.1rem", letterSpacing: 0.5 }}>
          Complaint Manager
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <span style={{ fontSize: "0.95rem", color: "#e3f0ff" }}>
            {new Date().toLocaleDateString()}
          </span>
          <button
            onClick={handleLogout}
            style={{
              background: "#fff",
              color: "#d32f2f",
              border: "none",
              borderRadius: 6,
              padding: "5px 14px",
              fontWeight: 600,
              fontSize: "0.95rem",
              cursor: "pointer",
              boxShadow: "0 1px 4px #d32f2f22",
              transition: "background 0.18s"
            }}
          >
            Log Out
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main style={{
        display: "flex",
        maxWidth: 1100,
        margin: "0 auto",
        padding: "1.2rem 0.5rem 2rem 0.5rem",
        gap: "1.2rem"
      }}>
        {/* Sidebar */}
        <aside style={{
          minWidth: 160,
          background: "rgba(255,255,255,0.85)",
          borderRadius: 12,
          boxShadow: "0 2px 8px #174ea611",
          padding: "1rem 0.7rem 0.7rem 0.7rem",
          height: "fit-content",
          alignSelf: "flex-start",
          backdropFilter: "blur(4px)",
          border: "1px solid #e0e0e0"
        }}>
          <div style={{
            fontWeight: 600,
            fontSize: "1rem",
            marginBottom: 12,
            color: "#174ea6",
            letterSpacing: 0.2
          }}>
            Filter by Status
          </div>
          {[
            { label: "All", color: "#174ea6", count: allComplaints.length },
            { label: "Pending", color: "#ff9800", count: allComplaints.filter(c => c.status?.toLowerCase() === "pending").length },
            { label: "In-Progress", color: "#1976d2", count: allComplaints.filter(c => c.status?.toLowerCase() === "in-progress").length },
            { label: "Solved", color: "#43a047", count: allComplaints.filter(c => c.status?.toLowerCase() === "solved").length },
            { label: "Rejected", color: "#d32f2f", count: allComplaints.filter(c => c.status?.toLowerCase() === "rejected").length },
          ].map(box => (
            <div
              key={box.label}
              onClick={() => setStatusFilter(box.label)}
              style={{
                background: statusFilter.toLowerCase() === box.label.toLowerCase() ? "#e3f0fc" : "transparent",
                borderRadius: "0.5rem",
                border: statusFilter.toLowerCase() === box.label.toLowerCase() ? `2px solid ${box.color}` : "2px solid transparent",
                padding: "0.4rem 0.7rem",
                marginBottom: 7,
                cursor: "pointer",
                fontWeight: 500,
                color: box.color,
                display: "flex",
                alignItems: "center",
                gap: 7,
                boxShadow: statusFilter.toLowerCase() === box.label.toLowerCase() ? "0 1px 4px #174ea622" : "none",
                transition: "background 0.18s, border 0.18s"
              }}
            >
              <span>{box.label}</span>
              <span style={{
                background: box.color,
                color: "#fff",
                borderRadius: "50%",
                width: 18,
                height: 18,
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 600,
                fontSize: "0.85rem"
              }}>{box.count}</span>
            </div>
          ))}
        </aside>

        {/* Complaints Section */}
        <section style={{ flex: 1, minWidth: 0 }}>
          {/* Section Title */}
          <div style={{
            fontWeight: 700,
            fontSize: "1.08rem",
            color: "#174ea6",
            marginBottom: 10,
            letterSpacing: 0.2
          }}>
            {statusFilter === "All" ? "All Complaints" : `${statusFilter} Complaints`}
          </div>
          {/* Search Bar */}
          <div style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            marginBottom: 10,
            background: "#fff",
            borderRadius: 7,
            border: "1px solid #e0e0e0",
            padding: "0.5rem 0.7rem",
            boxShadow: "0 1px 4px #174ea611"
          }}>
            <input
              type="text"
              placeholder="Search complaints..."
              style={{
                padding: "7px 10px",
                borderRadius: 5,
                border: "1px solid #d0d7de",
                fontSize: "0.98rem",
                outline: "none",
                width: 180,
                background: "#f7fafd",
                color: "#222"
              }}
              onChange={e => {
                const val = e.target.value.toLowerCase();
                setComplaints(
                  allComplaints.filter(
                    c =>
                      (statusFilter.toLowerCase() === "all" ? true : c.status?.toLowerCase() === statusFilter.toLowerCase()) &&
                      (
                        c.title?.toLowerCase().includes(val) ||
                        c.status?.toLowerCase().includes(val) ||
                        c.complaintId?.toString().toLowerCase().includes(val) ||
                        c.uuid?.toString().toLowerCase().includes(val)
                      )
                  )
                );
              }}
            />
            <span style={{
              color: "#174ea6",
              fontWeight: 500,
              fontSize: "0.98rem",
              marginLeft: "auto"
            }}>
              Showing: {complaints.length}
            </span>
          </div>
          {/* Divider */}
          <div style={{
            borderBottom: "1px solid #e0e0e0",
            marginBottom: 12
          }} />

          {/* Complaints Table */}
          <div style={{
            background: "#fff",
            borderRadius: 10,
            boxShadow: "0 2px 8px #174ea611",
            border: "1px solid #e0e0e0",
            overflowX: "auto"
          }}>
            <table style={{
              width: "100%",
              borderCollapse: "collapse",
              minWidth: 900,
              fontFamily: "Segoe UI, Arial, sans-serif"
            }}>
              <thead>
                <tr style={{
                  background: "linear-gradient(90deg, #174ea6 60%, #43a047 100%)",
                  color: "#fff",
                  fontWeight: 700,
                  fontSize: "1rem"
                }}>
                  <th style={{ padding: "12px 10px", textAlign: "left", borderTopLeftRadius: 10 }}>#</th>
                  <th style={{ padding: "12px 10px", textAlign: "left" }}>Title</th>
                  <th style={{ padding: "12px 10px", textAlign: "left" }}>Status</th>
                  <th style={{ padding: "12px 10px", textAlign: "left" }}>Created At</th>
                  <th style={{ padding: "12px 10px", textAlign: "left" }}>Assigned To</th>
                  <th style={{ padding: "12px 10px", textAlign: "left" }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {complaints.length === 0 ? (
                  <tr>
                    <td colSpan={6} style={{ color: "#888", textAlign: "center", padding: 32, fontSize: "1rem" }}>
                      No complaints found.
                    </td>
                  </tr>
                ) : (
                  complaints
                    .filter(c => statusFilter.toLowerCase() === "all" ? true : c.status?.toLowerCase() === statusFilter.toLowerCase())
                    .map((complaint, idx) => {
                      let statusColor =
                        complaint.status?.toLowerCase() === "rejected"
                          ? "#d32f2f"
                          : complaint.status?.toLowerCase() === "solved"
                          ? "#43a047"
                          : complaint.status?.toLowerCase() === "in-progress"
                          ? "#1976d2"
                          : complaint.status?.toLowerCase() === "pending"
                          ? "#ff9800"
                          : "#174ea6";
                      return (
                        <tr
                          key={complaint.complaintId || idx}
                          style={{
                            background: idx % 2 === 0 ? "#f7fafd" : "#fff",
                            cursor: "pointer",
                            transition: "background 0.15s"
                          }}
                          onClick={() => navigate(`/getDetailedComplaint/${complaint.uuid}`)}
                          onMouseEnter={e => e.currentTarget.style.background = "#e3f0fc"}
                          onMouseLeave={e => e.currentTarget.style.background = idx % 2 === 0 ? "#f7fafd" : "#fff"}
                        >
                          <td style={{ padding: "10px 10px", fontWeight: 600, color: "#174ea6", fontFamily: "monospace" }}>
                            {complaint.uuid}
                          </td>
                          <td style={{ padding: "10px 10px", fontWeight: 700, color: "#222" }}>
                            {complaint.title || "Complaint"}
                          </td>
                          <td style={{ padding: "10px 10px" }}>
                            <span style={{
                              fontWeight: 600,
                              background: statusColor,
                              color: "#fff",
                              borderRadius: 5,
                              padding: "2px 12px",
                              fontSize: "0.97rem",
                              letterSpacing: 0.3,
                              boxShadow: "0 1px 2px #174ea622"
                            }}>
                              {complaint.status}
                            </span>
                          </td>
                          <td style={{ padding: "10px 10px", color: "#555", fontSize: "0.97rem" }}>
                            {complaint.createdAt ? new Date(complaint.createdAt).toLocaleString() : ""}
                          </td>
                          <td style={{ padding: "10px 10px", color: "#1976d2", fontWeight: 500 }}>
                            {complaint.assignedToId || "N/A"}
                          </td>
                          <td style={{ padding: "10px 10px" }}>
                            <button
                              style={{
                                background: "#174ea6",
                                color: "#fff",
                                border: "none",
                                borderRadius: 5,
                                padding: "5px 14px",
                                fontWeight: 600,
                                fontSize: "0.95rem",
                                cursor: "pointer",
                                boxShadow: "0 1px 3px #174ea622",
                                transition: "background 0.2s"
                              }}
                              onClick={e => {
                                e.stopPropagation();
                                navigate(`/getDetailedComplaint/${complaint.uuid}`);
                              }}
                            >
                              View
                            </button>
                          </td>
                        </tr>
                      );
                    })
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}















