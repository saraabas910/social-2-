import {container} from 'tsyringe';
import { UserRepository } from '../../modules/user/user.repository.js';
import { UserService } from '../../modules/user/user.service.js';
import { UserController } from '../../modules/user/user.controller.js';
import { PostRepository } from '../../modules/post/repository/post.repository.js';
import { PostService } from '../../modules/post/service/post.service.js';
import { PostController } from '../../modules/post/controller/post.controller.js';
import { CommentRepository } from '../../modules/comment/repository/comment.repository.js';
import { CommentService } from '../../modules/comment/service/comment.service.js';
import { CommentController } from '../../modules/comment/controller/comment.controller.js';

import { TOKENS } from './tokens.js';   
import { s3Cloud } from '../cloud/init.js';
import { cacheProvider } from '../cache/init.js';
import { mailjetProvider } from '../email/init.js';
import { AuthRepository } from '../../modules/auth/repository/auth.repository.js';
import { AuthService } from '../../modules/auth/service/auth.service.js';
import { AuthController } from '../../modules/auth/controller/auth.controller.js';

//auth
container.registerSingleton(TOKENS.authService, AuthService);
container.registerSingleton(TOKENS.authController, AuthController);
container.registerSingleton(TOKENS.authRepository, AuthRepository);
//users
container.registerSingleton(TOKENS.UserRepository, UserRepository );
container.registerSingleton(TOKENS.UserService, UserService);
container.registerSingleton(TOKENS.UserController, UserController);

//posts

container.registerSingleton(TOKENS.PostRepository, PostRepository );
container.registerSingleton(TOKENS.PostService, PostService);
container.registerSingleton(TOKENS.PostController, PostController);

//comment 

container.registerSingleton(TOKENS.CommentRepository, CommentRepository );
container.registerSingleton(TOKENS.CommentService, CommentService);
container.registerSingleton(TOKENS.CommentController, CommentController);


//utils
container.registerInstance(TOKENS.s3Cloud, s3Cloud);
container.registerInstance(TOKENS.cacheProvider, cacheProvider);
container.registerInstance(TOKENS.mailjetProvider, mailjetProvider);
export default container;