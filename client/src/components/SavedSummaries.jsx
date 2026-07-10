function formatDate(iso) {
  return new Date(iso).toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export default function SavedSummaries({ summaries, onSelect }) {
  return (
    <div className="card">
      <h2 className="card__title">Saved summaries</h2>

      {summaries.length === 0 ? (
        <p className="empty-state">
          Nothing saved yet. Generate a summary and click "Save summary" to see it here.
        </p>
      ) : (
        <div className="saved-list">
          {summaries.map((s) => (
            <div className="saved-item" key={s.id} onClick={() => onSelect(s.id)}>
              <p className="saved-item__title">{s.title}</p>
              <p className="saved-item__date">{formatDate(s.createdAt)}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
