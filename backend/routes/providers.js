import { Router } from 'express';
import { providers } from '../data/providers.js';

const router = Router();

router.get('/', (req, res) => res.status(200).json(providers));

export default router;
