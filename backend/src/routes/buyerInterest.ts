import { Router } from 'express';
import { getAll, getById, create, updateStatus, remove } from '../controllers/buyerInterest';
import { auth } from '../middleware/auth';

const router = Router();

// Public lead submission
router.post('/', create);

// Admin lead management routes
router.get('/', auth, getAll);
router.get('/:id', auth, getById);
router.patch('/:id/status', auth, updateStatus);
router.delete('/:id', auth, remove);

export default router;
