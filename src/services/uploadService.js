const MOCK_API_URL = 'https://httpbin.org/post';

export function uploadFilesWithProgress(formData, onProgress) {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();

    xhr.upload.addEventListener('progress', (event) => {
      if (event.lengthComputable) {
        const percent = Math.round((event.loaded / event.total) * 100);
        onProgress(percent);
      }
    });

    xhr.addEventListener('load', () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        try {
          const data = JSON.parse(xhr.responseText);
          resolve(data);
        } catch {
          resolve({ success: true });
        }
      } else {
        reject(new Error('Upload failed with status ' + xhr.status));
      }
    });

    xhr.addEventListener('error', () => {
      reject(new Error('Network error during upload.'));
    });

    xhr.addEventListener('abort', () => {
      reject(new Error('Upload was cancelled.'));
    });

    xhr.open('POST', MOCK_API_URL);
    xhr.send(formData);
  });
}

export function deleteDocument(documentId) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ success: true, deletedId: documentId });
    }, 400);
  });
}
