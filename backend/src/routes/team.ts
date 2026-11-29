import { Router } from 'express';
import { getAll, create, update, remove } from '../controllers/team';
import { auth } from '../middleware/auth';

const router = Router();

router.get('/', getAll);
router.post('/', auth, create);
router.put('/:id', auth, update);
router.delete('/:id', auth, remove);

export default router;
