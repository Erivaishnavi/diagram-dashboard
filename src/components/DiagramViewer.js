import { useState } from "react";

export default function DiagramViewer({ image, selectedComponent }) {
  const [scale, setScale] = useState(1);

  const zoomIn  = () => setScale((s) => Math.min(+(s + 0.2).toFixed(1), 3));
  const zoomOut = () => setScale((s) => Math.max(+(s - 0.2).toFixed(1), 0.3));
  const reset   = () => setScale(1);

  return (
    <div style={{ border: "1px solid #ccc", borderRadius: "8px", background: "#fff", overflow: "hidden" }}>

      {/* Zoom Controls */}
      <div
        style={{
          padding: "10px 14px",
          borderBottom: "1px solid #eee",
          background: "#fafafa",
          display: "flex",
          alignItems: "center",
          gap: "10px",
        }}
      >
        <button
          onClick={zoomOut}
          disabled={!image || scale <= 0.3}
          style={{
            padding: "6px 14px",
            border: "1px solid #ccc",
            borderRadius: "4px",
            background: "#fff",
            cursor: !image || scale <= 0.3 ? "not-allowed" : "pointer",
            fontSize: "13px",
            opacity: !image || scale <= 0.3 ? 0.5 : 1,
          }}
        >
          − Zoom Out
        </button>

        <span style={{ fontSize: "13px", color: "#666", minWidth: "45px", textAlign: "center" }}>
          {Math.round(scale * 100)}%
        </span>

        <button
          onClick={zoomIn}
          disabled={!image || scale >= 3}
          style={{
            padding: "6px 14px",
            border: "1px solid #ccc",
            borderRadius: "4px",
            background: "#fff",
            cursor: !image || scale >= 3 ? "not-allowed" : "pointer",
            fontSize: "13px",
            opacity: !image || scale >= 3 ? 0.5 : 1,
          }}
        >
          + Zoom In
        </button>

        <button
          onClick={reset}
          disabled={!image || scale === 1}
          style={{
            padding: "6px 14px",
            border: "1px solid #ccc",
            borderRadius: "4px",
            background: "#fff",
            cursor: !image || scale === 1 ? "not-allowed" : "pointer",
            fontSize: "13px",
            opacity: !image || scale === 1 ? 0.5 : 1,
          }}
        >
          Reset
        </button>
      </div>

      {/* Image Display */}
      <div
        style={{
          minHeight: "420px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
          background: "#f9f9f9",
          position: "relative",
          padding: "16px",
        }}
      >
        {image ? (
          <>
            <img
              src={image}
              alt="Uploaded diagram"
              style={{
                maxWidth: "100%",
                maxHeight: "380px",
                objectFit: "contain",
                transform: `scale(${scale})`,
                transformOrigin: "center center",
                transition: "transform 0.2s ease",
                border: selectedComponent ? "2px solid #4a90e2" : "none",
                borderRadius: "4px",
              }}
            />

            {/* Selected component badge */}
            {selectedComponent && (
              <div
                style={{
                  position: "absolute",
                  bottom: "12px",
                  left: "12px",
                  background: "#4a90e2",
                  color: "#fff",
                  padding: "5px 12px",
                  borderRadius: "20px",
                  fontSize: "12px",
                  fontWeight: "bold",
                }}
              >
                🔍 {selectedComponent.name}
              </div>
            )}
          </>
        ) : (
          <p style={{ color: "#bbb", fontSize: "14px", textAlign: "center" }}>
            No image uploaded yet.<br />
            <span style={{ fontSize: "12px" }}>Upload a diagram above to view it here.</span>
          </p>
        )}
      </div>

    </div>
  );
}
