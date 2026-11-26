import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api, { errMsg } from '../api';
import RegChart from './RegChart';
import Calendar from './Calendar';

const studentActions = [
  { to: '/student/create', title: 'Add student', tone: 'lav', icon: 'M12 5v14M5 12h14' },
  { to: '/student/read', title: 'Student list', tone: 'blue', icon: 'M4 6h16M4 12h16M4 18h16' },
  { to: '/student/read?status=Inactive', title: 'Inactive students', tone: 'rose', icon: 'M6 6l12 12M18 6L6 18' },
  { to: '/change-password', title: 'Reset password', tone: 'sand', icon: 'M5 12a7 7 0 107-7M5 5v4h4' },
];
const lecturerActions = [
  { to: '/lecturer/create', title: 'Add lecturer', tone: 'mint', icon: 'M12 5v14M5 12h14' },
  { to: '/lecturer/read', title: 'Lecturers list', tone: 'peach', icon: 'M4 6h16M4 12h16M4 18h16' },
  { to: '/lecturer/read?status=On leave', title: 'On leave', tone: 'lav', icon: 'M12 7v5l3 2M12 21a9 9 0 100-18 9 9 0 000 18z' },
  { to: '/change-password', title: 'Reset password', tone: 'sand', icon: 'M5 12a7 7 0 107-7M5 5v4h4' },
];

function Action({ to, title, tone, icon }) {
  return (
    <Link to={to} className={`action ${tone}`}>
      <span className="ico">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={icon} /></svg>
      </span>
      {title}
    </Link>
  );
}

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/dashboard/stats').then((r) => setStats(r.data.result)).catch((e) => setError(errMsg(e)));
  }, []);

  if (error) return <div className="alert">{error}</div>;
  if (!stats) return <p className="muted">Loading dashboard…</p>;

  return (
    <>
      <section className="summary">
        {Object.entries(stats.levelCounts).map(([lvl, n]) => (
          <div key={lvl}><strong>{n}</strong><span>{lvl} level students</span></div>
        ))}
        <div><strong>{stats.totalLecturers}</strong><span>Total lecturers</span></div>
      </section>

      <div className="dash-grid">
        <div>
          <h3 className="qa-title"><b>Quick access:</b> Students</h3>
          <div className="actions">{studentActions.map((a) => <Action key={a.title} {...a} />)}</div>
          <h3 className="qa-title"><b>Quick access:</b> Lecturers</h3>
          <div className="actions">{lecturerActions.map((a) => <Action key={a.title} {...a} />)}</div>
        </div>
        <div className="side-col">
          <RegChart data={stats.departmentCounts} />
          <Calendar />
        </div>
      </div>
    </>
  );
}
