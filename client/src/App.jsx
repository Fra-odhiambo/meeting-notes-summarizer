import { useState, useEffect } from 'react';
import Header from './components/Header.jsx';
import NoteInput from './components/NoteInput.jsx';
import SummaryResult from './components/SummaryResult.jsx';
import SavedSummaries from './components/SavedSummaries.jsx';
import SummaryDetail from './components/SummaryDetail.jsx';
import * as api from './api.js';

export default function App() {
  // ---- Input state ----
  const [title, setTitle] = useState('');
  const [notesText, setNotesText] = useState('');

  // ---- Generation state ----
  const [result, setResult] = useState(null); // { summary, actionItems, decisions }
  const [isGenerating, setIsGenerating] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [justSaved, setJustSaved] = useState(false);
  const [error, setError] = useState('');

  // ---- Saved summaries state ----
  const [savedSummaries, setSavedSummaries] = useState([]);
  const [selectedId, setSelectedId] = useState(null);

  // Load saved summaries once, when the app first mounts.
  useEffect(() => {
    refreshSavedSummaries();
  }, []);

  async function refreshSavedSummaries() {
    try {
      const data = await api.listSummaries();
      setSavedSummaries(data);
    } catch (err) {
      console.error(err);
    }
  }

  async function handleGenerate() {
    setError('');
    setIsGenerating(true);
    setResult(null);
    setJustSaved(false);
    try {
      const generated = await api.generateSummary(notesText);
      setResult(generated);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsGenerating(false);
    }
  }

  async function handleSaveResult() {
    if (!result) return;
    setIsSaving(true);
    try {
      await api.createSummary({
        title: title.trim() || 'Untitled meeting',
        notesText,
        summary: result.summary,
        actionItems: result.actionItems,
        decisions: result.decisions,
      });
      setJustSaved(true);
      await refreshSavedSummaries();
    } catch (err) {
      setError(err.message);
    } finally {
      setIsSaving(false);
    }
  }

  async function handleUpdateSummary(id, updates) {
    try {
      await api.updateSummary(id, updates);
      await refreshSavedSummaries();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDeleteSummary(id) {
    const confirmed = window.confirm('Delete this summary? This cannot be undone.');
    if (!confirmed) return;
    try {
      await api.deleteSummary(id);
      setSelectedId(null);
      await refreshSavedSummaries();
    } catch (err) {
      setError(err.message);
    }
  }

  const selectedSummary = savedSummaries.find((s) => s.id === selectedId) || null;

  return (
    <div className="app">
      <Header />

      {error && <div className="error-banner">{error}</div>}

      <div className="layout">
        <div>
          <NoteInput
            title={title}
            onTitleChange={setTitle}
            notesText={notesText}
            onNotesChange={setNotesText}
            onGenerate={handleGenerate}
            isGenerating={isGenerating}
          />

          <SummaryResult
            result={result}
            onSave={handleSaveResult}
            isSaving={isSaving}
            justSaved={justSaved}
          />
        </div>

        <SavedSummaries summaries={savedSummaries} onSelect={setSelectedId} />
      </div>

      {selectedSummary && (
        <SummaryDetail
          summary={selectedSummary}
          onClose={() => setSelectedId(null)}
          onSave={handleUpdateSummary}
          onDelete={handleDeleteSummary}
        />
      )}
    </div>
  );
}
