import { useRef } from 'react';
import { useObjectUrl } from '../hooks/useObjectUrl';
import { validateImageFile } from '../utils/fileValidation';

function ProfileImageUpload({ file, onFileChange, onError }) {
  const inputRef = useRef(null);
  const previewUrl = useObjectUrl(file);

  function handleFileChange(event) {
    const selected = event.target.files[0];
    if (!selected) return;

    const error = validateImageFile(selected);
    if (error) {
      onError(error);
      event.target.value = '';
      return;
    }

    onError(null);
    onFileChange(selected);
  }

  function handleRemove() {
    onFileChange(null);
    onError(null);
    if (inputRef.current) {
      inputRef.current.value = '';
    }
  }

  return (
    <div className="profile-image-upload">
      <div className="avatar-wrapper">
        {previewUrl ? (
          <img
            src={previewUrl}
            alt="Profile preview"
            className="avatar-preview"
          />
        ) : (
          <div className="avatar-placeholder">
            <span>No Image</span>
          </div>
        )}
      </div>

      <div className="avatar-actions">
        <label htmlFor="profile-image-input" className="btn btn-secondary">
          {file ? 'Change Photo' : 'Upload Photo'}
        </label>
        <input
          ref={inputRef}
          id="profile-image-input"
          type="file"
          accept="image/jpeg,image/png,image/gif,image/webp"
          onChange={handleFileChange}
          className="hidden-input"
        />
        {file && (
          <button type="button" className="btn btn-danger" onClick={handleRemove}>
            Remove
          </button>
        )}
      </div>

      {file && (
        <p className="file-hint">
          {file.name} &mdash; {(file.size / 1024).toFixed(1)} KB
        </p>
      )}
      <p className="file-hint">Accepted: JPEG, PNG, GIF, WEBP &bull; Max 2 MB</p>
    </div>
  );
}

export default ProfileImageUpload;
