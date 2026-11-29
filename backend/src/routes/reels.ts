import { Router } from 'express';
import { getAll, getById, create, update, remove, toggleActive, reorder } from '../controllers/reels';
import { auth } from '../middleware/auth';

const router = Router();

// Public read routes
router.get('/', getAll);
router.get('/:id', getById);

// Admin write routes
router.post('/', auth, create);
router.put('/:id', auth, update);
router.delete('/:id', auth, remove);
router.patch('/:id/toggle-active', auth, toggleActive);
router.patch('/:id/order', auth, reorder);

export default router;
