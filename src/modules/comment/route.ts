import { Router } from 'express';

import { guard } from '../../lib/auth/guard.js'
import container  from '../../lib/di/container.js';
import { CommentController } from './controller/comment.controller.js';

const router = Router();

const commentController = container.resolve<CommentController>(CommentController);

router.post('/:postId', guard, commentController.createComment);
router.get('/post/:postId', guard, commentController.getPostComments);
router.get('/:commentId', guard, commentController.getSingleComment);
router.patch('/:commentId', guard, commentController.updateComment);
router.delete('/:commentId', guard, commentController.deleteComment);

export default router;