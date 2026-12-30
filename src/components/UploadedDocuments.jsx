import { useState } from 'react';
import { deleteDocument } from '../services/uploadService';
import { formatFileSize } from '../utils/fileValidation';

function UploadedDocuments({ documents, onDocumentDeleted }) {
  const [deletingId, setDeletingId] = useState(null);
  const [deleteError, setDeleteError] = useState(null);

  async function handleDelete(doc) {
    setDeletingId(doc.id);
    setDeleteError(null);

    try {
      await deleteDocument(doc.id);
      onDocumentDeleted(doc.id);
    } catch (err) {
      setDeleteError('Failed to delete ' + doc.name + ': ' + err.message);
    } finally {
      setDeletingId(null);
    }
  }

  if (documents.length === 0) {
    return (
      <p className="empty-state">No documents uploaded yet.</p>
    );
  }

  return (
    <div className="uploaded-documents">
      {deleteError && (
        <p className="error-message" role="alert">{deleteError}</p>
      )}
      <ul className="uploaded-doc-list">
        {documents.map((doc) => (
          <li key={doc.id} className="uploaded-doc-item">
            <div className="file-type-badge">{doc.type}</div>
            <div className="file-info">
              <span className="file-name">{doc.name}</span>
              <span className="file-meta">{formatFileSize(doc.size)}</span>
            </div>
            <a
              href={doc.url}
              download={doc.name}
              className="btn btn-secondary btn-sm"
            >
              Download
            </a>
            <button
              type="button"
              className="btn btn-danger btn-sm"
              onClick={() => handleDelete(doc)}
              disabled={deletingId === doc.id}
              aria-label={'Delete ' + doc.name}
            >
              {deletingId === doc.id ? 'Deleting...' : 'Delete'}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default UploadedDocuments;
