import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

// --- Styles ---
const layout = {
  minHeight: "100vh",
  background: "linear-gradient(120deg, #e3f0fc 0%, #f7fafd 100%)",
  fontFamily: "Segoe UI, Arial, sans-serif"
};
const headerStyle = {
  width: "100%",
  height: 60,
  background: "linear-gradient(90deg, #174ea6 60%, #43a047 100%)",
  color: "#fff",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  padding: "0 2rem",
  position: "fixed",
  top: 0,
  left: 0,
  zIndex: 200,
  boxShadow: "0 2px 8px #174ea633"
};
const mainArea = {
  display: "flex",
  justifyContent: "center",
  alignItems: "flex-start",
  width: "100%",
  minHeight: "100vh",
  paddingTop: 80,
  gap: 32
};
const mapPanel = {
  flex: 1,
  minWidth: 350,
  maxWidth: 500,
  height: 480,
  background: "#fff",
  borderRadius: 16,
  boxShadow: "0 4px 24px #174ea622",
  border: "1.5px solid #e0e0e0",
  display: "flex",
  flexDirection: "column",
  overflow: "hidden",
  marginRight: 0
};
const detailsPanel = {
  flex: "0 0 550px",
  // minWidth: 440 ,
  // maxWidth: 600,
  background: "#fff",
  borderRadius: 16,
  boxShadow: "0 4px 24px #174ea622",
  border: "1.5px solid #e0e0e0",
  padding: "1.5rem 1.5rem 1rem 1.5rem",
  display: "flex",
  flexDirection: "column",
  gap: 16,
  alignSelf: "center"
};
const sectionTitle = {
  fontWeight: 800,
  color: "#174ea6",
  fontSize: "1.25rem",
  marginBottom: 10,
  letterSpacing: "0.5px",
  textTransform: "uppercase"
};
const infoGrid = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: "18px 32px",
  marginBottom: 18
};
const infoLabel = {
  color: "#888",
  fontWeight: 600,
  fontSize: "1.01rem",
  marginBottom: 2
};
const infoValue = {
  color: "#174ea6",
  fontWeight: 700,
  fontSize: "1.08rem",
  marginBottom: 2,
  wordBreak: "break-all"
};
const statusBadgeStyle = (status) => ({
  display: "inline-block",
  padding: "4px 18px",
  borderRadius: 16,
  fontWeight: 700,
  fontSize: "1rem",
  letterSpacing: 0.5,
  background:
    status === "Rejected"
      ? "#ffeaea"
      : status === "Solved"
      ? "#e8f5e9"
      : status === "In-Progress"
      ? "#e3eafc"
      : "#fff8e1",
  color:
    status === "Rejected"
      ? "#d32f2f"
      : status === "Solved"
      ? "#388e3c"
      : status === "In-Progress"
      ? "#174ea6"
      : "#b8860b",
  border:
    status === "Rejected"
      ? "1.5px solid #d32f2f"
      : status === "Solved"
      ? "1.5px solid #43a047"
      : status === "In-Progress"
      ? "1.5px solid #174ea6"
      : "1.5px solid #b8860b",
  marginTop: 4,
  marginBottom: 4,
});
const statusSelect = (status) => ({
  padding: "7px 14px",
  borderRadius: "18px",
  border: `2px solid ${
    status === "Pending"
      ? "#ffe082"
      : status === "Solved"
      ? "#42a5f5"
      : status === "Rejected"
      ? "#ef5350"
      : status === "In-Progress"
      ? "#5c6bc0"
      : "#bdbdbd"
  }`,
  fontWeight: 700,
  fontSize: "0.97rem",
  color:
    status === "Rejected"
      ? "#c62828"
      : status === "Solved"
      ? "#1565c0"
      : status === "In-Progress"
      ? "#283593"
      : "#b8860b",
  outline: "none",
  marginTop: 0,
  marginBottom: 0,
  cursor: "pointer",
  minWidth: 120,
  boxShadow: "0 1px 3px #174ea611",
  appearance: "none",
  textAlign: "center"
});
const saveBtnStyle = {
  background: "#43a047",
  color: "#fff",
  border: "none",
  borderRadius: "7px",
  padding: "7px 18px",
  fontWeight: 600,
  fontSize: "0.97rem",
  cursor: "pointer",
  marginLeft: 8,
  boxShadow: "0 1px 3px #43a04722",
  transition: "background 0.2s, box-shadow 0.2s"
};
const divider = {
  borderTop: "1.5px solid #e0e0e0",
  margin: "20px 0"
};
const tabBar = {
  display: "flex",
  gap: 0,
  borderBottom: "2px solid #e0e0e0",
  margin: "0 0 18px 0"
};
const tabBtn = (active) => ({
  flex: 1,
  padding: "10px 0",
  background: "none",
  border: "none",
  borderBottom: active ? "2px solid #174ea6" : "2px solid transparent",
  color: active ? "#174ea6" : "#888",
  fontWeight: 700,
  fontSize: "1rem",
  cursor: "pointer",
  transition: "color 0.2s, border-bottom 0.2s"
});
const noteListStyle = {
  marginBottom: 8,
  maxHeight: 120,
  overflowY: "auto"
};
const noteItemStyle = {
  background: "#f4f6fb",
  borderRadius: 7,
  padding: "6px 8px",
  marginBottom: 6,
  fontSize: "0.95rem",
  color: "#222",
  boxShadow: "0 1px 3px #1a237e11"
};
const noteMetaStyle = {
  fontSize: "0.87rem",
  color: "#888",
  marginTop: 2
};
const noteInputStyle = {
  width: "100%",
  minHeight: 32,
  borderRadius: 5,
  border: "1px solid #b0bec5",
  padding: "5px 8px",
  fontSize: "0.95rem",
  marginBottom: 5,
  resize: "vertical",
  outline: "none"
};
const addNoteBtnStyle = {
  background: "#174ea6",
  color: "#fff",
  border: "none",
  borderRadius: "5px",
  padding: "5px 14px",
  fontWeight: 600,
  fontSize: "0.95rem",
  cursor: "pointer",
  boxShadow: "0 1px 3px #174ea622",
  transition: "background 0.2s, box-shadow 0.2s",
  marginTop: 4
};
const actionBtn = {
  background: "#1976d2",
  color: "#fff",
  border: "none",
  borderRadius: "7px",
  padding: "7px 18px",
  fontWeight: 600,
  fontSize: "1rem",
  cursor: "pointer",
  boxShadow: "0 1px 3px #1976d222",
  transition: "background 0.2s, box-shadow 0.2s",
};
const actionBtnAlt = {
  ...actionBtn,
  background: "#8e24aa",
};

const GetDetailedComplaint = () => {
  const { uuid } = useParams();
  const [complaint, setComplaint] = useState(null);
  const [address, setAddress] = useState("");
  const [editStatus, setEditStatus] = useState("");
  const [statusLoading, setStatusLoading] = useState(false);
  const [statusMsg, setStatusMsg] = useState("");
  const [notes, setNotes] = useState([]);
  const [newNote, setNewNote] = useState("");
  const [noteLoading, setNoteLoading] = useState(false);
  const [noteMsg, setNoteMsg] = useState("");
  const [tab, setTab] = useState("details");
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchComplaint() {
      try {
        const res = await axios.get(`http://localhost:9090/api/complaints/${uuid}`, {
          withCredentials: true
        });
        setComplaint(res.data);
        setEditStatus(res.data.status);

        // Fetch address if lat/lng present
        if (res.data.incidentLocationLat && res.data.incidentLocationLong) {
          const addrRes = await axios.get(
            `https://nominatim.openstreetmap.org/reverse`,
            {
              params: {
                lat: res.data.incidentLocationLat,
                lon: res.data.incidentLocationLong,
                format: "json"
              }
            }
          );
          setAddress(addrRes.data.display_name);
        }
      } catch (err) {
        setComplaint(null);
      }
    }
    async function fetchNotes() {
      try {
        const res = await axios.get(`http://localhost:9090/api/complaints/${uuid}/notes`, {
          withCredentials: true
        });
        setNotes(res.data || []);
      } catch (err) {
        setNotes([]);
      }
    }
    fetchComplaint();
    fetchNotes();
  }, [uuid]);

  const handleStatusChange = (e) => {
    setEditStatus(e.target.value);
    setStatusMsg("");
  };

  const handleStatusSave = async () => {
    setStatusLoading(true);
    setStatusMsg("");
    try {
      await axios.put(
        `http://localhost:9090/api/complaints/${uuid}/status`,
        { status: editStatus },
        { withCredentials: true }
      );
      setComplaint((prev) => ({ ...prev, status: editStatus }));
      setStatusMsg("Status updated successfully.");
    } catch (err) {
      setStatusMsg("Failed to update status.");
    }
    setStatusLoading(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("law_token");
    window.location.reload();
  };

  // --- Notes handlers ---
  const handleAddNote = async () => {
    if (!newNote.trim()) return;
    setNoteLoading(true);
    setNoteMsg("");
    try {
      const res = await axios.post(
        `http://localhost:9090/api/complaints/${uuid}/notes`,
        { note: newNote },
        { withCredentials: true }
      );
      setNotes((prev) => [
        ...(Array.isArray(prev) ? prev : []),
        res.data // assuming API returns the new note object
      ]);
      setNewNote("");
      setNoteMsg("Note added.");
    } catch (err) {
      setNoteMsg("Failed to add note.");
    }
    setNoteLoading(false);
  };

  if (complaint === null) {
    return (
      <div style={layout}>
        <div style={{ textAlign: "center", margin: "auto", color: "#888", fontSize: "1.2rem" }}>
          Loading or complaint not found.
        </div>
      </div>
    );
  }

  return (
    <div style={layout}>
      {/* Header */}
      <div style={headerStyle}>
        <button
          onClick={() => navigate(-1)}
          style={{
            background: "rgba(255,255,255,0.13)",
            border: "none",
            color: "#fff",
            fontWeight: 700,
            fontSize: "1rem",
            borderRadius: 7,
            padding: "6px 14px",
            cursor: "pointer",
            boxShadow: "0 1px 3px #174ea622",
            marginRight: 10,
            transition: "background 0.2s",
          }}
          onMouseOver={e => e.currentTarget.style.background = "#174ea6"}
          onMouseOut={e => e.currentTarget.style.background = "rgba(255,255,255,0.13)"}
        >
          &larr; Back
        </button>
        <span style={{ fontWeight: 700, fontSize: "1.25rem", letterSpacing: 0.5 }}>
          Police Complaint Management
        </span>
        <button
          onClick={handleLogout}
          style={{
            background: "#fff",
            color: "#d32f2f",
            border: "none",
            borderRadius: 7,
            padding: "6px 18px",
            fontWeight: 700,
            fontSize: "1rem",
            cursor: "pointer",
            boxShadow: "0 1px 4px #d32f2f22",
            transition: "background 0.18s"
          }}
          onMouseOver={e => e.currentTarget.style.background = "#ffeaea"}
          onMouseOut={e => e.currentTarget.style.background = "#fff"}
        >
          Log Out
        </button>
      </div>

      {/* Main Area */}
      <div style={mainArea}>
        {/* Left Side: Map + Document */}
        <div style={{ display: "flex", flexDirection: "column", flex: 1, minWidth: 350, maxWidth: 500, gap: 18 }}>
          {/* Map Panel */}
          <div style={mapPanel}>
            <div style={{
              fontWeight: 700,
              color: "#1976d2",
              fontSize: "1.08rem",
              padding: "1rem 1.2rem 0.5rem 1.2rem",
              borderBottom: "1px solid #e0e0e0",
              background: "#f7fafd"
            }}>
              Incident Location
            </div>
            {complaint.incidentLocationLat && complaint.incidentLocationLong ? (
              <iframe
                title="Complaint Location"
                width="100%"
                height="100%"
                frameBorder="0"
                style={{ border: 0, flex: 1, minHeight: 350 }}
                src={`https://www.google.com/maps?q=${complaint.incidentLocationLat},${complaint.incidentLocationLong}&z=16&output=embed`}
                allowFullScreen
              />
            ) : (
              <div style={{ padding: 24, color: "#888" }}>No location data available.</div>
            )}

            <div style={{
              padding: "0.7rem 1.2rem",
              background: "#f7fafd",
              borderTop: "1px solid #e0e0e0",
              fontSize: "0.97rem",
              color: "#555"
            }}>
              <b>Address:</b>
              <div style={{ color: "#174ea6", fontWeight: 600, marginTop: 2 }}>
                {address || "N/A"}
              </div>
            </div>
          </div>

          {/* Document Preview Card */}
          {complaint.supportingDocument && (
            <div
              style={{
                background: "#f7fafd",
                border: "1.5px solid #e0e0e0",
                borderRadius: 12,
                boxShadow: "0 2px 8px #174ea611",
                padding: "1rem",
                textAlign: "center",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 8,
              }}
            >
              <div style={{ fontWeight: 700, color: "#1976d2", marginBottom: 8, fontSize: "1.08rem" }}>
                Document Preview
              </div>
              <img
                src={`http://localhost:9090/api/complaints/${complaint.uuid}/download`}
                alt="Supporting Document"
                style={{
                  maxWidth: "100%",
                  maxHeight: 180,
                  borderRadius: 8,
                  border: "1px solid #e0e0e0",
                  background: "#fff",
                  objectFit: "contain",
                }}
                onError={e => { e.target.style.display = "none"; }}
              />
              <a
                href={`http://localhost:9090/api/complaints/${complaint.uuid}/download`}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  marginTop: 8,
                  color: "#1976d2",
                  textDecoration: "underline",
                  fontWeight: 600,
                  fontSize: "0.97rem"
                }}
                download
              >
                Download Document
              </a>
            </div>
          )}
        </div>

        {/* Right Side: Details */}
        <div style={{
          ...detailsPanel,
          background: "linear-gradient(120deg, #f7fafd 80%, #e3f0fc 100%)",
          boxShadow: "0 6px 32px #174ea622",
          border: "none",
          borderTop: "4px solid #1976d2",
          padding: "2.2rem 2.2rem 1.5rem 2.2rem",
          position: "relative"
        }}>
          <div style={{
            width: "100%",
            textAlign: "center",
            marginBottom: 18,
            paddingBottom: 10,
            borderBottom: "2px solid #e0e0e0"
          }}>
            <span style={{
              fontWeight: 900,
              fontSize: "1.7rem",
              color: "#174ea6",
              letterSpacing: 0
            }}>
              Complaint Details
            </span>
          </div>
          <div style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "28px 38px",
            marginBottom: 28,
            alignItems: "center",
            background: "#f4f8fd",
            borderRadius: 12,
            padding: "18px 18px 10px 18px",
            boxShadow: "0 2px 8px #174ea611"
          }}>
            <div>
              <div style={{ ...infoLabel, fontSize: "1.08rem" }}>
                Complaint ID
              </div>
              <div style={infoValue}>
                {complaint.complaintId
                  ? `INC${complaint.complaintId.toString().padStart(8, "0")}`
                  : complaint.uuid
                    ? `INC${complaint.uuid.toString().padStart(8, "0")}`
                    : "N/A"}
              </div>
            </div>
            <div>
              <div style={{ ...infoLabel, fontSize: "1.08rem" }}>
                Created
              </div>
              <div style={infoValue}>{complaint.createdAt ? new Date(complaint.createdAt).toLocaleString() : "N/A"}</div>
            </div>
            <div>
              <div style={{ ...infoLabel, fontSize: "1.08rem" }}>
                Status
              </div>
              <span style={statusBadgeStyle(complaint.status)}>{complaint.status}</span>
            </div>
            <div>
              <div style={{ ...infoLabel, fontSize: "1.08rem" }}>
                Assigned To
              </div>
              <div
                style={{
                  ...infoValue,
                  transition: "background 0.2s",
                  borderRadius: 5,
                  padding: "2px 6px"
                }}
                onMouseOver={e => e.currentTarget.style.background = "#e3f0fc"}
                onMouseOut={e => e.currentTarget.style.background = "transparent"}
              >
                {complaint.assignedToId || "N/A"}
              </div>
            </div>
          </div>
          <div style={divider}></div>
          <div style={{
            fontWeight: 800,
            color: "#1976d2",
            fontSize: "1.22rem",
            marginBottom: 8,
            textAlign : "center"
            // letterSpacing: "0.5px"
          }}>
            {complaint.title || "Complaint"}
          </div>
          <div style={{
            color: "#444",
            fontSize: "1.09rem",
            marginBottom: 16,
            background: "#f7fafd",
            borderRadius: 8,
            padding: "12px 16px",
            boxShadow: "0 1px 4px #174ea611"
          }}>
            {complaint.description || "N/A"}
          </div>
        <div style={divider}></div>
          {/* Forward Action Buttons */}
          <div style={{ margin: "0px 0 0 0" }}>
            <div style={{
              fontWeight: 600,
              color: "#1976d2",
              fontSize: "1.07rem",
              marginBottom: 8,
              textAlign: "center",
              letterSpacing: 0
            }}>
              Forward Complaint To
            </div>
            <div style={{ display: "flex", gap: 10, justifyContent: "center" }}>
              <button
                style={actionBtn}
                onClick={() => alert("Forwarded to QRT!")}
              >
                QRT
              </button>
              <button
                style={actionBtnAlt}
                onClick={() => alert("Forwarded to Cyber Cell!")}
              >
                Cyber Cell
              </button>
            </div>
          </div>
          <div style={divider}></div>
          {/* Status Edit */}
          <div
            style={{
              background: "#f7fafd",
              border: "1.5px solid #e0e0e0",
              borderRadius: 10,
              padding: "16px 18px",
              marginBottom: 18,
              display: "flex",
              alignItems: "center",
              gap: 16,
              boxShadow: "0 1px 6px #174ea611",
              flexWrap: "wrap",
              justifyContent: "center"
            }}
          >
            <div style={{ minWidth: 120, flex: 1 }}>
              <div style={{ fontWeight: 600, color: "#1976d2", marginBottom: 6, fontSize: "1.01rem" }}>
                Update Status
              </div>
              <select
                value={editStatus}
                onChange={handleStatusChange}
                style={statusSelect(editStatus)}
                disabled={statusLoading}
              >
                <option value="Pending" style={{ color: "#b8860b" }}>Pending</option>
                <option value="In-Progress" style={{ color: "#1a237e" }}>In-Progress</option>
                <option value="Solved" style={{ color: "#1565c0" }}>Solved</option>
                <option value="Rejected" style={{ color: "#c62828" }}>Rejected</option>
              </select>
            </div>
            <button
              style={{
                ...saveBtnStyle,
                display: "flex",
                alignItems: "center",
                gap: 6,
                marginLeft: 0,
                marginTop: 22
              }}
              onClick={handleStatusSave}
              disabled={statusLoading || editStatus === complaint.status}
            >
              {/* <span role="img" aria-label="save">💾</span> */}
              {statusLoading ? "Saving..." : "Save Status"}
            </button>
            {statusMsg && (
              <span style={{
                marginLeft: 8,
                color: statusMsg.includes("success") ? "#43a047" : "#e53935",
                fontWeight: 500,
                fontSize: "0.97rem",
                flexBasis: "100%",
                textAlign: "center"
              }}>
                {statusMsg}
              </span>
            )}
          </div>
          <div style={divider}></div>
          {/* Tabs */}
          <div style={tabBar}>
            <button
              style={tabBtn(tab === "details")}
              onClick={() => setTab("details")}
            >
              Details
            </button>
            <button
              style={tabBtn(tab === "notes")}
              onClick={() => setTab("notes")}
            >
              Notes
            </button>
          </div>
          {/* Tab Content */}
          {tab === "details" && (
            <div>
              <div style={{ color: "#888", fontSize: "0.99rem", marginTop: 10 }}>
                <b>Last Updated:</b> {complaint.updatedAt ? new Date(complaint.updatedAt).toLocaleString() : "N/A"}
              </div>
            </div>
          )}
          {tab === "notes" && (
            <div>
              <div style={{
                fontWeight: 700,
                fontSize: "1.09rem",
                color: "#1976d2",
                marginBottom: 10,
                letterSpacing: "0.5px"
              }}>
                Notes
              </div>
              <div style={noteListStyle}>
                {notes.length === 0 && (
                  <div style={{ color: "#888", fontSize: "0.97rem", marginBottom: 7 }}>
                    No notes yet.
                  </div>
                )}
                {notes.map((note, idx) => (
                  <div key={note.id || idx} style={noteItemStyle}>
                    {note.note}
                    <div style={noteMetaStyle}>
                      {note.author ? <b>{note.author}</b> : "User"} &middot;{" "}
                      {note.createdAt
                        ? new Date(note.createdAt).toLocaleString()
                        : ""}
                    </div>
                  </div>
                ))}
              </div>
              <textarea
                style={noteInputStyle}
                placeholder="Add a note..."
                value={newNote}
                onChange={e => setNewNote(e.target.value)}
                disabled={noteLoading}
              />
              <button
                style={addNoteBtnStyle}
                onClick={handleAddNote}
                disabled={noteLoading || !newNote.trim()}
              >
                {noteLoading ? "Adding..." : "Add Note"}
              </button>
              {noteMsg && (
                <div style={{
                  marginTop: 6,
                  color: noteMsg.includes("added") ? "#43a047" : "#e53935",
                  fontWeight: 500,
                  fontSize: "0.97rem"
                }}>
                  {noteMsg}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default GetDetailedComplaint;