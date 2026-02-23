import { Request, Response } from 'express';
import UserModel from '../models/User.model';
import { handleControllerError } from '../utils/handleControllerError';

// Get employee details by ID
export const getEmployeeDetails = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const user = await UserModel.findById(id).select('-passwordHash');
    if (!user) {
      return res.status(404).json({ message: 'Employee not found' });
    }

    return res.status(200).json({
      message: 'Employee details retrieved successfully',
      user,
    });
  } catch (err) {
    return handleControllerError(res, err, 'Failed to fetch employee details');
  }
};

// Update employee details
export const updateEmployee = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;


    const updatedData = {
      fullName: req.body.fullName,
      email: req.body.email,
      phone: req.body.phone,
      role: req.body.role,
      departmentId: req.body.departmentId,
      managerId: req.body.managerId,
      profilePicUrl: req.body.profilePicUrl,
    };

    const updatedUser = await UserModel.findByIdAndUpdate(id, updatedData, {
      new: true, // return the updated document
      runValidators: true,
    });

    if (!updatedUser) {
      return res.status(404).json({ message: 'Employee not found' });
    }

    return res.status(200).json({
      message: 'Employee updated successfully',
      user: updatedUser,
    });
  } catch (error) {
    return handleControllerError(res, error, 'Failed to update employee');
  }
};

export const deleteEmployee = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const deletedUser = await UserModel.findByIdAndDelete(id);

    if (!deletedUser) {
      return res.status(404).json({ message: 'Employee not found' });
    }

    return res.status(200).json({
      message: 'Employee deleted successfully',
      user: deletedUser,
    });
  } catch (error) {
    return handleControllerError(res, error, 'Failed to delete employee');
  }
};