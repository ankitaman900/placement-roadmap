import { Router } from 'express';
import { bookInterview, getMyInterviews, updateInterview } from '../controllers/interviewController.js';
import { authorize, protect } from '../middleware/auth.js';

const router = Router();
router.post('/', protect, authorize('student'), bookInterview);
router.get('/me', protect, authorize('student'), getMyInterviews);
router.patch('/:id', protect, authorize('admin', 'instructor'), updateInterview);
export default router;
