import { formatFileSize } from '../utils/fileValidation';

const FILE_TYPE_LABELS = {
  'application/pdf': 'PDF',
  'application/msword': 'DOC',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document': 'DOCX',
  'image/jpeg': 'JPEG',
  'image/png': 'PNG',
  'image/gif': 'GIF',
  'image/webp': 'WEBP',
};

function SelectedFileList({ files, onRemove }) {
  if (files.length === 0) {
    return (
      <p className="empty-state">No documents selected. Add files using the upload area above.</p>
    );
  }

  return (
    <ul className="selected-file-list">
      {files.map((file, index) => (
        <li key={file.name + '-' + index} className="selected-file-item">
          <div className="file-type-badge">
            {FILE_TYPE_LABELS[file.type] || 'FILE'}
          </div>
          <div className="file-info">
            <span className="file-name">{file.name}</span>
            <span className="file-meta">{formatFileSize(file.size)}</span>
          </div>
          <button
            type="button"
            className="btn btn-danger btn-sm"
            onClick={() => onRemove(index)}
            aria-label={'Remove ' + file.name}
          >
            Remove
          </button>
        </li>
      ))}
    </ul>
  );
}

export default SelectedFileList;
