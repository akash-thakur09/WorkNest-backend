import { Router } from 'express';
import { body, param } from 'express-validator';
import {
    applyLeave,
    updateLeave,
    deleteLeave,
    getAllLeaveRequestsByHR,
    getLeavesByManagerId,
    approveLeaveByManager,
    getLeavesByEmployeeId,
} from '../controllers/leave.controller';
import { protect } from '../middleware/auth.middleware';
import { authorizeRoles } from '../middleware/rbac.middleware';
import { validateRequest } from '../middleware/validateRequest';

const router = Router();

// Leave Routes for Employee
router.post(
  '/applyLeave/:employeeId',
  protect,
  [
    body('fromDate').isISO8601().withMessage('fromDate must be a valid date'),
    body('toDate').isISO8601().withMessage('toDate must be a valid date'),
    body('leaveType')
      .isIn(['Sick', 'Casual', 'Annual'])
      .withMessage('leaveType must be Sick, Casual or Annual'),
    body('reason').isString().trim().notEmpty().withMessage('reason is required'),
  ],
  validateRequest,
  applyLeave
);

router.get('/getMyLeaves/:employeeId', protect, getLeavesByEmployeeId);

router.put(
  '/updateLeaveRequest/:id',
  protect,
  [param('id').isMongoId(), body('reason').optional().isString().trim()],
  validateRequest,
  updateLeave
);

router.delete('/deleteLeaveRequest/:id', protect, deleteLeave);

// Leave Routes for HR
router.get('/getAllLeaveRequests', protect, authorizeRoles('Admin', 'HR'), getAllLeaveRequestsByHR);

// Leave Routes for Manager
router.get('/getLeavesByManagerId/:managerId', protect, authorizeRoles('Manager'), getLeavesByManagerId);
router.put(
  '/approveLeaveByManager/:id',
  protect,
  authorizeRoles('Manager'),
  [param('id').isMongoId(), body('status').isIn(['Pending', 'Approved', 'Rejected'])],
  validateRequest,
  approveLeaveByManager
);

export default router;