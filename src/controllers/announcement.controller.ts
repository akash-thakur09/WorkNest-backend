import { Request, Response } from 'express';
import AnnouncementModel from '../models/Announcement.model';
import { handleControllerError } from '../utils/handleControllerError';

// 1️⃣ Create a new announcement
export const createAnnouncement = async (req: Request, res: Response) => {
  try {
    const { title, message, visibility, expiryDate } = req.body;

    const announcement = await AnnouncementModel.create({
      title,
      message,
      visibility,
      expiryDate,
      postedBy: req.userId, // injected from protect middleware
    });

    return res.status(201).json({
      message: 'Announcement created successfully',
      data: announcement,
    });
  } catch (error) {
    return handleControllerError(res, error, 'Failed to create announcement');
  }
};

// 2️⃣ Get all announcements (Admin / HR, paginated)
export const getAllAnnouncements = async (req: Request, res: Response) => {
  try {
    const announcements = await AnnouncementModel.find()
      .populate('postedBy', 'fullName email role')
      .sort({ createdAt: -1 });

    return res.status(200).json({
      message: 'All announcements',
      count: announcements.length,
      data: announcements,
    });
  } catch (error) {
    return handleControllerError(res, error, 'Failed to fetch announcements');
  }
};

<<<<<<< Updated upstream
=======
// 3️⃣ Get announcements visible to the logged-in user
export const getVisibleAnnouncements = async (req: Request, res: Response) => {
  try {
    const userRole = req.userRole; // Injected from token in protect middleware

    const announcements = await AnnouncementModel.find({
      $or: [{ visibility: 'All' }, { visibility: userRole }],
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      message: 'Visible announcements for user',
      data: announcements,
    });
  } catch (error) {
    return handleControllerError(res, error, 'Failed to fetch visible announcements');
  }
};

>>>>>>> Stashed changes
// 4️⃣ Delete an announcement
export const deleteAnnouncement = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const announcement = await AnnouncementModel.findById(id);
    if (!announcement) {
      return res.status(404).json({ message: 'Announcement not found' });
    }

    await announcement.deleteOne();
    return res.status(200).json({ message: 'Announcement deleted successfully' });
  } catch (error) {
    return handleControllerError(res, error, 'Failed to delete announcement');
  }
};
