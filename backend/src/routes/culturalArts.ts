import { Router } from 'express';
import { getAll, getById, create, update, remove, toggleActive } from '../controllers/culturalArts';
import { auth } from '../middleware/auth';

const router = Router();

router.get('/', getAll);
router.get('/:id', getById);
router.post('/', auth, create);
router.put('/:id', auth, update);
router.patch('/:id/toggle', auth, toggleActive);
router.delete('/:id', auth, remove);

export default router;
