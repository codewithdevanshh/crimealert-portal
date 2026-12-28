import AccountCard from './Components/CitizenLawEnforcementBlocks';
import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate, Link, Outlet } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './session';
import './App.css';

const CitizenLogin = lazy(() => import('./Components/Citizen/CitizenLogin'));
const CitizenRegister = lazy(() => import('./Components/Citizen/CitizenRegister'));
const CitizenDashboard = lazy(() => import('./Components/Citizen/CitizenDashboard'));
const LawEnforcementLogin = lazy(() => import('./Components/LawEnforcement/LawEnforcementLogin'));
const LawEnforcementRegister = lazy(() => import('./Components/LawEnforcement/LawEnforcementRegister'));
const GetAllComplaints = lazy(() => import('./Components/LawEnforcement/GetAllComplaints'));
const Errorpage = lazy(() => import('./Components/ErrorPage'));
const ComplaintWithId = lazy(() => import('./Components/Citizen/ComplaintWithId'));
const RegisterComplaint = lazy(() => import('./Components/Citizen/RegisterComplaint'));
const GetDetailedComplaint = lazy(() => import('./Components/LawEnforcement/GetDetailedComplaint'));
const LawEnforcementDashboard = lazy(() => import('./Components/LawEnforcement/LawEnforcementDashboard'));

function Protected({ role, login }) {
  return localStorage.getItem('portalRole') === role ? <Outlet /> : <Navigate replace to={login} />;
}

function Home() {
  return <main className="portal">
    <div className="portal-content">
      <img src="/crimealert.svg" width="54" height="54" alt="" />
      <h1>CrimeAlert</h1>
      <p>File a sample complaint or review an existing case.</p>
      <div className="portal-grid">
        <AccountCard role="citizen" title="Citizen" login="/citizenLogin" register="/citizenRegister"
          dashboard="/citizenDashboard" description="Mark a location, attach a document and track your report." />
        <AccountCard role="officer" title="Reviewing officer" login="/lawEnforcementLogin"
          register="/lawEnforcementRegister" dashboard="/lawEnforcementDashboard"
          description="Find a report, review its details and update the case status." />
      </div>
      <p>Educational demo only. Use fictional data. Reports do not reach emergency services.</p>
    </div>
  </main>;
}

export default function App() {
  return <BrowserRouter>
    <ToastContainer position="bottom-right" autoClose={1500} />
    <Suspense fallback={<p role="status">Loading page…</p>}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/citizenLogin" element={<CitizenLogin />} />
        <Route path="/citizenRegister" element={<CitizenRegister />} />
        <Route path="/lawEnforcementRegister" element={<LawEnforcementRegister />} />
        <Route path="/lawEnforcementLogin" element={<LawEnforcementLogin />} />
        <Route element={<Protected role="citizen" login="/citizenLogin" />}>
          <Route path="/citizenDashboard" element={<CitizenDashboard />} />
          <Route path="/citizen/complaints" element={<ComplaintWithId />} />
          <Route path="/citizen/registerComplaint" element={<RegisterComplaint />} />
        </Route>
        <Route element={<Protected role="officer" login="/lawEnforcementLogin" />}>
          <Route path="/lawEnforcementDashboard" element={<LawEnforcementDashboard />} />
          <Route path="/lawEnforcementDashboard/allComplaints" element={<GetAllComplaints />} />
          <Route path="/getDetailedComplaint/:uuid" element={<GetDetailedComplaint />} />
        </Route>
        <Route path="*" element={<Errorpage />} />
      </Routes>
    </Suspense>
  </BrowserRouter>;
}
