import { useState } from 'react';
import api, { errMsg } from '../api';
import Field from './Field';

export default function ChangePassword() {
  const [form, setForm] = useState({ currentPassword: '', newPassword: '', confirm: '' });
  const [msg, setMsg] = useState(null);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    if (form.newPassword !== form.confirm) return setMsg({ bad: true, text: 'New passwords do not match' });
    try {
      await api.patch('/auth/change-password', { currentPassword: form.currentPassword, newPassword: form.newPassword });
      setMsg({ text: 'Password updated' });
      setForm({ currentPassword: '', newPassword: '', confirm: '' });
    } catch (err) {
      setMsg({ bad: true, text: errMsg(err) });
    }
  };

  return (
    <>
      <div className="page-head"><h2>Reset password</h2></div>
      <form className="card form narrow" onSubmit={submit}>
        {msg && <div className={msg.bad ? 'alert' : 'ok'}>{msg.text}</div>}
        <Field label="Current password"><input type="password" required value={form.currentPassword} onChange={set('currentPassword')} /></Field>
        <Field label="New password"><input type="password" required minLength={6} value={form.newPassword} onChange={set('newPassword')} /></Field>
        <Field label="Confirm new password"><input type="password" required value={form.confirm} onChange={set('confirm')} /></Field>
        <div className="form-actions"><button className="primary">Update password</button></div>
      </form>
    </>
  );
}
