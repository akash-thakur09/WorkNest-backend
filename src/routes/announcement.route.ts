import { Router } from 'express';
import { body, param } from 'express-validator';
import {
  createAnnouncement,
  getAllAnnouncements,
  deleteAnnouncement,
} from '../controllers/announcement.controller';
import { authorizeRoles } from '../middleware/rbac.middleware';
import { protect } from '../middleware/auth.middleware';
import { validateRequest } from '../middleware/validateRequest';

const router = Router();

// POST /api/announcements → Create a new announcement
router.post(
  '/',
  protect,
  authorizeRoles('Admin', 'HR'),
  [
    body('title').isString().trim().notEmpty().withMessage('title is required'),
    body('message').isString().trim().notEmpty().withMessage('message is required'),
    body('visibility')
      .isIn(['All', 'Managers', 'Employees'])
      .withMessage('visibility must be All, Managers or Employees'),
    body('expiryDate').isISO8601().withMessage('expiryDate must be a valid date'),
  ],
  validateRequest,
  createAnnouncement
);

// GET /api/announcements → Get all announcements (for Admin, HR)
router.get('/', protect, authorizeRoles('Admin', 'HR'), getAllAnnouncements);

// DELETE /api/announcements/:id → Delete announcement by ID
router.delete(
  '/:id',
  protect,
  authorizeRoles('Admin', 'HR'),
  [param('id').isMongoId()],
  validateRequest,
  deleteAnnouncement
);

export default router;
