export const TOKENS ={

    authService: Symbol('authService'),
    authController: Symbol('authController'),
    authRepository: Symbol('authRepository'),

    
    UserRepository: Symbol('UserRepository'),
    UserService: Symbol('UserService'),
    UserController: Symbol('UserController'),
    
    PostRepository: Symbol('PostRepository'),
    PostService: Symbol('PostService'),
    PostController: Symbol('PostController'),

    CommentRepository: Symbol('CommentRepository'),
    CommentService: Symbol('CommentService'),
    CommentController: Symbol('CommentController'),

    s3Cloud: Symbol('s3Cloud'),
    cacheProvider: Symbol('cacheProvider'),
    mailjetProvider: Symbol('mailjetProvider')
}