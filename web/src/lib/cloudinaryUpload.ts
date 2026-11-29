import { adminFetch, getApiUrl } from './api';

export type CloudinaryResourceType = 'image' | 'video';

export interface CloudinaryUploadOptions {
  file: File;
  folder: string;
  resourceType?: CloudinaryResourceType;
  isPublic?: boolean;
  onProgress?: (percent: number) => void;
}

export interface CloudinaryUploadResult {
  url: string;
  publicId: string;
  resourceType: CloudinaryResourceType;
}

const MAX_IMAGE_BYTES = 10 * 1024 * 1024; // 10 MB (Cloudinary Free Tier limit)
const MAX_VIDEO_BYTES = 95 * 1024 * 1024; // 95 MB (within Cloudinary Free Tier 100 MB limit)

interface SignatureResponse {
  success?: boolean;
  error?: string;
  signature: string;
  timestamp: number;
  apiKey: string;
  cloudName: string;
  folder: string;
  resourceType: CloudinaryResourceType;
}

/**
 * Resolves image vs video resource type from an explicit choice or the File MIME type.
 */
export function resolveResourceType(
  file: File,
  preferred?: CloudinaryResourceType | 'auto'
): CloudinaryResourceType {
  if (preferred === 'image' || preferred === 'video') {
    return preferred;
  }
  return file.type.startsWith('video/') ? 'video' : 'image';
}

/**
 * Validates file type and Cloudinary Free Tier size limits before uploading.
 */
function validateMediaFile(file: File, resourceType: CloudinaryResourceType): void {
  const isImage = file.type.startsWith('image/');
  const isVideo = file.type.startsWith('video/');

  if (resourceType === 'image' && !isImage) {
    throw new Error('Please select a valid image file (JPG, PNG, WEBP, AVIF).');
  }
  if (resourceType === 'video' && !isVideo) {
    throw new Error('Please select a valid video file (MP4, MOV, WEBM).');
  }

  const maxBytes = resourceType === 'video' ? MAX_VIDEO_BYTES : MAX_IMAGE_BYTES;
  if (file.size > maxBytes) {
    const limitMb = Math.round(maxBytes / (1024 * 1024));
    throw new Error(`File size exceeds ${limitMb} MB limit for free-tier ${resourceType} upload.`);
  }
}

async function fetchUploadSignature(
  folder: string,
  resourceType: CloudinaryResourceType,
  isPublic: boolean
): Promise<SignatureResponse> {
  const res = isPublic
    ? await fetch(getApiUrl('/api/upload/public-signature'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ resourceType }),
      })
    : await adminFetch('/api/upload/signature', {
        method: 'POST',
        body: JSON.stringify({ folder, resourceType }),
      });

  const payload = (await res.json().catch(() => ({}))) as Partial<SignatureResponse>;
  if (!res.ok || !payload.signature || !payload.cloudName || !payload.apiKey) {
    throw new Error(payload.error || 'Could not initialize Cloudinary upload.');
  }

  return payload as SignatureResponse;
}

function postFormDataWithProgress(
  endpoint: string,
  formData: FormData,
  onProgress?: (percent: number) => void
): Promise<{ secure_url: string; public_id: string; resource_type?: string }> {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open('POST', endpoint);

    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable && onProgress) {
        const pct = Math.min(99, Math.round((event.loaded / event.total) * 100));
        onProgress(pct);
      }
    };

    xhr.onload = () => {
      try {
        const data = JSON.parse(xhr.responseText || '{}');
        if (xhr.status >= 200 && xhr.status < 300 && data.secure_url) {
          onProgress?.(100);
          resolve(data);
        } else {
          reject(new Error(data?.error?.message || 'Cloudinary upload failed.'));
        }
      } catch {
        reject(new Error('Invalid response received from Cloudinary.'));
      }
    };

    xhr.onerror = () => reject(new Error('Network error while uploading to Cloudinary.'));
    xhr.send(formData);
  });
}

/**
 * Requests a server-signed upload token and uploads the file directly to Cloudinary.
 */
export async function uploadToCloudinary({
  file,
  folder,
  resourceType = 'image',
  isPublic = false,
  onProgress,
}: CloudinaryUploadOptions): Promise<CloudinaryUploadResult> {
  validateMediaFile(file, resourceType);

  const sig = await fetchUploadSignature(folder, resourceType, isPublic);
  const endpoint = `https://api.cloudinary.com/v1_1/${sig.cloudName}/${sig.resourceType}/upload`;

  const formData = new FormData();
  formData.append('file', file);
  formData.append('api_key', sig.apiKey);
  formData.append('timestamp', String(sig.timestamp));
  formData.append('signature', sig.signature);
  formData.append('folder', sig.folder);

  const uploaded = await postFormDataWithProgress(endpoint, formData, onProgress);

  return {
    url: uploaded.secure_url,
    publicId: uploaded.public_id,
    resourceType: sig.resourceType,
  };
}

/**
 * Appends unique uploaded media URLs line-by-line to a multiline link field.
 */
export function appendMediaUrls(existing: string, newUrls: string[]): string {
  const existingLines = existing
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);
  return Array.from(new Set([...existingLines, ...newUrls])).join('\n');
}
