import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import mongoose from 'mongoose';
import rateLimit from 'express-rate-limit';
import config from './config/env';

const app = express();

// Hide Express signature & configure proxy awareness
app.disable('x-powered-by');
app.set('trust proxy', 2);

// Security HTTP Headers
app.use(
  helmet({
    crossOriginResourcePolicy: { policy: 'cross-origin' },
    contentSecurityPolicy: false, // API server returns JSON; frontend enforces CSP/frame headers
  })
);

// Strict Hostname-Validated CORS
function isOriginAllowed(origin: string): boolean {
  if (config.allowedOrigins.includes(origin)) return true;
  try {
    const parsed = new URL(origin);
    const host = parsed.hostname.toLowerCase();
    if (
      parsed.protocol === 'https:' &&
      (host === 'odrealtor.com' ||
        host.endsWith('.odrealtor.com') ||
        host === 'odrealtors.com' ||
        host.endsWith('.odrealtors.com'))
    ) {
      return true;
    }
    if (config.isDev && (host === 'localhost' || host === '127.0.0.1')) {
      return true;
    }
  } catch {
    return false;
  }
  return false;
}

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || isOriginAllowed(origin)) {
        return callback(null, true);
      }
      if (config.isDev) {
        return callback(null, true);
      }
      return callback(new Error('Not allowed by CORS'));
    },
    credentials: true
  })
);

app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true, limit: '2mb' }));

// General Rate Limiter
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 1000,
  standardHeaders: true,
  legacyHeaders: false,
});

// Strict Auth & Lead Spam Rate Limiter
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 30,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, error: 'Too many authentication attempts. Please try again later.' }
});

if (!config.rateLimitDisabled) {
  app.use('/api', limiter);
  app.use('/api/auth/login', authLimiter);
}

// Connect MongoDB with Auto-Retry
const connectDB = async () => {
  try {
    await mongoose.connect(config.mongoUri, {
      maxPoolSize: config.mongoPool,
      serverSelectionTimeoutMS: 5000
    });
    console.log(`Connected to MongoDB [${config.nodeEnv}]`);
  } catch (err: any) {
    console.error(`MongoDB connection failed: ${err.message}`);
    setTimeout(connectDB, 5000);
  }
};
connectDB();

// Routes
import propertyRoutes from './routes/property';
import adRoutes from './routes/ads';
import galleryRoutes from './routes/gallery';
import reelRoutes from './routes/reels';
import blogRoutes from './routes/blogs';
import enquiryRoutes from './routes/enquiries';
import teamRoutes from './routes/team';
import buyerInterestRoutes from './routes/buyerInterest';
import sellerRequestRoutes from './routes/sellerRequests';
import buyerContactRoutes from './routes/buyerContacts';
import culturalArtsRoutes from './routes/culturalArts';
import authRoutes from './routes/auth';
import uploadRoutes from './routes/upload';
import { errorHandler } from './middleware/errorHandler';

app.use('/api/properties', propertyRoutes);
app.use('/api/ads', adRoutes);
app.use('/api/gallery', galleryRoutes);
app.use('/api/reels', reelRoutes);
app.use('/api/blogs', blogRoutes);
app.use('/api/enquiries', enquiryRoutes);
app.use('/api/team', teamRoutes);
app.use('/api/buyer-interest', buyerInterestRoutes);
app.use('/api/seller-requests', sellerRequestRoutes);
app.use('/api/buyer-contacts', buyerContactRoutes);
app.use('/api/cultural-arts', culturalArtsRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/upload', uploadRoutes);

app.get('/', (_req, res) => {
  res.json({
    success: true,
    message: 'OD Realtor & OD Realtors Group API v2.0 is running',
    health: '/api',
    timestamp: new Date().toISOString()
  });
});

app.get('/api', (_req, res) => {
  res.json({
    success: true,
    message: 'OD Realtor & OD Realtors Group API v2.0 is running',
    timestamp: new Date().toISOString()
  });
});

app.use(errorHandler);

// Only start HTTP listener when executed directly (allows importing app in tests without port collision)
if (require.main === module) {
  app.listen(config.port, () => {
    console.log(`OD Realtor Server running on port ${config.port} [${config.nodeEnv}]`);
  });
}

export default app;
