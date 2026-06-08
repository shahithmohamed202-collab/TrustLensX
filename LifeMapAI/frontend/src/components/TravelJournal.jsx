import { useEffect, useMemo, useState } from "react";
import { deleteJournalEntry, getTravelData, saveJournalEntry } from "../data/travelData";

export default function TravelJournal() {
  const [journalData, setJournalData] = useState(getTravelData().journalEntries || []);
  const [destination, setDestination] = useState("");
  const [notes, setNotes] = useState("");
  const [mood, setMood] = useState("Inspired");
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    setJournalData(getTravelData().journalEntries || []);
  }, []);

  const handleSave = () => {
    if (!destination || !notes) {
      alert("Add both a destination and a note to save your journal entry.");
      return;
    }

    const newEntry = {
      id: editingId,
      destination,
      notes,
      mood,
      date: new Date().toLocaleDateString(),
    };

    saveJournalEntry(newEntry);
    setJournalData(getTravelData().journalEntries || []);
    setDestination("");
    setNotes("");
    setMood("Inspired");
    setEditingId(null);
  };

  const handleEdit = (entry) => {
    setDestination(entry.destination);
    setNotes(entry.notes);
    setMood(entry.mood);
    setEditingId(entry.id);
  };

  const handleDelete = (entryId) => {
    deleteJournalEntry(entryId);
    setJournalData(getTravelData().journalEntries || []);
  };

  const recentEntries = useMemo(
    () => [...journalData].slice(0, 4),
    [journalData]
  );

  return (
    <section className="glass-section travel-journal-section">
      <div className="journal-header">
        <h2>📔 Travel Journal</h2>
        <p>Capture memories, lessons, and trip goals in a portfolio-ready travel diary.</p>
      </div>

      <div className="journal-grid">
        <div className="glass-card journal-form-card">
          <h3>{editingId ? "Edit Entry" : "Add Entry"}</h3>
          <input
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            placeholder="Destination"
            type="text"
          />
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Write your travel memory or plan..."
            rows={6}
          />
          <select value={mood} onChange={(e) => setMood(e.target.value)}>
            <option>Inspired</option>
            <option>Excited</option>
            <option>Focused</option>
            <option>Adventurous</option>
            <option>Reflective</option>
          </select>
          <button onClick={handleSave}>{editingId ? "Update Entry" : "Save Entry"}</button>
        </div>

        <div className="glass-card journal-list-card">
          <h3>Recent Notes</h3>
          {recentEntries.length === 0 ? (
            <p>Start journaling your travels to build your story.</p>
          ) : (
            recentEntries.map((entry) => (
              <div key={entry.id} className="journal-card">
                <div className="journal-card-header">
                  <div>
                    <strong>{entry.destination}</strong>
                    <p>{entry.date}</p>
                  </div>
                  <span>{entry.mood}</span>
                </div>
                <p>{entry.notes}</p>
                <div className="journal-actions">
                  <button onClick={() => handleEdit(entry)}>Edit</button>
                  <button className="danger" onClick={() => handleDelete(entry.id)}>Delete</button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
