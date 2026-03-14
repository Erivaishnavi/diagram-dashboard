import { useState, useEffect } from "react";
import { fetchComponents } from "../services/api";

export default function ComponentList({ selected, onSelect }) {
  const [components, setComponents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchComponents()
      .then((data) => {
        setComponents(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const handleSelect = (component) => {
    if (selected?.id === component.id) {
      onSelect(null);
    } else {
      onSelect(component);
    }
  };

  return (
    <div
      style={{
        border: "1px solid #ccc",
        borderRadius: "8px",
        background: "#fff",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        height: "100%",
      }}
    >
      {/* Header — same style as DiagramViewer toolbar */}
      <div
        style={{
          padding: "10px 14px",
          borderBottom: "1px solid #eee",
          background: "#fafafa",
          flexShrink: 0,
        }}
      >
        <span style={{ fontWeight: "bold", fontSize: "14px", color: "#333" }}>
          Components List
        </span>
      </div>

      {/* Body */}
      <div
        style={{
          flex: 1,
          padding: "12px",
          overflowY: "auto",
          background: "#f9f9f9",
        }}
      >
        {loading && (
          <p style={{ color: "#999", fontSize: "13px" }}>Loading components...</p>
        )}

        {error && (
          <p style={{ color: "red", fontSize: "13px" }}>Failed to load.</p>
        )}

        {!loading && !error && components.map((component) => {
          const isSelected = selected?.id === component.id;
          return (
            <div
              key={component.id}
              onClick={() => handleSelect(component)}
              style={{
                padding: "12px 14px",
                marginBottom: "8px",
                borderRadius: "6px",
                cursor: "pointer",
                border: isSelected ? "1px solid #4a90e2" : "1px solid #e0e0e0",
                background: isSelected ? "#eef4ff" : "#fff",
                color: isSelected ? "#4a90e2" : "#333",
                fontWeight: isSelected ? "bold" : "normal",
                fontSize: "14px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                transition: "all 0.15s ease",
              }}
            >
              <span>{component.name}</span>
              {isSelected && (
                <span style={{ fontSize: "12px", color: "#4a90e2" }}>✔ Selected</span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
