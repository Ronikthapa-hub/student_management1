import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api, { errMsg } from '../api';
import Field from './Field';
import { DEPARTMENTS } from './constants';

const empty = {
  firstName: '', lastName: '', matricNo: '', email: '', phone: '', gender: 'Male', dob: '', address: '',
  department: 'ENG', level: 100, guardianName: '', guardianPhone: '', status: 'Active',
};

export default function StudentForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState(empty);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  useEffect(() => {
    if (!id) return;
    api.get(`/student/${id}`)
      .then((r) => { const s = r.data.result; setForm({ ...empty, ...s, dob: s.dob ? s.dob.slice(0, 10) : '' }); })
      .catch((e) => setError(errMsg(e)));
  }, [id]);

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      const body = { ...form, level: Number(form.level) };
      ['_id', '__v', 'createdAt', 'updatedAt', 'createdBy'].forEach((k) => delete body[k]);
      if (!body.dob) delete body.dob;
      id ? await api.patch(`/student/${id}`, body) : await api.post('/student', body);
      navigate('/student/read');
    } catch (err) {
      setError(errMsg(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <div className="page-head"><h2>{id ? 'Edit student' : 'Add student'}</h2></div>
      <form className="card form" onSubmit={submit}>
        {error && <div className="alert">{error}</div>}

        <fieldset>
          <legend>Personal details</legend>
          <div className="grid2">
            <Field label="First name"><input required value={form.firstName} onChange={set('firstName')} /></Field>
            <Field label="Last name"><input required value={form.lastName} onChange={set('lastName')} /></Field>
            <Field label="Email"><input type="email" required value={form.email} onChange={set('email')} /></Field>
            <Field label="Phone"><input value={form.phone} onChange={set('phone')} /></Field>
            <Field label="Gender">
              <select value={form.gender} onChange={set('gender')}>{['Male', 'Female', 'Other'].map((g) => <option key={g}>{g}</option>)}</select>
            </Field>
            <Field label="Date of birth"><input type="date" value={form.dob} onChange={set('dob')} /></Field>
          </div>
          <Field label="Home address"><input value={form.address} onChange={set('address')} /></Field>
        </fieldset>

        <fieldset>
          <legend>Academic details</legend>
          <div className="grid2">
            <Field label="Matric number"><input required value={form.matricNo} onChange={set('matricNo')} /></Field>
            <Field label="Status">
              <select value={form.status} onChange={set('status')}>{['Active', 'Inactive', 'Graduated'].map((s) => <option key={s}>{s}</option>)}</select>
            </Field>
            <Field label="Department">
              <select value={form.department} onChange={set('department')}>
                {Object.entries(DEPARTMENTS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
              </select>
            </Field>
            <Field label="Level">
              <select value={form.level} onChange={set('level')}>{[100, 200, 300, 400, 500].map((l) => <option key={l} value={l}>{l}</option>)}</select>
            </Field>
          </div>
        </fieldset>

        <fieldset>
          <legend>Guardian</legend>
          <div className="grid2">
            <Field label="Guardian name"><input value={form.guardianName} onChange={set('guardianName')} /></Field>
            <Field label="Guardian phone"><input value={form.guardianPhone} onChange={set('guardianPhone')} /></Field>
          </div>
        </fieldset>

        <div className="form-actions">
          <button type="button" className="ghost" onClick={() => navigate('/student/read')}>Cancel</button>
          <button className="primary" disabled={busy}>{busy ? 'Saving…' : id ? 'Save changes' : 'Add student'}</button>
        </div>
      </form>
    </>
  );
}
