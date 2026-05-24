import { Router } from 'express';
import { createAnnouncement, listMyNotifications } from '../controllers/notificationController.js';
import { authorize, protect } from '../middleware/auth.js';

const router = Router();
router.get('/me', protect, listMyNotifications);
router.post('/announcements', protect, authorize('admin'), createAnnouncement);
export default router;
