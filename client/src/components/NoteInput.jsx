// This component only cares about collecting input and telling its parent
// (App.jsx) when the user wants to generate a summary. It doesn't know
// anything about the API — that separation makes it easy to test and reuse.

export default function NoteInput({
  title,
  onTitleChange,
  notesText,
  onNotesChange,
  onGenerate,
  isGenerating,
}) {
  return (
    <div className="card">
      <h2 className="card__title">1. Paste your meeting notes</h2>

      <div className="field">
        <label htmlFor="title">Meeting title</label>
        <input
          id="title"
          type="text"
          placeholder="e.g. Q3 Marketing Sync"
          value={title}
          onChange={(e) => onTitleChange(e.target.value)}
        />
      </div>

      <div className="field">
        <label htmlFor="notes">Notes or transcript</label>
        <textarea
          id="notes"
          placeholder="Paste raw meeting notes or a transcript here..."
          value={notesText}
          onChange={(e) => onNotesChange(e.target.value)}
        />
      </div>

      <button
        className="btn btn--primary"
        onClick={onGenerate}
        disabled={isGenerating || !notesText.trim()}
      >
        {isGenerating ? 'Generating…' : 'Generate summary'}
      </button>
    </div>
  );
}
