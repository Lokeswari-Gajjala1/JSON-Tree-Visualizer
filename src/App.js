import React, { useState, useEffect } from "react";
import JsonInput from "./components/JsonInput";
import JsonTree from "./components/JsonTree";
import JsonTreeFlow from "./components/JsonTreeFlow";
import SearchBar from "./components/SearchBar";
import "./App.css";

function App() {
  const [jsonData, setJsonData] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [darkMode, setDarkMode] = useState(false);
  const [viewMode, setViewMode] = useState("list"); // list or graph

  const handleReset = () => {
    setJsonData(null);
    setSearchTerm("");
  };

  useEffect(() => {
    document.body.classList.toggle("dark", darkMode);
  }, [darkMode]);

  return (
    <div className="container">
      <h1>JSON Tree Visualizer 🌳</h1>

      <div className="top-buttons">
        <button className="toggle" onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? "Light Mode ☀️" : "Dark Mode 🌙"}
        </button>

        <button
          className="view"
          onClick={() =>
            setViewMode(viewMode === "list" ? "graph" : "list")
          }
        >
          {viewMode === "list" ? "Graph View 🌐" : "List View 📜"}
        </button>

        <button className="reset" onClick={handleReset}>
          Reset
        </button>
      </div>

      <JsonInput onData={setJsonData} />
      <SearchBar onSearch={setSearchTerm} />

      {jsonData &&
        (viewMode === "list" ? (
          <JsonTree data={jsonData} searchTerm={searchTerm} />
        ) : (
          <JsonTreeFlow data={jsonData} searchTerm={searchTerm}/>
        ))}
    </div>
  );
}

export default App;
