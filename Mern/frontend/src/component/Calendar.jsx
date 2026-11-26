import { useState } from 'react';

const days = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];

export default function Calendar() {
  const today = new Date();
  const [view, setView] = useState(new Date(today.getFullYear(), today.getMonth(), 1));

  const y = view.getFullYear();
  const m = view.getMonth();
  const offset = (new Date(y, m, 1).getDay() + 6) % 7;
  const count = new Date(y, m + 1, 0).getDate();
  const cells = [...Array(offset).fill(null), ...Array.from({ length: count }, (_, i) => i + 1)];
  const isToday = (d) => d === today.getDate() && m === today.getMonth() && y === today.getFullYear();

  return (
    <section className="calendar">
      <div className="cal-head">
        <span>{view.toLocaleString('default', { month: 'long', year: 'numeric' })}</span>
        <div>
          <button onClick={() => setView(new Date(y, m - 1, 1))} aria-label="Previous month">‹</button>
          <button onClick={() => setView(new Date(y, m + 1, 1))} aria-label="Next month">›</button>
        </div>
      </div>
      <div className="cal-grid">
        {days.map((d) => <span key={d} className="dow">{d}</span>)}
        {cells.map((d, i) => (
          <span key={i} className={isToday(d) ? 'today' : ''}>{d}</span>
        ))}
      </div>
    </section>
  );
}
