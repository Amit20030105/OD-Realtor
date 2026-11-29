import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { auth } from '../middleware/auth';
import config from '../config/env';
import {
  createAdminUploadSignature,
  createPublicSellerUploadSignature
} from '../controllers/upload';

const router = Router();

const publicUploadLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 25,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, error: 'Too many upload requests. Please try again after a few minutes.' }
});

// Admin-authenticated direct Cloudinary signature
router.post('/signature', auth, createAdminUploadSignature);

// Rate-limited public seller submission Cloudinary signature (strictly scoped folder)
if (config.rateLimitDisabled) {
  router.post('/public-signature', createPublicSellerUploadSignature);
} else {
  router.post('/public-signature', publicUploadLimiter, createPublicSellerUploadSignature);
}

export default router;
