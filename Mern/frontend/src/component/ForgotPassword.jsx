import { useState } from "react";
import { Link } from "react-router-dom";
import api, { errMsg } from "../api";
import AuthShell from "./AuthShell";
import Field from "./Field";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setBusy(true);
    try {
      const { data } = await api.post("/auth/forgot-password", { email });
      setMessage(data.message);
    } catch (err) {
      setError(errMsg(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <AuthShell title="Forgot your password?" sub="Enter your email and we will send you a link to choose a new one.">
      <form onSubmit={submit}>
        {error && <div className="alert">{error}</div>}
        {message && <div className="ok">{message}</div>}
        <Field label="Email">
          <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
        </Field>
        <button className="primary block" disabled={busy}>{busy ? "Sending…" : "Send reset link"}</button>
      </form>
      <p className="swap"><Link to="/login">Back to log in</Link></p>
    </AuthShell>
  );
};

export default ForgotPassword;
