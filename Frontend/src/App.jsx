import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import CitizenLogin from './Components/Citizen/CitizenLogin';
import CitizenRegister from './Components/Citizen/CitizenRegister';
import './App.css';

import CitizenDashboard from './Components/Citizen/CitizenDashboard'
import LawEnforcementLogin from './Components/LawEnforcement/LawEnforcementLogin';
import LawEnforcementRegister from './Components/LawEnforcement/LawEnforcementRegister';
import GetAllComplaints from './Components/LawEnforcement/GetAllComplaints';
import Errorpage from "./Components/ErrorPage";
import { CitizenBlock, LawEnforcementBlock, AdminBlock } from "./Components/CitizenLawEnforcementBlocks";
import ComplaintWithId from './Components/Citizen/ComplaintWithId';
import RegisterComplaint from './Components/Citizen/RegisterComplaint';
import GetDetailedComplaint from './Components/LawEnforcement/GetDetailedComplaint';
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import LawEnforcementDashboard from './Components/LawEnforcement/LawEnforcementDashboard';

function Home() {
  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100vw",
        // background: "linear-gradient(135deg, #e0eafc 0%, #cfdef3 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "space-evenly",
        padding: "1rem",
      }}
    >
      <h1
        style={{
          fontSize: "2.5rem",
          fontWeight: 800,
          color: "#1976d2",
          // marginBottom: "2.5rem",
          letterSpacing: 1,
          textShadow: "0 2px 8px #0001",
          // paddingBottom : 
        }}
      >
        Welcome to the Complaint Management Portal
      </h1>
      
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: "2.5rem",
          width: "100%",
          maxWidth: 900,
        }}
      >
        <CitizenBlock />
        <LawEnforcementBlock />
        <AdminBlock />
      </div>
    </div>
  );
}

function App() {
  const citizen = localStorage.getItem("citizen_token");
  const law = localStorage.getItem("law_token");



  return (
    <Router>
      <>
        <ToastContainer position="bottom-right" autoClose={1500} />
        <Routes>
          <Route path="/" exact element={<Home />} />
          {law && <Route path="lawEnforcementDashboard/allComplaints" exact element={<GetAllComplaints />} />}
          <Route path='lawEnforcementDashboard/allComplaints' exact element={<Navigate replace to="/lawEnforcementLogin" />} />
          <Route path="/lawEnforcementRegister" exact element={<LawEnforcementRegister />} />
          <Route path="/lawEnforcementLogin" exact element={<LawEnforcementLogin />} />
          <Route path="/lawEnforcementDashboard" exact element={<LawEnforcementDashboard />} />
          {citizen && <Route path="/citizenDashboard" exact element={<CitizenDashboard />} />}
          <Route path='/citizenDashboard' exact element={<Navigate replace to="/citizenLogin" />} />
          <Route path="/citizenLogin" exact element={<CitizenLogin />} />
          <Route path="/citizenRegister" exact element={<CitizenRegister />} />
          <Route path="/citizen/complaints" exact element={<ComplaintWithId />} />
          <Route path="/getDetailedComplaint/:uuid" exact element={<GetDetailedComplaint />} /> 
          <Route path="/citizen/RegisterComplaint" exact element={<RegisterComplaint />} />
          <Route path="/citizen/RegisterComplaint" exact element={<RegisterComplaint />} />

          <Route path="*" element={<Errorpage />} />
        </Routes>
      </>
    </Router>
  );
}

export default App;

