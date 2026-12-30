# FE25 - Employee Document Management Module

## Task

Build an employee document management interface in React. The module covers:

- Employee profile page with a profile photo upload
- Image preview before uploading using object URLs
- Document uploads with drag-and-drop support
- Multiple file selection
- File type and file size validation
- Displaying selected file information before submission
- Removing selected files before submitting
- Submitting files using FormData via XMLHttpRequest
- Displaying upload progress
- Handling upload errors
- Displaying uploaded documents
- Deleting uploaded documents
- Revoking temporary object URLs when no longer needed

---

## Technologies Used

| Technology | Version | Purpose |
|---|---|---|
| React | 18.3.1 | UI components and state management |
| Vite | 8.4.6 | Development server and production build |
| @vitejs/plugin-react | 6.4.0 | JSX transform and React Fast Refresh |
| JavaScript (ES2022) | — | Application logic |
| XMLHttpRequest | Browser API | File upload with progress tracking |
| FormData | Browser API | Multipart form data construction |
| URL.createObjectURL | Browser API | Image preview and download links |
| URL.revokeObjectURL | Browser API | Object URL cleanup |
| crypto.randomUUID | Browser API | Unique document IDs |

No external UI libraries or form libraries are used. Everything is built with plain React and browser APIs.

---

## File Structure

```
touseef_ahmed_fe25/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx                        # App entry point
    ├── App.jsx                         # Employee profile page, all state
    ├── index.css                       # All application styles
    ├── components/
    │   ├── ProfileImageUpload.jsx      # Avatar upload with live preview
    │   ├── DocumentUpload.jsx          # Drag-and-drop + click-to-browse
    │   ├── SelectedFileList.jsx        # Pending files with remove button
    │   └── UploadedDocuments.jsx       # Submitted docs with download/delete
    ├── hooks/
    │   └── useObjectUrl.js             # Creates and revokes object URLs
    ├── services/
    │   └── uploadService.js            # XHR upload with progress, mock delete
    └── utils/
        └── fileValidation.js           # Type/size validation, formatFileSize
```

### What each part does

**`App.jsx`** — Owns all state: profile fields, selected files, uploaded documents, upload progress, and error/success messages. Builds a `FormData` object and passes it to the upload service on submit.

**`ProfileImageUpload.jsx`** — Accepts a single image file. Validates type (JPEG, PNG, GIF, WEBP) and size (max 2 MB). Shows a live preview using an object URL created by the `useObjectUrl` hook.

**`DocumentUpload.jsx`** — Accepts multiple files via drag-and-drop or a hidden file input. Validates each file for type (PDF, DOC, DOCX, JPEG, PNG) and size (max 5 MB). Passes only valid files up to the parent. Shows per-file error messages for rejected files.

**`SelectedFileList.jsx`** — Renders the list of files waiting to be submitted. Shows file name, size, and type badge. Each file has a Remove button that lets the user deselect it before submitting.

**`UploadedDocuments.jsx`** — Renders documents that have been successfully uploaded. Each document has a Download link and a Delete button. The Delete button is disabled while a deletion is in progress to prevent double-clicks.

**`useObjectUrl.js`** — A custom hook that calls `URL.createObjectURL` when a file is set and `URL.revokeObjectURL` in the cleanup function of a `useEffect`, so memory is freed whenever the file changes or the component unmounts.

**`uploadService.js`** — Uses `XMLHttpRequest` (not fetch) so the `upload.progress` event is available for tracking upload percentage. Rejects with a proper `new Error(...)` instance so callers can read `err.message` reliably.

**`fileValidation.js`** — Pure functions for validating a file's MIME type and byte size. Also exports `formatFileSize` which converts bytes to a human-readable string (B, KB, MB).

---

## How to Run

### Prerequisites

- Node.js 18 or higher
- npm

### Install dependencies

```bash
npm install
```

### Start the development server

```bash
npm run dev
```

Open `http://localhost:5173` in your browser.

### Build for production

```bash
npm run build
```

Output is placed in the `dist/` folder.

### Preview the production build

```bash
npm run preview
```
 