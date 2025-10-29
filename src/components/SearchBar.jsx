import React, { useState } from "react";

export default function SearchBar({ onSearch }) {
  const [term, setTerm] = useState("");

  const handleSearch = () => {
    onSearch(term.trim());
  };

  return (
    <div style={{ marginTop: "20px" }}>
      <input
        type="text"
        placeholder="🔎 Search key or value..."
        value={term}
        onChange={(e) => setTerm(e.target.value)}
        style={{
          width: "70%",
          padding: "8px",
          borderRadius: "8px",
          border: "1px solid #ccc",
          background: "var(--bg-color)",
          color: "var(--text-color)"
        }}
      />
      <button className="search" onClick={handleSearch} style={{ marginLeft: "10px" }}>
        Search
      </button>
    </div>
  );
}
