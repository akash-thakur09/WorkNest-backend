import { Router } from 'express';
<<<<<<< Updated upstream
import { updateEmployee,deleteEmployee, getEmployeeDetails } from '../controllers/employee.controller';
=======
import { body, param } from 'express-validator';
import { updateEmployee, deleteEmployee } from '../controllers/employee.controller';
>>>>>>> Stashed changes
import { protect } from '../middleware/auth.middleware';
import { authorizeRoles } from '../middleware/rbac.middleware';
import { validateRequest } from '../middleware/validateRequest';

const router = Router();
<<<<<<< Updated upstream
router.put('/update-employee-details/:id', protect, updateEmployee);
router.get('/get-employee-details/:id', getEmployeeDetails);
router.delete('/delete-employee/:id', protect, authorizeRoles('Admin'), deleteEmployee);
=======
>>>>>>> Stashed changes

router.put(
  '/update-employee-details/:id',
  protect,
  authorizeRoles('Admin', 'HR'),
  [
    param('id').isMongoId(),
    body('email').optional().isEmail().withMessage('Valid email is required'),
    body('fullName').optional().isString().trim(),
    body('role').optional().isIn(['Admin', 'HR', 'Manager', 'Employee']),
  ],
  validateRequest,
  updateEmployee
);

router.delete(
  '/delete-employee/:id',
  protect,
  authorizeRoles('Admin'),
  [param('id').isMongoId()],
  validateRequest,
  deleteEmployee
);

export default router;