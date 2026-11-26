import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import api, { errMsg } from "../api";
import { DEPARTMENTS } from "./constants";

const ReadSpecificStudent = () => {
  const [student, setStudent] = useState();
  const [error, setError] = useState("");
  const params = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    api
      .get(`/student/${params.id}`)
      .then((r) => setStudent(r.data.result))
      .catch((e) => setError(errMsg(e)));
  }, [params.id]);

  const handleDelete = async () => {
    if (!window.confirm("Delete this student? This cannot be undone.")) return;
    try {
      await api.delete(`/student/${params.id}`);
      navigate("/student/read");
    } catch (e) {
      setError(errMsg(e));
    }
  };

  if (error) return <div className="alert">{error}</div>;
  if (!student) return <p className="muted">Loading student…</p>;

  const rows = [
    ["Matric number", student.matricNo],
    ["Email", student.email],
    ["Phone", student.phone],
    ["Gender", student.gender],
    ["Date of birth", student.dob ? new Date(student.dob).toLocaleDateString() : ""],
    ["Home address", student.address],
    ["Department", DEPARTMENTS[student.department]],
    ["Level", student.level],
    ["Status", student.status],
    ["Guardian name", student.guardianName],
    ["Guardian phone", student.guardianPhone],
    ["Registered on", new Date(student.createdAt).toLocaleDateString()],
  ];

  return (
    <>
      <div className="page-head">
        <h2>{student.firstName} {student.lastName}</h2>
        <div className="head-actions">
          <Link to="/student/read" className="ghost btn">Back to list</Link>
          <Link to={`/student/update/${student._id}`} className="primary">Update</Link>
          <button className="ghost danger-btn" onClick={handleDelete}>Delete</button>
        </div>
      </div>
      <dl className="card details">
        {rows.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value || "—"}</dd>
          </div>
        ))}
      </dl>
    </>
  );
};

export default ReadSpecificStudent;
