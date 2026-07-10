import { useState, useEffect } from 'react';

function copyToClipboard(text) {
  navigator.clipboard.writeText(text);
}

export default function SummaryDetail({ summary, onClose, onSave, onDelete }) {
  const [title, setTitle] = useState(summary.title);
  const [summaryText, setSummaryText] = useState(summary.summary);
  const [actionItemsText, setActionItemsText] = useState(summary.actionItems.join('\n'));
  const [decisionsText, setDecisionsText] = useState(summary.decisions.join('\n'));
  const [isSaving, setIsSaving] = useState(false);

  // If the user clicks a different saved summary while this one is open,
  // reset the form fields to match it.
  useEffect(() => {
    setTitle(summary.title);
    setSummaryText(summary.summary);
    setActionItemsText(summary.actionItems.join('\n'));
    setDecisionsText(summary.decisions.join('\n'));
  }, [summary]);

  const handleSave = async () => {
    setIsSaving(true);
    await onSave(summary.id, {
      title,
      summary: summaryText,
      actionItems: actionItemsText.split('\n').map((s) => s.trim()).filter(Boolean),
      decisions: decisionsText.split('\n').map((s) => s.trim()).filter(Boolean),
    });
    setIsSaving(false);
  };

  const fullText = `SUMMARY\n${summaryText}\n\nDECISIONS\n${decisionsText}\n\nACTION ITEMS\n${actionItemsText}`;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal__header">
          <input
            className="modal__title-input"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <button className="modal__close" onClick={onClose} aria-label="Close">
            ×
          </button>
        </div>

        <div className="field">
          <label>Summary</label>
          <textarea
            className="editable"
            value={summaryText}
            onChange={(e) => setSummaryText(e.target.value)}
          />
        </div>

        <div className="field">
          <label>Decisions (one per line)</label>
          <textarea
            className="editable"
            value={decisionsText}
            onChange={(e) => setDecisionsText(e.target.value)}
          />
        </div>

        <div className="field">
          <label>Action items (one per line)</label>
          <textarea
            className="editable"
            value={actionItemsText}
            onChange={(e) => setActionItemsText(e.target.value)}
          />
        </div>

        <div className="modal__footer">
          <button className="btn btn--danger btn--small" onClick={() => onDelete(summary.id)}>
            Delete
          </button>
          <div style={{ display: 'flex', gap: '10px' }}>
            <button className="btn btn--secondary btn--small" onClick={() => copyToClipboard(fullText)}>
              Copy all
            </button>
            <button className="btn btn--primary btn--small" onClick={handleSave} disabled={isSaving}>
              {isSaving ? 'Saving…' : 'Save changes'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
