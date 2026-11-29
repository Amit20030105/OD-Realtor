import crypto from 'crypto';
import { Request, Response } from 'express';
import config from '../config/env';

export const ALLOWED_UPLOAD_FOLDERS = new Set([
  'od-realtor/properties',
  'od-realtor/gallery',
  'od-realtor/reels',
  'od-realtor/ads',
  'od-realtor/blogs',
  'od-realtor/team',
  'od-realtor/cultural-arts',
  'od-realtor/seller-requests',
  'od-realtor/general'
]);

export type UploadResourceType = 'image' | 'video';

/**
 * Computes a Cloudinary SHA-1 signature over sorted non-empty upload parameters.
 */
export function signCloudinaryParams(
  params: Record<string, string | number>,
  apiSecret: string
): string {
  const toSign = Object.keys(params)
    .filter((key) => params[key] !== undefined && params[key] !== '')
    .sort()
    .map((key) => `${key}=${params[key]}`)
    .join('&');

  return crypto
    .createHash('sha1')
    .update(`${toSign}${apiSecret}`)
    .digest('hex');
}

function buildSignedUploadResponse(
  res: Response,
  folder: string,
  resourceType: UploadResourceType
) {
  const { cloudName, apiKey, apiSecret } = config.cloudinary;

  if (!cloudName) {
    return res.status(503).json({
      success: false,
      error: 'Cloudinary Cloud Name is not configured on the server yet (CLOUDINARY_CLOUD_NAME missing).'
    });
  }
  if (!apiKey || !apiSecret) {
    return res.status(503).json({
      success: false,
      error: 'Cloudinary API credentials are not configured on the server.'
    });
  }

  const timestamp = Math.floor(Date.now() / 1000);
  const signature = signCloudinaryParams({ folder, timestamp }, apiSecret);

  return res.json({
    success: true,
    signature,
    timestamp,
    apiKey,
    cloudName,
    folder,
    resourceType
  });
}

function parseResourceType(raw: unknown): UploadResourceType | null {
  if (raw === undefined || raw === null || raw === '') return 'image';
  if (raw === 'image' || raw === 'video') return raw;
  return null;
}

/**
 * Generates an authenticated admin signature for direct browser-to-Cloudinary uploads.
 */
export const createAdminUploadSignature = (req: Request, res: Response) => {
  const rawFolder = typeof req.body?.folder === 'string' ? req.body.folder.trim() : 'od-realtor/general';
  if (!ALLOWED_UPLOAD_FOLDERS.has(rawFolder)) {
    return res.status(400).json({
      success: false,
      error: 'Invalid upload folder specified.'
    });
  }

  const resourceType = parseResourceType(req.body?.resourceType);
  if (!resourceType) {
    return res.status(400).json({
      success: false,
      error: 'Invalid resourceType. Allowed values: image, video.'
    });
  }

  return buildSignedUploadResponse(res, rawFolder, resourceType);
};

/**
 * Generates a rate-limited signature strictly scoped to public seller property submissions.
 */
export const createPublicSellerUploadSignature = (req: Request, res: Response) => {
  const resourceType = parseResourceType(req.body?.resourceType);
  if (!resourceType) {
    return res.status(400).json({
      success: false,
      error: 'Invalid resourceType. Allowed values: image, video.'
    });
  }

  return buildSignedUploadResponse(res, 'od-realtor/seller-requests', resourceType);
};
