import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import api, { errMsg } from "../api";
import AuthShell from "./AuthShell";
import Field from "./Field";

const ResetPassword = () => {
  const { token } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({ password: "", confirm: "" });
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    if (form.password !== form.confirm) return setError("Passwords do not match");
    setBusy(true);
    try {
      await api.post(`/auth/reset-password/${token}`, { password: form.password });
      setDone(true);
      setTimeout(() => navigate("/login"), 1800);
    } catch (err) {
      setError(errMsg(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <AuthShell title="Choose a new password" sub="Use at least 6 characters.">
      {done ? (
        <div className="ok">Password reset. Taking you to log in…</div>
      ) : (
        <form onSubmit={submit}>
          {error && <div className="alert">{error}</div>}
          <Field label="New password">
            <input type="password" required minLength={6} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
          </Field>
          <Field label="Confirm new password">
            <input type="password" required value={form.confirm} onChange={(e) => setForm({ ...form, confirm: e.target.value })} />
          </Field>
          <button className="primary block" disabled={busy}>{busy ? "Saving…" : "Reset password"}</button>
        </form>
      )}
      <p className="swap"><Link to="/login">Back to log in</Link></p>
    </AuthShell>
  );
};

export default ResetPassword;
