import React, { useState, useRef, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import { FaShieldAlt } from "react-icons/fa";

export default function LawEnforcementRegister() {
    const [data, setData] = useState({
        policeStationName: "",
        policeStationEmail: "",
        policeStationContactNo: "",
        sho: "",
        address: "",
        password: ""
    });
    const [error, setError] = useState("");
    const cardRef = useRef(null);
    const navigate = useNavigate();

    // For input focus effect
    const [focus, setFocus] = useState({
        policeStationName: false,
        policeStationEmail: false,
        policeStationContactNo: false,
        sho: false,
        address: false,
        password: false
    });

    useEffect(() => {
        if (cardRef.current) {
            cardRef.current.style.transform = "scale(1) rotateY(0deg)";
            cardRef.current.style.opacity = "1";
        }
    }, []);

    const handleChange = (e) => {
        setData({
            ...data,
            [e.target.name]: e.target.value
        });
        setError("");
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const url = "http://localhost:9090/api/lawEnforcement/register";
            await axios.post(url, data, {
                headers: {
                    'Content-Type': 'application/json'
                }
            });
            toast.success("Registration Successful", {
                position: "bottom-right",
                autoClose: 1000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: false,
                draggable: false,
                progress: undefined,
                theme: "dark",
            });
            setTimeout(() => navigate("/lawEnforcementLogin"), 1000);
        } catch (error) {
            toast.error("Registration failed. Please check your details.", {
                position: "bottom-right",
                autoClose: 1000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: false,
                draggable: false,
                progress: undefined,
                theme: "dark",
            });
            setError("Registration failed. Please check your details.");
        }
    };

    // --- Improved Split Design ---
    const bgStyle = {
        minHeight: "100vh",
        background: "linear-gradient(90deg,rgb(255, 255, 255), #1976d2 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "Poppins, Segoe UI, Arial, sans-serif",
    };

    const containerStyle = {
        display: "flex",
        alignItems: "stretch",
        justifyContent: "center",
        // width: "80%",
        // maxWidth: 1050,
        // minHeight: 500,
        boxShadow: "0 4px 32px #23252622",
        borderRadius: "1.3rem",
        overflow: "hidden",
        // background: "#fff",
    };

    const infoStyle = {
        background: "linear-gradient(135deg, #232526 80%, #1976d2 100%)",
        color: "#fff",
        minWidth: 320,
        maxWidth: 370,
        width: "38%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "flex-start",
        padding: "2.7rem 2.2rem",
        borderRadius: "1.3rem 0 0 1.3rem",
        position: "relative",
        boxShadow: "2px 0 0 0 #fff",
        zIndex: 1
    };

    const greetingStyle = {
        fontWeight: 900,
        fontSize: "1.7rem",
        marginBottom: "1.1rem",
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

    const titleStyle = {
        fontWeight: 900,
        fontSize: "1.6rem",
        textAlign: "center",
        paddingBottom : "2rem",
        color: "#222",
        marginBottom: "0.2rem",
    };

    const formGrid = {
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "1.2rem 2.2rem",
        width: "100%",
        marginBottom: "1.2rem"
    };

    const labelStyle = {
        color: "#1976d2",
        fontWeight: 600,
        fontSize: "1rem",
        marginBottom: "0.2rem",
        alignSelf: "flex-start"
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
        transition: "border 0.2s, box-shadow 0.2s, background 0.3s"
    };

    const inputFocusStyle = {
        border: "1.2px solid #1976d2",
        background: "#e3f0fc",
        boxShadow: "0 2px 8px #1976d222"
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

    // Button hover effect
    function handleBtnHover(e) {
        e.currentTarget.style.transform = "scale(1.04)";
        e.currentTarget.style.boxShadow = "0 4px 24px #1976d244";
        e.currentTarget.style.background = "#155fa0";
    }
    function handleBtnLeave(e) {
        e.currentTarget.style.transform = "scale(1)";
        e.currentTarget.style.boxShadow = buttonStyle.boxShadow;
        e.currentTarget.style.background = buttonStyle.background;
    }
    function handleAltBtnHover(e) {
        e.currentTarget.style.transform = "scale(1.04)";
        e.currentTarget.style.boxShadow = "0 4px 24px #23252644";
        e.currentTarget.style.background = "#e3f0fc";
    }
    function handleAltBtnLeave(e) {
        e.currentTarget.style.transform = "scale(1)";
        e.currentTarget.style.boxShadow = buttonAltStyle.boxShadow;
        e.currentTarget.style.background = buttonAltStyle.background;
    }

    return (
        <div style={bgStyle}>
            <div style={containerStyle}>
                <div style={infoStyle}>
                    <div style={greetingStyle}>
                        <FaShieldAlt size={28} />
                        Welcome, Officer
                    </div>
                    <div style={aboutStyle}>
                        <b>Police Incident Management System</b> enables you to register your police station, manage incidents, and collaborate with your team.
                    </div>
                    <div style={quoteStyle}>
                        "Service. Integrity. Vigilance."
                    </div>
                </div>
                <form
                    ref={cardRef}
                    style={cardStyle}
                    onSubmit={handleSubmit}
                    autoComplete="off"
                >
                    <div style={titleStyle}>Law Enforcement Register</div>
                    {error && <div style={errorStyle}>{error}</div>}
                    <div style={formGrid}>
                        <div>
                            <div style={labelStyle}>Police Station Name</div>
                            <input
                                type="text"
                                name="policeStationName"
                                style={focus.policeStationName ? { ...inputStyle, ...inputFocusStyle } : inputStyle}
                                onFocus={() => setFocus(f => ({ ...f, policeStationName: true }))}
                                onBlur={() => setFocus(f => ({ ...f, policeStationName: false }))}
                                onChange={handleChange}
                                value={data.policeStationName}
                                required
                            />
                        </div>
                        <div>
                            <div style={labelStyle}>Police Station Email</div>
                            <input
                                type="email"
                                name="policeStationEmail"
                                style={focus.policeStationEmail ? { ...inputStyle, ...inputFocusStyle } : inputStyle}
                                onFocus={() => setFocus(f => ({ ...f, policeStationEmail: true }))}
                                onBlur={() => setFocus(f => ({ ...f, policeStationEmail: false }))}
                                onChange={handleChange}
                                value={data.policeStationEmail}
                                required
                            />
                        </div>
                        <div>
                            <div style={labelStyle}>Phone Number</div>
                            <input
                                type="number"
                                name="policeStationContactNo"
                                style={focus.policeStationContactNo ? { ...inputStyle, ...inputFocusStyle } : inputStyle}
                                onFocus={() => setFocus(f => ({ ...f, policeStationContactNo: true }))}
                                onBlur={() => setFocus(f => ({ ...f, policeStationContactNo: false }))}
                                onChange={handleChange}
                                value={data.policeStationContactNo}
                                required
                            />
                        </div>
                        <div>
                            <div style={labelStyle}>SHO</div>
                            <input
                                type="text"
                                name="sho"
                                style={focus.sho ? { ...inputStyle, ...inputFocusStyle } : inputStyle}
                                onFocus={() => setFocus(f => ({ ...f, sho: true }))}
                                onBlur={() => setFocus(f => ({ ...f, sho: false }))}
                                onChange={handleChange}
                                value={data.sho}
                                required
                            />
                        </div>
                        <div>
                            <div style={labelStyle}>Address</div>
                            <input
                                type="text"
                                name="address"
                                style={focus.address ? { ...inputStyle, ...inputFocusStyle } : inputStyle}
                                onFocus={() => setFocus(f => ({ ...f, address: true }))}
                                onBlur={() => setFocus(f => ({ ...f, address: false }))}
                                onChange={handleChange}
                                value={data.address}
                                required
                            />
                        </div>
                        <div>
                            <div style={labelStyle}>Password</div>
                            <input
                                type="password"
                                name="password"
                                style={focus.password ? { ...inputStyle, ...inputFocusStyle } : inputStyle}
                                onFocus={() => setFocus(f => ({ ...f, password: true }))}
                                onBlur={() => setFocus(f => ({ ...f, password: false }))}
                                onChange={handleChange}
                                value={data.password}
                                required
                            />
                        </div>
                    </div>
                    <button
                        type="submit"
                        style={buttonStyle}
                        onMouseEnter={handleBtnHover}
                        onMouseLeave={handleBtnLeave}
                    >
                        Register
                    </button>
                    <button
                        type="button"
                        style={buttonAltStyle}
                        onClick={() => navigate("/lawEnforcementLogin")}
                        onMouseEnter={handleAltBtnHover}
                        onMouseLeave={handleAltBtnLeave}
                    >
                        Go to Login
                    </button>
                </form>
            </div>
            <ToastContainer />
        </div>
    );
}


// "policeStationName": "2",
//     "policeStationEmail": "2",
//         "policeStationContactNo": 2,
//             "sho": "2",
//                 "address": "2",
//                     "password": "2"