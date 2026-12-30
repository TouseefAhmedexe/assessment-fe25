import { useState } from 'react';
import ProfileImageUpload from './components/ProfileImageUpload';
import DocumentUpload from './components/DocumentUpload';
import SelectedFileList from './components/SelectedFileList';
import UploadedDocuments from './components/UploadedDocuments';
import { uploadFilesWithProgress } from './services/uploadService';

const FILE_TYPE_LABELS = {
  'application/pdf': 'PDF',
  'application/msword': 'DOC',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document': 'DOCX',
  'image/jpeg': 'JPEG',
  'image/png': 'PNG',
  'image/gif': 'GIF',
  'image/webp': 'WEBP',
};

function App() {
  const [profileImage, setProfileImage] = useState(null);
  const [profileImageError, setProfileImageError] = useState(null);

  const [selectedFiles, setSelectedFiles] = useState([]);
  const [uploadedDocuments, setUploadedDocuments] = useState([]);

  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState(null);
  const [uploadSuccess, setUploadSuccess] = useState(false);

  const [profile, setProfile] = useState({
    name: '',
    email: '',
    department: '',
    position: '',
  });

  function handleProfileChange(event) {
    const { name, value } = event.target;
    setProfile((prev) => ({ ...prev, [name]: value }));
  }

  function handleFilesAdded(newFiles) {
    setSelectedFiles((prev) => [...prev, ...newFiles]);
  }

  function handleFileRemove(index) {
    setSelectedFiles((prev) => prev.filter((_, i) => i !== index));
  }

  function handleDocumentDeleted(deletedId) {
    setUploadedDocuments((prev) => prev.filter((doc) => doc.id !== deletedId));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (!profile.name.trim()) {
      setUploadError('Employee name is required.');
      return;
    }

    if (!profile.email.trim()) {
      setUploadError('Employee email is required.');
      return;
    }

    if (selectedFiles.length === 0 && !profileImage) {
      setUploadError('Please select at least one file to upload.');
      return;
    }

    setIsUploading(true);
    setUploadProgress(0);
    setUploadError(null);
    setUploadSuccess(false);

    const formData = new FormData();
    formData.append('name', profile.name.trim());
    formData.append('email', profile.email.trim());
    formData.append('department', profile.department.trim());
    formData.append('position', profile.position.trim());

    if (profileImage) {
      formData.append('profileImage', profileImage);
    }

    selectedFiles.forEach((file) => {
      formData.append('documents', file);
    });

    try {
      await uploadFilesWithProgress(formData, (percent) => {
        setUploadProgress(percent);
      });

      const newDocs = selectedFiles.map((file) => ({
        id: crypto.randomUUID(),
        name: file.name,
        size: file.size,
        type: FILE_TYPE_LABELS[file.type] || 'FILE',
        url: URL.createObjectURL(file),
      }));

      setUploadedDocuments((prev) => [...prev, ...newDocs]);
      setSelectedFiles([]);
      setUploadProgress(0);
      setUploadSuccess(true);
    } catch (err) {
      setUploadError(err.message);
    } finally {
      setIsUploading(false);
    }
  }

  return (
    <div className="page">
      <header className="page-header">
        <h1>Employee Profile</h1>
      </header>

      <main className="page-content">
        <form onSubmit={handleSubmit} noValidate>
          <section className="card">
            <h2 className="section-title">Profile Photo</h2>
            {profileImageError && (
              <p className="error-message" role="alert">{profileImageError}</p>
            )}
            <ProfileImageUpload
              file={profileImage}
              onFileChange={setProfileImage}
              onError={setProfileImageError}
            />
          </section>

          <section className="card">
            <h2 className="section-title">Employee Information</h2>
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input
                id="name"
                type="text"
                name="name"
                value={profile.name}
                onChange={handleProfileChange}
                placeholder="Touseef Ahmed"
              />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                id="email"
                type="email"
                name="email"
                value={profile.email}
                onChange={handleProfileChange}
                placeholder="touseef@example.com"
              />
            </div>
            <div className="form-group">
              <label htmlFor="department">Department</label>
              <input
                id="department"
                type="text"
                name="department"
                value={profile.department}
                onChange={handleProfileChange}
                placeholder="Engineering"
              />
            </div>
            <div className="form-group">
              <label htmlFor="position">Position</label>
              <input
                id="position"
                type="text"
                name="position"
                value={profile.position}
                onChange={handleProfileChange}
                placeholder="Frontend Developer"
              />
            </div>
          </section>

          <section className="card">
            <h2 className="section-title">Upload Documents</h2>
            <DocumentUpload onFilesAdded={handleFilesAdded} />

            <h3 className="subsection-title">Selected Files</h3>
            <SelectedFileList files={selectedFiles} onRemove={handleFileRemove} />

            {isUploading && (
              <div className="progress-wrapper">
                <label htmlFor="upload-progress">Uploading...</label>
                <progress id="upload-progress" value={uploadProgress} max={100} />
                <span className="progress-label">{uploadProgress}%</span>
              </div>
            )}

            {uploadError && (
              <p className="error-message" role="alert">{uploadError}</p>
            )}

            {uploadSuccess && (
              <p className="success-message" role="status">
                Files uploaded successfully.
              </p>
            )}

            <button
              type="submit"
              className="btn btn-primary"
              disabled={isUploading}
            >
              {isUploading ? 'Uploading...' : 'Submit'}
            </button>
          </section>
        </form>

        <section className="card">
          <h2 className="section-title">Uploaded Documents</h2>
          <UploadedDocuments
            documents={uploadedDocuments}
            onDocumentDeleted={handleDocumentDeleted}
          />
        </section>
      </main>
    </div>
  );
}

export default App;
