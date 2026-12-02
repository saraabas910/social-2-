import { Router } from "express";
import { container } from "tsyringe";
import { TOKENS } from "../../lib/di/tokens.js";
import { AuthController } from "./controller/auth.controller.js";
const authRouter = Router();

const authController = container.resolve<AuthController>(TOKENS.authController);

authRouter.post('/register', authController.register);
authRouter.post('/verify-account', authController.verifyAccount);
authRouter.post('/login', authController.login);
authRouter.post('/resend-otp', authController.resendOTP);
authRouter.post('/change-password', authController.changePassword);
export default authRouter;