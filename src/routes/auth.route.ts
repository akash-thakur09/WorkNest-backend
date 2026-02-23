import { Router } from 'express';
import { body } from 'express-validator';
import { registerEmployee, loginEmployee } from '../controllers/auth.controller';
import { validateRequest } from '../middleware/validateRequest';

const router = Router();

router.post(
  '/register',
  [
    body('fullName').isString().trim().notEmpty().withMessage('Full name is required'),
    body('email').isEmail().withMessage('Valid email is required'),
    body('password')
      .isString()
      .isLength({ min: 8 })
      .withMessage('Password must be at least 8 characters'),
    body('role')
      .isIn(['Admin', 'HR', 'Manager', 'Employee'])
      .withMessage('Role must be a valid system role'),
    body('joiningDate').isISO8601().withMessage('joiningDate must be a valid date'),
  ],
  validateRequest,
  registerEmployee
);

router.post(
  '/login',
  [
    body('email').isEmail().withMessage('Valid email is required'),
    body('password').isString().notEmpty().withMessage('Password is required'),
  ],
  validateRequest,
  loginEmployee
);

export default router;
