import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { errMsg } from '../api';
import AuthShell from './AuthShell';
import Field from './Field';

export default function Signup() {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    if (form.password !== form.confirm) return setError('Passwords do not match');
    setBusy(true);
    try {
      await signup({ name: form.name, email: form.email, password: form.password });
      navigate('/');
    } catch (err) {
      setError(errMsg(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <AuthShell title="Create your account" sub="Set up an admin account to get started.">
      <form onSubmit={submit}>
        {error && <div className="alert">{error}</div>}
        <Field label="Full name"><input required value={form.name} onChange={set('name')} /></Field>
        <Field label="Email"><input type="email" required value={form.email} onChange={set('email')} /></Field>
        <Field label="Password"><input type="password" required minLength={6} value={form.password} onChange={set('password')} /></Field>
        <Field label="Confirm password"><input type="password" required value={form.confirm} onChange={set('confirm')} /></Field>
        <button className="primary block" disabled={busy}>{busy ? 'Creating…' : 'Sign up'}</button>
      </form>
      <p className="swap">Already registered? <Link to="/login">Log in</Link></p>
    </AuthShell>
  );
}
