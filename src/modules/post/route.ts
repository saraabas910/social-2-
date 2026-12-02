import { Router } from 'express';
import { guard } from '../../lib/auth/guard.js';
import container  from '../../lib/di/container.js';
import { PostController } from './controller/post.controller.js';


const postController = container.resolve<PostController>(PostController);
const router = Router();

router.post('/', guard, postController.createPost);

router.get('/', guard, postController.getAllPosts);

router.get('/:postId', guard, postController.getSinglePost);

router.patch('/:postId', guard, postController.updatePost);

router.delete('/:postId', guard, postController.deletePost);

export default router;