import { useCallback, useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import api, { errMsg } from '../api';
import Pagination from './Pagination';
import { DEPARTMENTS } from './constants';

export default function Lecturers() {
  const [params, setParams] = useSearchParams();
  const [data, setData] = useState({ items: [], total: 0, page: 1, pages: 1 });
  const [search, setSearch] = useState(params.get('search') || '');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const page = parseInt(params.get('page')) || 1;
  const department = params.get('department') || '';
  const status = params.get('status') || '';
  const q = params.get('search') || '';

  const update = (patch) => {
    const next = new URLSearchParams(params);
    Object.entries({ page: 1, ...patch }).forEach(([k, v]) => (v ? next.set(k, v) : next.delete(k)));
    setParams(next);
  };

  const load = useCallback(() => {
    setLoading(true);
    api.get('/lecturer', { params: { page, department, status, search: q, limit: 10 } })
      .then((r) => { setData({ items: r.data.result, ...r.data.meta }); setError(''); })
      .catch((e) => setError(errMsg(e)))
      .finally(() => setLoading(false));
  }, [page, department, status, q]);

  useEffect(load, [load]);

  const remove = async (l) => {
    if (!window.confirm(`Delete ${l.name}? This cannot be undone.`)) return;
    try {
      await api.delete(`/lecturer/${l._id}`);
      load();
    } catch (e) {
      setError(errMsg(e));
    }
  };

  return (
    <>
      <div className="page-head">
        <h2>Lecturers</h2>
        <Link to="/lecturer/create" className="primary">Add lecturer</Link>
      </div>

      <div className="filters">
        <form onSubmit={(e) => { e.preventDefault(); update({ search }); }}>
          <input placeholder="Search by name, staff ID or email" value={search} onChange={(e) => setSearch(e.target.value)} />
        </form>
        <select value={department} onChange={(e) => update({ department: e.target.value })}>
          <option value="">All departments</option>
          {Object.entries(DEPARTMENTS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </select>
        <select value={status} onChange={(e) => update({ status: e.target.value })}>
          <option value="">Any status</option>
          {['Active', 'On leave', 'Retired'].map((s) => <option key={s}>{s}</option>)}
        </select>
      </div>

      {error && <div className="alert">{error}</div>}

      <div className="table-wrap">
        <table>
          <thead><tr><th>Name</th><th>Staff ID</th><th>Department</th><th>Status</th><th></th></tr></thead>
          <tbody>
            {data.items.map((l) => (
              <tr key={l._id}>
                <td><b>{l.title} {l.name}</b><small>{l.email}</small></td>
                <td>{l.staffId}</td>
                <td>{DEPARTMENTS[l.department]}</td>
                <td><span className={`pill ${l.status.replace(' ', '').toLowerCase()}`}>{l.status}</span></td>
                <td className="row-actions">
                  <Link to={`/lecturer/update/${l._id}`}>Update</Link>
                  <button className="link danger" onClick={() => remove(l)}>Delete</button>
                </td>
              </tr>
            ))}
            {!loading && data.items.length === 0 && (
              <tr><td colSpan="5" className="empty">No lecturers found. <Link to="/lecturer/create">Add the first lecturer</Link>.</td></tr>
            )}
          </tbody>
        </table>
      </div>
      <Pagination page={data.page} pages={data.pages} total={data.total} onChange={(p) => update({ page: p })} />
    </>
  );
}
