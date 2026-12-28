/* eslint-disable no-unused-vars */
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { toast, ToastContainer } from 'react-toastify';
import CitizenNavBar from './CitizenNavbar';

const statusColors = {
  Pending: "#fbc02d",
  "In-Progress": "#1976d2",
  Solved: "#388e3c",
  Rejected: "#e53935",
  Accepted: "#26a69a",
  Closed: "#757575"
};

const ComplaintWithId = () => {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("Ongoing"); // Default to "Ongoing"
  const [selectedComplaint, setSelectedComplaint] = useState(null);

  useEffect(() => {
    const fetchComplaints = async () => {
      try {
        const uuid = localStorage.getItem('UUID');
        if (!uuid) {
          setLoading(false);
          return;
        }
        const response = await axios.get(`http://localhost:9090/api/citizen/${uuid}/allComplaints`, {
          withCredentials: true
        });
        setComplaints(response.data);
      } catch (error) {
        toast.error("Could not fetch complaints", {
          position: "bottom-right",
          autoClose: 1000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: false,
          draggable: false,
          progress: undefined,
          theme: "dark",
        });
      } finally {
        setLoading(false);
      }
    };
    fetchComplaints();
  }, []);

  // Filtering logic
  const filteredComplaints = complaints.filter(c => {
    if (filter === "All") return true;
    if (filter === "Ongoing") return ["Pending", "In-Progress", "Accepted"].includes(c.status);
    if (filter === "Resolved") return ["Solved", "Closed"].includes(c.status);
    if (filter === "Rejected") return c.status === "Rejected";
    return true;
  });

  return (
    <>
      <CitizenNavBar />
      <div style={{
        maxWidth: "90%",
        margin: "2.5rem auto",
        padding: "0 1rem",
      }}>
        <h2 style={{
          color: "#1976d2",
          fontWeight: 700,
          marginBottom: "1.5rem",
          borderBottom: "2px solid #1976d2",
          paddingBottom: "0.5rem",
          fontSize: "2rem",
          textAlign: "left"
        }}>
          My Complaints
        </h2>
        {/* Filter Buttons */}
        <div style={{ display: "flex", gap: 8, marginBottom: 18, flexWrap: "wrap" }}>
          {["All", "Ongoing", "Resolved", "Rejected"].map(type => {
            let bg = "#f5faff";
            let color = "#1976d2";
            if (type === "Ongoing") {
              bg = filter === type ? "#1976d2" : "#e3f0fc";
              color = filter === type ? "#fff" : "#1976d2";
            } else if (type === "Resolved") {
              bg = filter === type ? "#388e3c" : "#e8f5e9";
              color = filter === type ? "#fff" : "#388e3c";
            } else if (type === "Rejected") {
              bg = filter === type ? "#e53935" : "#ffebee";
              color = filter === type ? "#fff" : "#e53935";
            } else if (type === "All") {
              bg = filter === type ? "#757575" : "#f5faff";
              color = filter === type ? "#fff" : "#757575";
            }
            return (
              <button
                key={type}
                onClick={() => setFilter(type)}
                style={{
                  background: bg,
                  color: color,
                  border: `2px solid ${color}`,
                  borderRadius: 8,
                  padding: "0.38rem 0.9rem",
                  fontWeight: 700,
                  fontSize: "0.97rem",
                  cursor: "pointer",
                  transition: "background 0.18s, color 0.18s, border 0.18s",
                  boxShadow: filter === type ? "0 2px 8px #0002" : "none"
                }}
              >
                {type}
              </button>
            );
          })}
        </div>
        {loading ? (
          <p style={{ color: "#888", textAlign: "center" }}>Loading...</p>
        ) : filteredComplaints.length === 0 ? (
          <p style={{ color: "#888", textAlign: "center" }}>No complaints found.</p>
        ) : (
          <div style={{ overflowX: "auto" }}>
            <table style={{
              width: "100%",
              borderCollapse: "collapse",
              background: "#fff",
              borderRadius: 10,
              boxShadow: "0 2px 12px #0001",
              minWidth: 700, // Increased from 500 to 700
              marginBottom: "1.2rem",
              marginTop : "1.5rem", 
              fontSize: "1.08rem" // Slightly larger font
            }}>
              <thead>
                <tr style={{ background: "#e3f0fc" }}>
                  <th style={thStyle}>Title</th>
                  <th style={thStyle}>Status</th>
                  <th style={thStyle}>Created At</th>
                  <th style={thStyle}>SOS</th>
                </tr>
              </thead>
              <tbody>
                {filteredComplaints.map(complaint => (
                  <React.Fragment key={complaint.uuid}>
                    <tr
                      style={{
                        borderBottom: selectedComplaint && selectedComplaint.uuid === complaint.uuid ? "none" : "1px solid #f0f0f0",
                        cursor: "pointer",
                        background: selectedComplaint && selectedComplaint.uuid === complaint.uuid ? "#e3f0fc" : "#fff",
                        transition: "background 0.18s"
                      }}
                      onClick={() =>
                        setSelectedComplaint(
                          selectedComplaint && selectedComplaint.uuid === complaint.uuid
                            ? null
                            : complaint
                        )
                      }
                    >
                      <td style={tdStyle}>{complaint.title || "Complaint"}</td>
                      <td
                        style={{
                          ...tdStyle,
                          fontWeight: 700,
                          color: statusColors[complaint.status] || "#555"
                        }}
                      >
                        {complaint.status}
                      </td>
                      <td style={tdStyle}>
                        {complaint.createdAt ? new Date(complaint.createdAt).toLocaleString() : ""}
                      </td>
                      <td style={tdStyle}>
                        {complaint.status === "Rejected" ? (
                          <span
                            style={{
                              background: "#e53935",
                              color: "#fff",
                              borderRadius: "5px",
                              padding: "4px 14px",
                              fontWeight: 700,
                              fontSize: "1rem",
                              display: "inline-block"
                            }}
                          >
                            Rejected
                          </span>
                        ) : ["Solved", "Closed"].includes(complaint.status) ? (
                          <span
                            style={{
                              background: "#388e3c",
                              color: "#fff",
                              borderRadius: "5px",
                              padding: "4px 14px",
                              fontWeight: 700,
                              fontSize: "1rem",
                              display: "inline-block"
                            }}
                          >
                            Resolved
                          </span>
                        ) : (
                          <button
                            onClick={e => {
                              e.stopPropagation();
                              // You can replace this alert with your SOS logic (API call, etc.)
                              alert(`SOS triggered for complaint: ${complaint.title || complaint.uuid}`);
                            }}
                            style={{
                              background: "#d32f2f",
                              color: "#fff",
                              border: "none",
                              borderRadius: "5px",
                              padding: "4px 14px",
                              fontWeight: 700,
                              fontSize: "1rem",
                              cursor: "pointer",
                              boxShadow: "0 1px 4px #d32f2f22",
                              transition: "background 0.2s"
                            }}
                            title="Send SOS for this complaint"
                          >
                            SOS
                          </button>
                        )}
                      </td>
                    </tr>
                    {selectedComplaint && selectedComplaint.uuid === complaint.uuid && (
                      <tr>
                        <td colSpan={4} style={{ padding: 0, background: "#f8fbff" }}>
                          
                          <div
                            style={{
                              padding: "1.1rem 1.2rem 1.1rem 1.2rem",
                              borderRadius: "0 0 10px 10px",
                              boxShadow: "0 2px 12px #0001",
                              margin: "0.2rem 0 0.5rem 0",
                              position: "relative"
                            }}
                          >
                            <div style={{ marginBottom: 8 }}>
                              <b>Complaint ID:</b> {selectedComplaint.uuid}
                            </div>
                            <div style={{ marginBottom: 8 }}>
                              <b>Status:</b>{" "}
                              <span style={{ color: statusColors[selectedComplaint.status] || "#555", fontWeight: 700 }}>
                                {selectedComplaint.status}
                              </span>
                            </div>
                            <div style={{ marginBottom: 8 }}>
                              <b>Description:</b> {selectedComplaint.description}
                            </div>
                            <div style={{ marginBottom: 8 }}>
                              <b>Created At:</b>{" "}
                              {selectedComplaint.createdAt ? new Date(selectedComplaint.createdAt).toLocaleString() : ""}
                            </div>
                            <div style={{ marginBottom: 8 }}>
                              <b>Supporting Document:</b>{" "}
                              {selectedComplaint.supportingDocument ? (
                                <button
                                  onClick={e => {
                                    e.stopPropagation();
                                    window.open(
                                      `http://localhost:9090/api/complaints/${selectedComplaint.uuid}/download`,
                                      "_blank"
                                    );
                                  }}
                                  style={{
                                    background: "#1976d2",
                                    color: "#fff",
                                    border: "none",
                                    borderRadius: "5px",
                                    padding: "4px 10px",
                                    fontWeight: 600,
                                    fontSize: "0.93rem",
                                    cursor: "pointer",
                                    boxShadow: "0 1px 4px #1976d211",
                                    transition: "background 0.2s"
                                  }}
                                >
                                  Download
                                </button>
                              ) : (
                                <span style={{ color: "#888" }}>No file</span>
                              )}
                            </div>
                            
                            <div style={{ marginBottom: 8 }}>
                              <b>Latitude:</b> {selectedComplaint.incidentLocationLat}
                            </div>
                            <div style={{ marginBottom: 8 }}>
                              <b>Longitude:</b> {selectedComplaint.incidentLocationLong}
                            </div>
                            <div style={{ marginBottom: 8 }}>
                              <b>Witness ID:</b> {selectedComplaint.witnessId}
                            </div>
                            <div style={{ marginBottom: 8 }}>
                              <b>Assigned To:</b> {selectedComplaint.assignedToId}
                            </div>
                            
                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
      <ToastContainer />
    </>
  );
};

// Table header and cell styles
const thStyle = {
  padding: "  .75rem 0.9rem", // Increased padding
  color: "#1976d2",
  fontWeight: 800,
  fontSize: "1.08rem", // Larger font
  borderBottom: "2px solid #1976d2",
  textAlign: "left",
  background: "#e3f0fc"
};

const tdStyle = {
  padding: "0.65rem 0.9rem", // Increased padding
  color: "#222",
  fontWeight: 500,
  fontSize: "1.03rem", // Slightly larger font
  verticalAlign: "top",
  background: "#fff",
  wordBreak: "break-word"
};

export default ComplaintWithId;