import { useCallback, useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import api, { errMsg } from '../api';
import Pagination from './Pagination';

import { DEPARTMENTS } from './constants';

export default function Students() {
  const [params, setParams] = useSearchParams();
  const [data, setData] = useState({ items: [], total: 0, page: 1, pages: 1 });
  const [search, setSearch] = useState(params.get('search') || '');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const page = parseInt(params.get('page')) || 1;
  const level = params.get('level') || '';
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
    api
      .get('/student', { params: { page, level, department, status, search: q, limit: 10 } })
      .then((r) => { setData({ items: r.data.result, ...r.data.meta }); setError(''); })
      .catch((e) => setError(errMsg(e)))
      .finally(() => setLoading(false));
  }, [page, level, department, status, q]);

  useEffect(load, [load]);
  useEffect(() => setSearch(q), [q]);

  const remove = async (s) => {
    if (!window.confirm(`Delete ${s.firstName} ${s.lastName}? This cannot be undone.`)) return;
    try {
      await api.delete(`/student/${s._id}`);
      load();
    } catch (e) {
      setError(errMsg(e));
    }
  };

  return (
    <>
      <div className="page-head">
        <h2>Students</h2>
        <Link to="/student/create" className="primary">Add student</Link>
      </div>

      <div className="filters">
        <form onSubmit={(e) => { e.preventDefault(); update({ search }); }}>
          <input placeholder="Search by name, matric no or email" value={search} onChange={(e) => setSearch(e.target.value)} />
        </form>
        <select value={level} onChange={(e) => update({ level: e.target.value })}>
          <option value="">All levels</option>
          {[100, 200, 300, 400, 500].map((l) => <option key={l} value={l}>{l} level</option>)}
        </select>
        <select value={department} onChange={(e) => update({ department: e.target.value })}>
          <option value="">All departments</option>
          {Object.entries(DEPARTMENTS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </select>
        <select value={status} onChange={(e) => update({ status: e.target.value })}>
          <option value="">Any status</option>
          {['Active', 'Inactive', 'Graduated'].map((s) => <option key={s}>{s}</option>)}
        </select>
      </div>

      {error && <div className="alert">{error}</div>}

      <div className="table-wrap">
        <table>
          <thead>
            <tr><th>Name</th><th>Matric no.</th><th>Department</th><th>Level</th><th>Status</th><th></th></tr>
          </thead>
          <tbody>
            {data.items.map((s) => (
              <tr key={s._id}>
                <td><b>{s.firstName} {s.lastName}</b><small>{s.email}</small></td>
                <td>{s.matricNo}</td>
                <td>{DEPARTMENTS[s.department]}</td>
                <td>{s.level}</td>
                <td><span className={`pill ${s.status.toLowerCase()}`}>{s.status}</span></td>
                <td className="row-actions">
                  <Link to={`/student/readSpecific/${s._id}`}>View</Link>
                  <Link to={`/student/update/${s._id}`}>Update</Link>
                  <button className="link danger" onClick={() => remove(s)}>Delete</button>
                </td>
              </tr>
            ))}
            {!loading && data.items.length === 0 && (
              <tr><td colSpan="6" className="empty">No students found. <Link to="/student/create">Add the first student</Link>.</td></tr>
            )}
          </tbody>
        </table>
      </div>
      <Pagination page={data.page} pages={data.pages} total={data.total} onChange={(p) => update({ page: p })} />
    </>
  );
}
