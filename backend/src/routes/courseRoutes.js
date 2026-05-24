import { Router } from 'express';
import { createCourse, enrollCourse, getCourses } from '../controllers/courseController.js';
import { authorize, protect } from '../middleware/auth.js';

const router = Router();
router.get('/', getCourses);
router.post('/', protect, authorize('admin', 'instructor'), createCourse);
router.post('/:id/enroll', protect, authorize('student'), enrollCourse);
export default router;
