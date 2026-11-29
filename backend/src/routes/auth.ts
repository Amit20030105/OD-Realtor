import { Router } from 'express';
import { login, verifyAuth } from '../controllers/auth';

const router = Router();

router.post('/login', login);
router.get('/verify', verifyAuth);

export default router;
