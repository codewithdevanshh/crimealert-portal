import { Link } from 'react-router-dom';

export default function AccountCard({ role, title, description, login, register, dashboard }) {
  const active = localStorage.getItem('portalRole') === role;
  return <section>
    <h2>{title}</h2>
    <p>{description}</p>
    <Link to={active ? dashboard : login}>{active ? 'Open dashboard' : title + ' sign in'}</Link>
    <Link to={register}>Create a demo account</Link>
  </section>;
}
