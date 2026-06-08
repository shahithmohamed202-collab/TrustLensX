import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";

const MEMORIES_KEY = "lifeMapMemories";
const defaultMood = "Inspired";

const loadMemories = () => {
  try {
    const raw = localStorage.getItem(MEMORIES_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

const saveMemories = (items) => {
  localStorage.setItem(MEMORIES_KEY, JSON.stringify(items));
};

export default function MemoriesPage() {
  const [title, setTitle] = useState("");
  const [notes, setNotes] = useState("");
  const [location, setLocation] = useState("");
  const [mood, setMood] = useState(defaultMood);
  const [photo, setPhoto] = useState(null);
  const [memories, setMemories] = useState([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    setMemories(loadMemories());
  }, []);

  const addMemory = async (event) => {
    event.preventDefault();
    if (!title.trim() || !notes.trim()) {
      setMessage("Give your memory a title and notes.");
      return;
    }

    const fileData = photo
      ? await new Promise((resolve) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result);
          reader.readAsDataURL(photo);
        })
      : null;

    const newMemory = {
      id: Date.now(),
      title: title.trim(),
      notes: notes.trim(),
      location: location.trim() || "Unknown",
      mood,
      photo: fileData,
      date: new Date().toISOString(),
    };

    const updated = [newMemory, ...memories];
    saveMemories(updated);
    setMemories(updated);
    setTitle("");
    setNotes("");
    setLocation("");
    setPhoto(null);
    setMessage("Memory saved to your travel timeline.");
  };

  const handlePhoto = (event) => {
    const file = event.target.files?.[0];
    if (file) {
      setPhoto(file);
    }
  };

  const formattedMemories = useMemo(
    () => memories.sort((a, b) => new Date(b.date) - new Date(a.date)),
    [memories],
  );

  return (
    <div className="page-shell memories-page">
      <motion.header
        className="page-hero glass-card"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div>
          <span className="eyebrow">Phase 8 • Travel Memories</span>
          <h1>Travel Memories</h1>
          <p>Capture your journey moments with photos, stories, moods, and locations.</p>
        </div>
      </motion.header>

      <section className="memory-editor glass-card">
        <h2>New Memory</h2>
        <form className="memory-form" onSubmit={addMemory}>
          <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Memory title" />
          <input value={location} onChange={(e) => setLocation(e.target.value)} placeholder="Location" />
          <textarea value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Write your travel memory..." rows={4} />
          <div className="memory-meta-row">
            <select value={mood} onChange={(e) => setMood(e.target.value)}>
              {['Inspired', 'Adventurous', 'Relaxed', 'Energized', 'Reflective'].map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
            <label className="file-upload">
              Add photo
              <input type="file" accept="image/*" onChange={handlePhoto} />
            </label>
          </div>

          {photo ? <p className="micro-copy">Photo attached: {photo.name}</p> : null}
          <button className="primary-btn" type="submit">Save Memory</button>
          {message ? <p className="form-message">{message}</p> : null}
        </form>
      </section>

      <section className="timeline-panel glass-card">
        <h2>Memory Timeline</h2>
        <div className="timeline-list">
          {formattedMemories.length === 0 ? (
            <p className="micro-copy">No memories yet. Start logging your next adventure.</p>
          ) : (
            formattedMemories.map((memory) => (
              <article key={memory.id} className="timeline-item">
                <div className="timeline-image">
                  {memory.photo ? <img src={memory.photo} alt={memory.title} /> : <span>{memory.title.charAt(0)}</span>}
                </div>
                <div className="timeline-content">
                  <div className="meta-row">
                    <strong>{memory.title}</strong>
                    <span>{new Date(memory.date).toLocaleDateString()}</span>
                  </div>
                  <p>{memory.notes}</p>
                  <div className="meta-row">
                    <span>{memory.location}</span>
                    <span>{memory.mood}</span>
                  </div>
                </div>
              </article>
            ))
          )}
        </div>
      </section>
    </div>
  );
}
