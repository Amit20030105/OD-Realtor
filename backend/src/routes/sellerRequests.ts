import { Router } from 'express';
import { getAll, getById, create, updateStatus, remove } from '../controllers/sellerRequests';
import { auth } from '../middleware/auth';

const router = Router();

// Public seller property submission
router.post('/', create);

// Admin review & approval routes
router.get('/', auth, getAll);
router.get('/:id', auth, getById);
router.patch('/:id/status', auth, updateStatus);
router.delete('/:id', auth, remove);

export default router;
