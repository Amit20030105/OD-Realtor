import crypto from 'crypto';
import dotenv from 'dotenv';
import path from 'path';

// Load .env file
dotenv.config({ path: path.resolve(process.cwd(), '.env') });

const nodeEnv = process.env.NODE_ENV || 'development';
const isProd = nodeEnv === 'production';

if (isProd && !process.env.JWT_SECRET) {
  throw new Error('FATAL: JWT_SECRET environment variable must be set in production.');
}

// In development without .env, generate a random ephemeral per-process secret rather than hardcoding one.
const jwtSecret = process.env.JWT_SECRET || crypto.randomBytes(32).toString('hex');

function parseCloudinaryUrl(urlStr?: string): { cloudName: string; apiKey: string; apiSecret: string } {
  const match = (urlStr || '').trim().match(/^cloudinary:\/\/([^:]+):([^@]+)@(.+)$/);
  if (!match) return { cloudName: '', apiKey: '', apiSecret: '' };
  return {
    apiKey: decodeURIComponent(match[1]).trim(),
    apiSecret: decodeURIComponent(match[2]).trim(),
    cloudName: decodeURIComponent(match[3]).trim()
  };
}

const cloudinaryFromUrl = parseCloudinaryUrl(process.env.CLOUDINARY_URL);

export const config = {
  port: parseInt(process.env.PORT || '5000', 10),
  nodeEnv,
  isDev: nodeEnv === 'development',
  isProd,

  // Database
  mongoUri: process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/odrealtor',
  mongoPool: parseInt(process.env.MONGO_POOL || '50', 10),

  // Security / Auth
  jwtSecret,
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
  admin: {
    email: (process.env.ADMIN_EMAIL || 'odrealtors@gmail.com').toLowerCase().trim(),
    // Salted bcrypt hash (not plaintext) used when DB admin user is absent or fallback configured
    passwordHash:
      process.env.ADMIN_PASSWORD_HASH ||
      '$2b$10$vXL1UylrWYViXDK/hPKSnOKd9L5mOsfdSVc2.DiFIj7zoHCSTfOWq',
  },

  // CORS
  allowedOrigins: (process.env.ALLOWED_ORIGINS || '')
    .split(',')
    .map(origin => origin.trim())
    .filter(Boolean)
    .concat([
      'http://localhost:3000',
      'http://localhost:3001',
      'https://odrealtor.com',
      'https://www.odrealtor.com',
      'https://odrealtors.com',
      'https://www.odrealtors.com'
    ]),

  // Rate Limiting
  rateLimitDisabled: process.env.RATE_LIMIT_DISABLED === '1',

  // Redis (Optional)
  redisUrl: process.env.REDIS_URL || '',

  // Company Contacts (Centralized defaults for Odisha Real Estate)
  contacts: {
    phone: process.env.COMPANY_PHONE || '+91 94370 00000',
    whatsapp: process.env.COMPANY_WHATSAPP || '919437000000',
    email: process.env.COMPANY_EMAIL || 'support@odrealtor.com',
    reraRegistration: process.env.RERA_REGISTRATION || 'RP/19/2024/00001 (ORERA Odisha)'
  },

  // Cloudinary Signed Uploads (supports individual vars or single CLOUDINARY_URL)
  cloudinary: {
    cloudName: (process.env.CLOUDINARY_CLOUD_NAME || cloudinaryFromUrl.cloudName).trim(),
    apiKey: (process.env.CLOUDINARY_API_KEY || cloudinaryFromUrl.apiKey).trim(),
    apiSecret: (process.env.CLOUDINARY_API_SECRET || cloudinaryFromUrl.apiSecret).trim()
  }
};

export default config;
