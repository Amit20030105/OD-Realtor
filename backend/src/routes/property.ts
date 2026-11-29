import { Router } from 'express';
import { getProperties, getPropertyById, createProperty, updateProperty, deleteProperty } from '../controllers/property';
import { cache } from '../middleware/cache';
import { auth } from '../middleware/auth';

const router = Router();

// Public routes
router.get('/', cache(60), getProperties);
router.get('/:id', cache(60), getPropertyById);

// Admin / Write routes
router.post('/', auth, createProperty);
router.put('/:id', auth, updateProperty);
router.delete('/:id', auth, deleteProperty);

export default router;
