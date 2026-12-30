import { useRef, useState } from 'react';
import { validateDocumentFile } from '../utils/fileValidation';

function DocumentUpload({ onFilesAdded }) {
  const inputRef = useRef(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const [errors, setErrors] = useState([]);

  function processFiles(fileList) {
    const incoming = Array.from(fileList);
    const validFiles = [];
    const newErrors = [];

    incoming.forEach((file) => {
      const error = validateDocumentFile(file);
      if (error) {
        newErrors.push(file.name + ': ' + error);
      } else {
        validFiles.push(file);
      }
    });

    setErrors(newErrors);

    if (validFiles.length > 0) {
      onFilesAdded(validFiles);
    }
  }

  function handleInputChange(event) {
    processFiles(event.target.files);
    event.target.value = '';
  }

  function handleDragOver(event) {
    event.preventDefault();
    setIsDragOver(true);
  }

  function handleDragLeave(event) {
    event.preventDefault();
    setIsDragOver(false);
  }

  function handleDrop(event) {
    event.preventDefault();
    setIsDragOver(false);
    processFiles(event.dataTransfer.files);
  }

  function handleClick() {
    if (inputRef.current) {
      inputRef.current.click();
    }
  }

  function handleKeyDown(event) {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      handleClick();
    }
  }

  return (
    <div className="document-upload">
      <div
        className={'drop-zone' + (isDragOver ? ' drop-zone--active' : '')}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        role="button"
        tabIndex={0}
        aria-label="Upload documents. Click or drag and drop files here."
      >
        <p className="drop-zone-text">Drag and drop files here</p>
        <p className="drop-zone-subtext">or click to browse</p>
        <p className="drop-zone-hint">PDF, DOC, DOCX, JPEG, PNG &bull; Max 5 MB each</p>
      </div>

      <input
        ref={inputRef}
        id="document-file-input"
        type="file"
        accept=".pdf,.doc,.docx,image/jpeg,image/png"
        multiple
        onChange={handleInputChange}
        className="hidden-input"
      />

      {errors.length > 0 && (
        <ul className="error-list" role="alert">
          {errors.map((err, index) => (
            <li key={index} className="error-item">
              {err}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default DocumentUpload;
