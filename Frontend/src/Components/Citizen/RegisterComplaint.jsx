import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom'
import CitizenNavbar from './CitizenNavbar';
import LocationPicker from "./LocationPicker";

export const RegisterComplaint = () => {
  const navigate = useNavigate();
  const [data, setData] = useState({
    title: "",
    description: "",
    supportingDocument: "",
    incidentLocationLat: "",
    incidentLocationLong: "",
    status: "Pending",
    witnessId: "",
    assignedToId: ""
  });

  const [file, setFile] = useState(null);
  const [locationMode, setLocationMode] = useState("auto"); // "auto" or "manual"
  const [showMap, setShowMap] = useState(false);
  const [location, setLocation] = useState(null);

  useEffect(() => {
    const uuid = localStorage.getItem('UUID');
    setData(prev => ({
      ...prev,
      witnessId: uuid || ""
    }));

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setData(prev => ({
            ...prev,
            incidentLocationLat: position.coords.latitude,
            incidentLocationLong: position.coords.longitude
          }));
        },
        () => {}
      );
    }
  }, []);

  const handleChange = (e) => {
    setData({
      ...data,
      [e.target.name]: e.target.value
    });
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    setFile(selectedFile);
    setData({
      ...data,
      supportingDocument: selectedFile ? selectedFile.name : ""
    });
  };

  // Upload file to backend and get the URL
  const uploadFileAndGetUrl = async (file) => {
    const formData = new FormData();
    formData.append("file", file);
    // Adjust the upload endpoint as per your Spring Boot backend
    const response = await axios.post("http://localhost:9090/api/upload", formData, {
      headers: { "Content-Type": "multipart/form-data" },
      withCredentials : "true"
    });
    return response.data.url; // e.g., "/media/filename.pdf"
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      let supportingDocumentUrl = "";
      if (file) {
        supportingDocumentUrl = await uploadFileAndGetUrl(file);

      }

      const url = "http://localhost:9090/api/complaints";
      const complaintPayload = {
        ...data,
        supportingDocument: supportingDocumentUrl,
        witnessId: data.witnessId ? Number(data.witnessId) : undefined,
        assignedToId: data.assignedToId ? Number(data.assignedToId) : undefined,
        incidentLocationLat: Number(data.incidentLocationLat),
        incidentLocationLong: Number(data.incidentLocationLong)
      };



      await axios.post(url, complaintPayload, {
        headers: { "Content-Type": "application/json" },
        withCredentials: true
      });

      alert("Complaint registered successfully!");
      setData({
        title: "",
        description: "",
        supportingDocument: "",
        incidentLocationLat: "",
        incidentLocationLong: "",
        status: "Pending",
        witnessId: localStorage.getItem('UUID') || "",
        assignedToId: ""
      });
      setFile(null);
      navigate("/citizenDashboard");
    } catch (error) {
      alert("Error registering complaint: " + (error.response?.data || error.message));
    }
  };

  // Add this function to handle map click (for demo, you can use a prompt or a real map picker)
  const handleMapClick = (e) => {
    // For a real map, get lat/lng from click event
    // For demo, just prompt user
    const lat = prompt("Enter latitude:");
    const lng = prompt("Enter longitude:");
    if (lat && lng) {
      setData(prev => ({
        ...prev,
        incidentLocationLat: lat,
        incidentLocationLong: lng
      }));
      setShowMap(false);
    }
  };

  return (
    <>
      <CitizenNavbar />
      <div
        style={{
          minHeight: "100vh",
          background: "linear-gradient(135deg, #e3f0ff 0%, #fafbfc 100%)",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <header
          style={{
            width: "100%",
            background: "linear-gradient(90deg, #1976d2 60%, #42a5f5 100%)",
            color: "#fff",
            padding: "32px 0 18px 0",
            textAlign: "center",
            fontWeight: 800,
            fontSize: "2.1rem",
            boxShadow: "0 2px 8px #1976d222",
            borderBottomLeftRadius: 30,
            borderBottomRightRadius: 30,
          }}
        >
          <span>Register a New Complaint</span>
          <div style={{ fontSize: "1.1rem", fontWeight: 400, marginTop: 6 }}>
            Help us serve you better by reporting your issue.
          </div>
        </header>
        <main
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <form
            onSubmit={handleSubmit}
            style={{
              background: "#fff",
              borderRadius: "18px",
              boxShadow: "0 6px 32px 0 rgba(25, 118, 210, 0.13)",
              padding: "40px 38px 36px 38px",
              width: "100%",
              maxWidth: "70%",
              display: "flex",
              flexDirection: "column",
              gap: "22px",
              position: "relative",
              margin: "32px 0",
            }}
            encType={file ? "multipart/form-data" : undefined}
          >
            <h2
              style={{
                color: "#1976d2",
                fontWeight: 700,
                fontSize: "1.35rem",
                marginBottom: "6px",
                textAlign: "center",
              }}
            >
              Complaint Details
            </h2>
            {/* Single column for mobile, two columns for desktop */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr",
                gap: 18,
              }}
            >
              <label style={{ fontWeight: 600, color: "#222", fontSize: "1rem" }}>
                Title
                <input
                  required
                  type="text"
                  name="title"
                  value={data.title}
                  onChange={handleChange}
                  style={{
                    padding: "11px",
                    borderRadius: "7px",
                    border: "1.5px solid #d1e3f7",
                    fontSize: "1.05rem",
                    background: "#f8fbff",
                    marginTop: 4,
                    outline: "none",
                    transition: "border 0.2s",
                    width: "100%",
                  }}
                  placeholder="Complaint title"
                />
              </label>
              <label style={{ fontWeight: 600, color: "#222", fontSize: "1rem" }}>
                Description
                <textarea
                  required
                  name="description"
                  value={data.description}
                  onChange={handleChange}
                  style={{
                    padding: "11px",
                    borderRadius: "7px",
                    border: "1.5px solid #d1e3f7",
                    fontSize: "1.05rem",
                    background: "#f8fbff",
                    marginTop: 4,
                    minHeight: 80,
                    resize: "vertical",
                    outline: "none",
                    transition: "border 0.2s",
                    width: "100%",
                  }}
                  placeholder="Describe your complaint"
                />
              </label>
              <label style={{ fontWeight: 600, color: "#222", fontSize: "1rem" }}>
                Supporting Document
                <input
                  type="file"
                  name="supportingDocument"
                  onChange={handleFileChange}
                  style={{
                    marginTop: 6,
                    padding: "7px 0",
                    border: "none",
                    background: "none",
                    fontSize: "1rem",
                    color: "#1976d2",
                    cursor: "pointer",
                  }}
                  accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                />
                {file && (
                  <span
                    style={{
                      fontSize: "0.97rem",
                      color: "#1976d2",
                      marginTop: 2,
                      display: "block",
                    }}
                  >
                    {file.name}
                  </span>
                )}
              </label>
            </div>
            {/* Responsive grid for pairs */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 18,
              }}
            >
              <label style={{ fontWeight: 500, color: "#444", fontSize: "0.97rem" }}>
                Witness ID
                <input
                  type="text"
                  name="witnessId"
                  value={data.witnessId}
                  readOnly
                  style={{
                    padding: "8px",
                    borderRadius: "5px",
                    border: "1px solid #e0e0e0",
                    fontSize: "0.97rem",
                    background: "#f5f5f5",
                    color: "#888",
                    marginTop: 2,
                    width: "100%",
                  }}
                />
              </label>
              <label style={{ fontWeight: 500, color: "#444", fontSize: "0.97rem" }}>
                Assigned To ID
                <input
                  type="number"
                  name="assignedToId"
                  value={data.assignedToId}
                  onChange={handleChange}
                  style={{
                    padding: "8px",
                    borderRadius: "5px",
                    border: "1px solid #e0e0e0",
                    fontSize: "0.97rem",
                    background: "#fafbfc",
                    marginTop: 2,
                    width: "100%",
                  }}
                  placeholder="(Optional)"
                />
              </label>
              {/* <label style={{ fontWeight: 500, color: "#444", fontSize: "0.97rem" }}>
                Latitude
                <input
                  type="number"
                  name="incidentLocationLat"
                  value={data.incidentLocationLat}
                  readOnly
                  style={{
                    padding: "8px",
                    borderRadius: "5px",
                    border: "1px solid #e0e0e0",
                    fontSize: "0.97rem",
                    background: "#f5f5f5",
                    color: "#888",
                    marginTop: 2,
                    width: "100%",
                  }}
                />
              </label>
              <label style={{ fontWeight: 500, color: "#444", fontSize: "0.97rem" }}>
                Longitude
                <input
                  type="number"
                  name="incidentLocationLong"
                  value={data.incidentLocationLong}
                  readOnly
                  style={{
                    padding: "8px",
                    borderRadius: "5px",
                    border: "1px solid #e0e0e0",
                    fontSize: "0.97rem",
                    background: "#f5f5f5",
                    color: "#888",
                    marginTop: 2,
                    width: "100%",
                  }}
                />
              </label> */}
              <div style={{
                background: "#f8fbff",
                borderRadius: 8,
                padding: "18px 16px",
                marginBottom: 8,
                border: "1.5px solid #d1e3f7"
              }}>
                <div style={{ fontWeight: 600, color: "#1976d2", marginBottom: 8 }}>
                  Incident Location
                </div>
                <div style={{ display: "flex", gap: 18, flexWrap: "wrap", alignItems: "center" }}>
                  <label style={{ display: "flex", alignItems: "center", gap: 6, fontWeight: 500 }}>
                    <input
                      type="radio"
                      checked={locationMode === "auto"}
                      onChange={() => {
                        setLocationMode("auto");
                        if (navigator.geolocation) {
                          navigator.geolocation.getCurrentPosition(
                            (position) => {
                              setData(prev => ({
                                ...prev,
                                incidentLocationLat: position.coords.latitude,
                                incidentLocationLong: position.coords.longitude
                              }));
                            }
                          );
                        }
                      }}
                    />
                    Use My Current Location
                  </label>
                  <label style={{ display: "flex", alignItems: "center", gap: 6, fontWeight: 500 }}>
                    <input
                      type="radio"
                      checked={locationMode === "manual"}
                      onChange={() => setLocationMode("manual")}
                    />
                    Set Location on Map
                  </label>
                  {locationMode === "manual" && (
                    <button
                      type="button"
                      style={{
                        background: "#1976d2",
                        color: "#fff",
                        border: "none",
                        borderRadius: "5px",
                        padding: "6px 18px",
                        fontWeight: 600,
                        fontSize: "0.97rem",
                        cursor: "pointer",
                        marginLeft: 8
                      }}
                      onClick={() => setShowMap(true)}
                    >
                      Pick on Map
                    </button>
                  )}
                </div>
                <div style={{ marginTop: 12, display: "flex", gap: 18 }}>
                  <div>
                    <span style={{ fontWeight: 500, color: "#444", fontSize: "0.97rem" }}>Latitude:</span>
                    <input
                      type="number"
                      name="incidentLocationLat"
                      value={data.incidentLocationLat}
                      readOnly
                      style={{
                        padding: "8px",
                        borderRadius: "5px",
                        border: "1px solid #e0e0e0",
                        fontSize: "0.97rem",
                        background: "#f5f5f5",
                        color: "#888",
                        marginTop: 2,
                        width: 120,
                      }}
                    />
                  </div>
                  <div>
                    <span style={{ fontWeight: 500, color: "#444", fontSize: "0.97rem" }}>Longitude:</span>
                    <input
                      type="number"
                      name="incidentLocationLong"
                      value={data.incidentLocationLong}
                      readOnly
                      style={{
                        padding: "8px",
                        borderRadius: "5px",
                        border: "1px solid #e0e0e0",
                        fontSize: "0.97rem",
                        background: "#f5f5f5",
                        color: "#888",
                        marginTop: 2,
                        width: 120,
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
            <div style={{ marginTop: 2 }}>
              <label style={{ fontWeight: 500, color: "#444", fontSize: "0.97rem" }}>
                Status
                <input
                  type="text"
                  name="status"
                  value={data.status}
                  readOnly
                  style={{
                    padding: "8px",
                    borderRadius: "5px",
                    border: "1px solid #e0e0e0",
                    fontSize: "0.97rem",
                    background: "#f5f5f5",
                    color: "#888",
                    marginTop: 2,
                    width: "100%",
                  }}
                />
              </label>
            </div>
            <div
              style={{
                display: "flex",
                gap: 18,
                justifyContent: "center",
                marginTop: 16,
                flexWrap: "wrap",
              }}
            >
              <button
                type="submit"
                style={{
                  background: "linear-gradient(90deg, #1976d2 70%, #42a5f5 100%)",
                  color: "#fff",
                  border: "none",
                  borderRadius: "7px",
                  padding: "13px 38px",
                  fontWeight: 700,
                  fontSize: "1.07rem",
                  cursor: "pointer",
                  boxShadow: "0 2px 8px #1976d222",
                  letterSpacing: "0.5px",
                  transition: "background 0.2s",
                }}
              >
                Submit
              </button>
              <button
                type="button"
                style={{
                  background: "#f5f5f5",
                  color: "#1976d2",
                  border: "1.5px solid #1976d2",
                  borderRadius: "7px",
                  padding: "13px 30px",
                  fontWeight: 600,
                  fontSize: "1.07rem",
                  cursor: "pointer",
                  transition: "background 0.2s, color 0.2s",
                }}
                onClick={() => navigate("/citizenDashboard")}
              >
                Go to Dashboard
              </button>
            </div>
            {/* Responsive styles */}
            <style>
              {`
                @media (max-width: 700px) {
                  form {
                    padding: 18px 6vw 18px 6vw !important;
                    max-width: 98vw !important;
                  }
                  form > div[style*="grid-template-columns: 1fr 1fr"] {
                    grid-template-columns: 1fr !important;
                  }
                }
              `}
            </style>
          </form>
        </main>
        <footer
          style={{
            width: "100%",
            background: "#fff",
            color: "#888",
            textAlign: "center",
            padding: "16px 0 10px 0",
            fontSize: "1.02rem",
            borderTop: "1px solid #e0e0e0",
            marginTop: "auto",
            boxShadow: "0 -1px 8px #1976d211",
          }}
        >
          © {new Date().getFullYear()} Citizen Complaint Portal
        </footer>
      </div>
      {/* Modal for picking location on map */}
      {showMap && (
        <div
          style={{
            position: "fixed",
            top: 0, left: 0, right: 0, bottom: 0,
            background: "rgba(0,0,0,0.35)",
            zIndex: 1000,
            display: "flex",
            alignItems: "center",
            justifyContent: "center"
          }}
          onClick={() => setShowMap(false)} // <-- Close on overlay click
        >
          <div
            style={{
              background: "#fff",
              borderRadius: 12,
              padding: 24,
              minWidth: 340,
              minHeight: 380,
              boxShadow: "0 4px 32px #1976d233",
              position: "relative"
            }}
            onClick={e => e.stopPropagation()} // <-- Prevent closing when clicking inside modal
          >
            <div style={{ fontWeight: 700, color: "#1976d2", marginBottom: 12 }}>
              Pick Location on Map
            </div>
            <LocationPicker
              initialPosition={
                data.incidentLocationLat && data.incidentLocationLong
                  ? [Number(data.incidentLocationLat), Number(data.incidentLocationLong)]
                  : null
              }
              onLocationSelect={coords => {
                setData(prev => ({
                  ...prev,
                  incidentLocationLat: coords.lat,
                  incidentLocationLong: coords.lng
                }));
                // setShowMap(false); // keep the map open until Save/Cancel
              }}
            />
            <div style={{ marginTop: 18, display: "flex", gap: 12 }}>
              <button
                type="button"
                style={{
                  background: "#f5f5f5",
                  color: "#1976d2",
                  border: "1.5px solid #1976d2",
                  borderRadius: "5px",
                  padding: "7px 18px",
                  fontWeight: 600,
                  fontSize: "0.97rem",
                  cursor: "pointer"
                }}
                onClick={() => setShowMap(false)}
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default RegisterComplaint;
