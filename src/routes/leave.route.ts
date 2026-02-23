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

// leave Routes for Employee
<<<<<<< Updated upstream
router.post('/applyLeave/:employeeId', applyLeave);
router.get('/getMyLeaves/:employeeId', protect, getLeavesByEmployeeId);
router.put('/updateLeaveRequest/:id', protect, updateLeave);
=======
router.post(
  '/applyLeave',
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

router.put(
  '/updateLeaveRequest/:id',
  protect,
  [param('id').isMongoId(), body('reason').optional().isString().trim()],
  validateRequest,
  updateLeave
);
>>>>>>> Stashed changes
router.delete('/deleteLeaveRequest/:id', protect, deleteLeave);

// leave Routes for HR
router.get('/getAllLeaveRequests', protect, authorizeRoles('Admin', 'HR'), getAllLeaveRequestsByHR);

// leave Routes for Manager
<<<<<<< Updated upstream
router.get('/getLeavesByManagerId/:managerId', protect, authorizeRoles('Manager'), getLeavesByManagerId);
router.put('/approveLeaveByManager/:managerId', protect, authorizeRoles('Manager'), approveLeaveByManager);
=======
router.get('/getLeavesByManagerId', protect, authorizeRoles('Manager'), getLeavesByManagerId);
router.put(
  '/approveLeaveByManager/:id',
  protect,
  authorizeRoles('Manager'),
  [param('id').isMongoId(), body('status').isIn(['Pending', 'Approved', 'Rejected'])],
  validateRequest,
  approveLeaveByManager
);
>>>>>>> Stashed changes


export default router;