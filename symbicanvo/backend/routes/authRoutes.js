import { Router } from 'express';
import { body } from 'express-validator';
import { signup, login, me } from '../controllers/authController.js';
import { protect } from '../middleware/authMiddleware.js';


const router = Router();


router.post(
'/signup',
[
body('name').notEmpty().withMessage('Name is required'),
body('email').isEmail().withMessage('Provide a valid email'),
body('password').isLength({ min: 6 }).withMessage('Min 6 characters')
],
signup
);


router.post(
'/login',
[
body('email').isEmail().withMessage('Provide a valid email'),
body('password').notEmpty().withMessage('Password is required')
],
login
);


router.get('/me', protect, me);


export default router;