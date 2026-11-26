export default function AuthShell({ title, sub, children }) {
  return (
    <div className="auth">
      <div className="auth-art">
        <h1>Student Management System</h1>
        <p>Register students, keep lecturer records, and see enrolment at a glance.</p>
      </div>
      <div className="auth-panel">
        <div className="auth-box">
          <h2>{title}</h2>
          <p className="sub">{sub}</p>
          {children}
        </div>
      </div>
    </div>
  );
}
