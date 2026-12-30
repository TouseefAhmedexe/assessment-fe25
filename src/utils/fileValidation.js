export const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
export const ALLOWED_DOC_TYPES = [
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'image/jpeg',
  'image/png',
];

export const MAX_IMAGE_SIZE_BYTES = 2 * 1024 * 1024;
export const MAX_DOC_SIZE_BYTES = 5 * 1024 * 1024;

export function validateImageFile(file) {
  if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
    return 'Only JPEG, PNG, GIF, or WEBP images are allowed.';
  }
  if (file.size > MAX_IMAGE_SIZE_BYTES) {
    return 'Image must be smaller than 2 MB.';
  }
  return null;
}

export function validateDocumentFile(file) {
  if (!ALLOWED_DOC_TYPES.includes(file.type)) {
    return 'Only PDF, DOC, DOCX, JPEG, or PNG files are allowed.';
  }
  if (file.size > MAX_DOC_SIZE_BYTES) {
    return 'Document must be smaller than 5 MB.';
  }
  return null;
}

export function formatFileSize(bytes) {
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
  return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
}
