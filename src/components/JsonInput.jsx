import React, { useState } from "react";

export default function JsonInput({ onData }) {
  const [text, setText] = useState("");
  const [error, setError] = useState("");

  const handleVisualize = () => {
    try {
      const parsed = JSON.parse(text);
      setError("");
      onData(parsed);
    } catch {
      setError("❌ Invalid JSON format! Please fix and try again.");
    }
  };

  return (
    <div>
      <label htmlFor="jsonInput"><strong>Enter JSON:</strong></label>
      <textarea
        id="jsonInput"
        rows="8"
        placeholder='{"user": {"name": "Alice", "age": 25, "skills": ["React", "JS"]}}'
        value={text}
        onChange={(e) => setText(e.target.value)}
      ></textarea>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <button className="visualize" onClick={handleVisualize}>
        Visualize JSON
      </button>
    </div>
  );
}
