import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { signOut } from '../../session';

export default function LawEnforcementDashboard() {
  const [counts, setCounts] = useState(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    axios.get('/api/complaints/summary', { signal: controller.signal, withCredentials: true })
      .then(({data}) => setCounts(data))
      .catch(error => { if (!axios.isCancel(error)) setFailed(true); });
    return () => controller.abort();
  }, []);
  return <main className="portal"><div className="portal-content">
    <h1>Case dashboard</h1>
    {failed ? <p role="alert">Unable to load totals. Refresh to retry.</p> : !counts ?
      <p role="status">Loading case totals…</p> :
      <div className="portal-grid">{Object.entries(counts).map(([label, count]) =>
        <section key={label}><h2>{count}</h2>{label}</section>)}</div>}
    <Link to="/lawEnforcementDashboard/allComplaints">Review complaints</Link>
    <button onClick={signOut}>Sign out</button>
  </div></main>;
}
