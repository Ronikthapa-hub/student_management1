import { useState } from 'react';

export default function RegChart({ data }) {
  const keys = Object.keys(data);
  const max = Math.max(1, ...Object.values(data));
  const [active, setActive] = useState(null);
  const top = active ?? keys.reduce((a, b) => (data[b] > data[a] ? b : a), keys[0]);

  return (
    <section className="card chart">
      <h3>Registration statistics</h3>
      <div className="bars">
        {keys.map((k) => (
          <button key={k} className={`bar-col ${k === top ? 'on' : ''}`} onClick={() => setActive(k)} onMouseEnter={() => setActive(k)}>
            <span className="tip">{data[k]}</span>
            <span className="bar" style={{ height: `${Math.max((data[k] / max) * 100, 6)}%` }} />
            <span className="lbl">{k}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
