export default function Pagination({ page, pages, total, onChange }) {
  return (
    <div className="pager">
      <span>{total} record{total === 1 ? '' : 's'}</span>
      <div>
        <button className="ghost" disabled={page <= 1} onClick={() => onChange(page - 1)}>Previous</button>
        <span className="pg">Page {page} of {pages}</span>
        <button className="ghost" disabled={page >= pages} onClick={() => onChange(page + 1)}>Next</button>
      </div>
    </div>
  );
}
