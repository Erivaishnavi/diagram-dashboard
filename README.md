# Diagram Dashboard

A React app to upload a circuit diagram and view components.

## Setup

```bash
npm install
npm start
```

Open http://localhost:3000

## How to Use

1. Click **Upload Image** and select a PNG or JPG file
2. Image displays in the **Diagram Viewer**
3. Use **Zoom In**, **Zoom Out**, **Reset** to control the view
4. Click a component from the **Components List** to highlight it
5. Click **Replace Image** to upload a new image

## Folder Structure

```
src/
├── components/
│   ├── UploadBox.js
│   ├── DiagramViewer.js
│   └── ComponentList.js
├── pages/
│   └── Dashboard.js
├── services/
│   └── api.js
```

## Tech Used

- React
- useState, useEffect hooks
- Create React App
