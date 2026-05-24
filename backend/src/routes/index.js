import { Router } from 'express';
import authRoutes from './authRoutes.js';
import courseRoutes from './courseRoutes.js';
import codingRoutes from './codingRoutes.js';
import interviewRoutes from './interviewRoutes.js';
import discussionRoutes from './discussionRoutes.js';
import notificationRoutes from './notificationRoutes.js';
import adminRoutes from './adminRoutes.js';

const router = Router();

router.use('/auth', authRoutes);
router.use('/courses', courseRoutes);
router.use('/coding', codingRoutes);
router.use('/interviews', interviewRoutes);
router.use('/discussions', discussionRoutes);
router.use('/notifications', notificationRoutes);
router.use('/admin', adminRoutes);

export default router;
