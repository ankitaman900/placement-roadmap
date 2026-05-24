import { Router } from 'express';
import { addReply, createDiscussion, listDiscussions } from '../controllers/discussionController.js';
import { protect } from '../middleware/auth.js';

const router = Router();
router.get('/', listDiscussions);
router.post('/', protect, createDiscussion);
router.post('/:id/replies', protect, addReply);
export default router;
