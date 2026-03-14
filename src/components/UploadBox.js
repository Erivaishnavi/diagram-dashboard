import { useState, useRef } from "react";

export default function UploadBox({ onUpload, onReplace, uploadedImage, fileName }) {
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef(null);

  const handleFile = (file) => {
    if (!file) return;
    if (!["image/png", "image/jpeg", "image/jpg"].includes(file.type)) {
      alert("Only PNG or JPG files allowed.");
      return;
    }
    onUpload(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    handleFile(e.dataTransfer.files[0]);
  };

  const handleChange = (e) => {
    handleFile(e.target.files[0]);
  };

  if (uploadedImage) {
    return (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "14px 18px",
          border: "1px solid #ccc",
          borderRadius: "8px",
          background: "#fff",
          flexWrap: "wrap",
          gap: "10px",
        }}
      >
        <div>
          <p style={{ fontWeight: "bold", color: "#333", marginBottom: "4px" }}>
             {fileName}
          </p>
          <p style={{ fontSize: "13px", color: "green" }}>
            ✅ Uploaded successfully
          </p>
        </div>
        <button
          onClick={onReplace}
          style={{
            padding: "8px 16px",
            border: "1px solid #aaa",
            borderRadius: "6px",
            background: "#fff",
            cursor: "pointer",
            fontSize: "13px",
          }}
        >
          Replace Image
        </button>
      </div>
    );
  }

  return (
    <div
      onClick={() => inputRef.current.click()}
      onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
      onDragLeave={() => setDragging(false)}
      onDrop={handleDrop}
      style={{
        padding: "40px 20px",
        border: `2px dashed ${dragging ? "#4a90e2" : "#ccc"}`,
        borderRadius: "8px",
        background: dragging ? "#eef4ff" : "#fff",
        textAlign: "center",
        cursor: "pointer",
      }}
    >
      <input
        ref={inputRef}
        type="file"
        accept=".png,.jpg,.jpeg"
        style={{ display: "none" }}
        onChange={handleChange}
      />
      <p style={{ fontSize: "15px", color: "#555", marginBottom: "8px" }}>
         Drag & drop an image here
      </p>
      <p style={{ fontSize: "13px", color: "#999", marginBottom: "14px" }}>
        or
      </p>
      <button
        onClick={(e) => { e.stopPropagation(); inputRef.current.click(); }}
        style={{
          padding: "8px 20px",
          background: "#4a90e2",
          color: "#fff",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
          fontSize: "13px",
        }}
      >
        Browse File
      </button>
      <p style={{ fontSize: "11px", color: "#bbb", marginTop: "10px" }}>
        Supports PNG, JPG
      </p>
    </div>
  );
}
