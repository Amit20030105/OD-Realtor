import { Router } from 'express';
import { getAll, getById, create, update, updateStatus, remove } from '../controllers/enquiries';
import { auth } from '../middleware/auth';

const router = Router();

// Public lead submission
router.post('/', create);

// Admin lead management routes
router.get('/', auth, getAll);
router.get('/:id', auth, getById);
router.put('/:id', auth, update);
router.patch('/:id/status', auth, updateStatus);
router.delete('/:id', auth, remove);

export default router;
