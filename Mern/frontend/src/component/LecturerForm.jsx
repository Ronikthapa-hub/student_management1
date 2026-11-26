import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api, { errMsg } from '../api';
import Field from './Field';
import { DEPARTMENTS } from './constants';

const empty = { title: 'Dr', name: '', staffId: '', email: '', phone: '', department: 'ENG', status: 'Active' };

export default function LecturerForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState(empty);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  useEffect(() => {
    if (!id) return;
    api.get(`/lecturer/${id}`).then((r) => setForm({ ...empty, ...r.data.result })).catch((e) => setError(errMsg(e)));
  }, [id]);

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      const body = { ...form };
      ['_id', '__v', 'createdAt', 'updatedAt', 'createdBy'].forEach((k) => delete body[k]);
      id ? await api.patch(`/lecturer/${id}`, body) : await api.post('/lecturer', body);
      navigate('/lecturer/read');
    } catch (err) {
      setError(errMsg(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <div className="page-head"><h2>{id ? 'Edit lecturer' : 'Add lecturer'}</h2></div>
      <form className="card form" onSubmit={submit}>
        {error && <div className="alert">{error}</div>}
        <div className="grid2">
          <Field label="Title">
            <select value={form.title} onChange={set('title')}>{['Mr', 'Mrs', 'Ms', 'Dr', 'Prof'].map((t) => <option key={t}>{t}</option>)}</select>
          </Field>
          <Field label="Full name"><input required value={form.name} onChange={set('name')} /></Field>
          <Field label="Staff ID"><input required value={form.staffId} onChange={set('staffId')} /></Field>
          <Field label="Email"><input type="email" required value={form.email} onChange={set('email')} /></Field>
          <Field label="Phone"><input value={form.phone} onChange={set('phone')} /></Field>
          <Field label="Department">
            <select value={form.department} onChange={set('department')}>
              {Object.entries(DEPARTMENTS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
            </select>
          </Field>
          <Field label="Status">
            <select value={form.status} onChange={set('status')}>{['Active', 'On leave', 'Retired'].map((s) => <option key={s}>{s}</option>)}</select>
          </Field>
        </div>
        <div className="form-actions">
          <button type="button" className="ghost" onClick={() => navigate('/lecturer/read')}>Cancel</button>
          <button className="primary" disabled={busy}>{busy ? 'Saving…' : id ? 'Save changes' : 'Add lecturer'}</button>
        </div>
      </form>
    </>
  );
}
