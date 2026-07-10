function copyToClipboard(text) {
  navigator.clipboard.writeText(text);
}

export default function SummaryResult({ result, onSave, isSaving, justSaved }) {
  if (!result) return null;

  const { summary, actionItems, decisions } = result;

  const fullText = [
    'SUMMARY',
    summary,
    '',
    'DECISIONS',
    ...(decisions.length ? decisions.map((d) => `- ${d}`) : ['(none)']),
    '',
    'ACTION ITEMS',
    ...(actionItems.length ? actionItems.map((a) => `- ${a}`) : ['(none)']),
  ].join('\n');

  return (
    <div className="card">
      <h2 className="card__title">2. Review the result</h2>

      <div className="result-section">
        <div className="result-section__label">Summary</div>
        <p>{summary}</p>
      </div>

      <div className="result-section">
        <div className="result-section__label result-section__label--decisions">
          Decisions
        </div>
        {decisions.length ? (
          <ul className="marker-list marker-list--decisions">
            {decisions.map((d, i) => (
              <li key={i}>
                <span className="marker marker--dot" />
                <span>{d}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p style={{ color: 'var(--ink-muted)' }}>No decisions identified.</p>
        )}
      </div>

      <div className="result-section">
        <div className="result-section__label result-section__label--actions">
          Action items
        </div>
        {actionItems.length ? (
          <ul className="marker-list marker-list--actions">
            {actionItems.map((a, i) => (
              <li key={i}>
                <span className="marker marker--square" />
                <span>{a}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p style={{ color: 'var(--ink-muted)' }}>No action items identified.</p>
        )}
      </div>

      <div className="result-actions">
        <button className="btn btn--secondary btn--small" onClick={() => copyToClipboard(summary)}>
          Copy summary
        </button>
        <button
          className="btn btn--secondary btn--small"
          onClick={() => copyToClipboard(actionItems.map((a) => `- ${a}`).join('\n'))}
          disabled={!actionItems.length}
        >
          Copy action items
        </button>
        <button className="btn btn--secondary btn--small" onClick={() => copyToClipboard(fullText)}>
          Copy all
        </button>
        <button className="btn btn--primary btn--small" onClick={onSave} disabled={isSaving} style={{ marginLeft: 'auto' }}>
          {isSaving ? 'Saving…' : justSaved ? 'Saved ✓' : 'Save summary'}
        </button>
      </div>
    </div>
  );
}
