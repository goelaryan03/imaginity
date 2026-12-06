import { CLOUDINARY_CONFIG, isCloudinaryConfigured } from '../config';

export function getOptimizedImageUrl(url, width = 500) {
  if (!url || typeof url !== 'string') return '';
  if (!url.includes('res.cloudinary.com') || !url.includes('/upload/')) return url;
  const transform = `f_auto,q_auto,w_${width}`;
  return url.includes(`/upload/${transform}/`) ? url : url.replace('/upload/', `/upload/${transform}/`);
}

export function formatBytes(bytes) {
  if (!bytes) return '0 B';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function compressImageToWebP(file) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const objectUrl = URL.createObjectURL(file);
    img.onload = () => {
      URL.revokeObjectURL(objectUrl);
      const maxDim = 1000;
      let { width, height } = img;
      if (width > maxDim || height > maxDim) {
        const ratio = Math.min(maxDim / width, maxDim / height);
        width = Math.round(width * ratio);
        height = Math.round(height * ratio);
      }
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      canvas.getContext('2d').drawImage(img, 0, 0, width, height);

      let quality = 0.75;
      let dataUrl = canvas.toDataURL('image/webp', quality);
      while (Math.round((dataUrl.length * 3) / 4) > 200 * 1024 && quality > 0.35) {
        quality -= 0.1;
        dataUrl = canvas.toDataURL('image/webp', quality);
      }

      canvas.toBlob(
        (blob) => {
          const compressedSize = blob ? blob.size : Math.round((dataUrl.length * 3) / 4);
          const savingsPercent = file.size > 0 ? Math.max(0, Math.round((1 - compressedSize / file.size) * 100)) : 0;
          resolve({
            file: blob ? new File([blob], file.name.replace(/\.[^/.]+$/, '') + '.webp', { type: 'image/webp' }) : null,
            dataUrl,
            originalSize: file.size,
            compressedSize,
            savingsPercent,
          });
        },
        'image/webp',
        quality
      );
    };
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error('Could not decode image file'));
    };
    img.src = objectUrl;
  });
}

export async function uploadProductImage(compressedFile, fallbackDataUrl) {
  if (!isCloudinaryConfigured() || !compressedFile) {
    return { url: fallbackDataUrl, provider: 'localStorage' };
  }
  const formData = new FormData();
  formData.append('file', compressedFile);
  formData.append('upload_preset', CLOUDINARY_CONFIG.uploadPreset);
  formData.append('folder', 'imaginity-products');

  const res = await fetch(
    `https://api.cloudinary.com/v1_1/${CLOUDINARY_CONFIG.cloudName}/image/upload`,
    { method: 'POST', body: formData }
  );
  if (!res.ok) throw new Error('Cloudinary upload failed');
  const data = await res.json();
  return { url: data.secure_url, provider: 'cloudinary' };
}
