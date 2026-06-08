import { useState } from "react";

export default function TravelAI() {
  const [question,setQuestion]=useState("");

  return (
    <section className="glass-section">
      <h2>🤖 Travel AI</h2>

      <textarea
        placeholder="Ask about any destination..."
        value={question}
        onChange={(e)=>setQuestion(e.target.value)}
      />

      <button>
        Generate Plan
      </button>
    </section>
  );
}