import { Router } from 'express';
import { createProblem, getMySubmissions, getProblems, submitSolution } from '../controllers/codingController.js';
import { authorize, protect } from '../middleware/auth.js';

const router = Router();
router.get('/problems', getProblems);
router.post('/problems', protect, authorize('admin', 'instructor'), createProblem);
router.post('/submit', protect, submitSolution);
router.get('/submissions/me', protect, getMySubmissions);
export default router;
