import { Router } from 'express';
import { getAnalytics } from '../controllers/adminController.js';
import { authorize, protect } from '../middleware/auth.js';

const router = Router();
router.get('/analytics', protect, authorize('admin'), getAnalytics);
export default router;
