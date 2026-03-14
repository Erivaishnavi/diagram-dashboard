import { useState } from "react";
import UploadBox from "../components/UploadBox";
import DiagramViewer from "../components/DiagramViewer";
import ComponentList from "../components/ComponentList";

export default function Dashboard() {
  const [uploadedImage, setUploadedImage] = useState(null);
  const [fileName, setFileName] = useState("");
  const [selectedComponent, setSelectedComponent] = useState(null);

  const handleUpload = (file) => {
    const url = URL.createObjectURL(file);
    setUploadedImage(url);
    setFileName(file.name);
    setSelectedComponent(null);
  };

  const handleReplace = () => {
    setUploadedImage(null);
    setFileName("");
    setSelectedComponent(null);
  };

  return (
    <div style={{ padding: "24px", maxWidth: "1200px", margin: "0 auto", fontFamily: "Arial, sans-serif" }}>

      {/* Page Title */}
      <h2 style={{ marginBottom: "20px", fontSize: "22px", color: "#333" }}>
        Diagram Dashboard
      </h2>

      {/* TOP: Upload Section */}
      <div style={{ marginBottom: "24px" }}>
        <UploadBox
          uploadedImage={uploadedImage}
          fileName={fileName}
          onUpload={handleUpload}
          onReplace={handleReplace}
        />
      </div>

      {/* BELOW: Two Equal Column Layout */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "20px",
          alignItems: "stretch",
        }}
      >
        {/* Left — Diagram Viewer */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <h4 style={{ marginBottom: "10px", fontSize: "15px", color: "#555" }}>
            Diagram Viewer
          </h4>
          <div style={{ flex: 1 }}>
            <DiagramViewer
              image={uploadedImage}
              selectedComponent={selectedComponent}
            />
          </div>
        </div>

        {/* Right — Components List */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <h4 style={{ marginBottom: "10px", fontSize: "15px", color: "#555" }}>
            Components List
          </h4>
          <div style={{ flex: 1 }}>
            <ComponentList
              selected={selectedComponent}
              onSelect={setSelectedComponent}
            />
          </div>
        </div>
      </div>

      {/* Responsive: stack on mobile/tablet */}
      <style>{`
        @media (max-width: 768px) {
          .grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>

    </div>
  );
}
