import React, { useEffect, useState } from "react";

export default function JsonTree({ data, searchTerm }) {
  const [expanded, setExpanded] = useState({});

  const toggleExpand = (path) => {
    setExpanded((prev) => ({ ...prev, [path]: !prev[path] }));
  };

  const renderTree = (obj, path = "") => {
    return (
      <ul>
        {Object.keys(obj).map((key) => {
          const value = obj[key];
          const newPath = path ? `${path}.${key}` : key;
          const isObject = typeof value === "object" && value !== null;
          const type = Array.isArray(value)
            ? "array"
            : isObject
            ? "object"
            : "primitive";

          const isHighlighted =
            searchTerm &&
            (key.toLowerCase().includes(searchTerm.toLowerCase()) ||
              (typeof value === "string" &&
                value.toLowerCase().includes(searchTerm.toLowerCase())));

          return (
            <li key={newPath}>
              <span
                className={`node ${type} ${isHighlighted ? "highlight" : ""}`}
                onClick={() => isObject && toggleExpand(newPath)}
              >
                {isObject
                  ? `${key} ${expanded[newPath] ? "[-]" : "[+]"}`
                  : `${key}: ${value}`}
              </span>
              {isObject && expanded[newPath] && renderTree(value, newPath)}
            </li>
          );
        })}
      </ul>
    );
  };

  useEffect(() => {
    if (searchTerm) {
      const match = document.querySelector(".highlight");
      if (match) {
        match.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }
  }, [searchTerm]);

  return <div className="tree">{renderTree(data)}</div>;
}
