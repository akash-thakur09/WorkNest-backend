import { Request, Response } from 'express';
import LeaveModel from '../models/Leave.model';
import { handleControllerError } from '../utils/handleControllerError';
import { getPaginationParams } from '../utils/pagination';

// Leave controller for Employee { Apply, update, delete the leave request}

// Apply leave request
// POST /api/leave
export const applyLeave = async (req: Request, res: Response) => {
  try {
    const employeeId = req.params.employeeId; // from auth middleware
    const { fromDate, toDate, leaveType, reason } = req.body;
    
    const newLeave = await LeaveModel.create({
<<<<<<< Updated upstream
      employeeId: employeeId, // from auth middleware
=======
      employeeId: req.userId, // from auth middleware
>>>>>>> Stashed changes
      managerId: req.body.managerId, // assuming managerId is passed in the request body
      fromDate,
      toDate,
      leaveType,
      reason,
      status: 'Pending',
      appliedAt: new Date(),
    });

    return res.status(201).json({
      message: 'Leave request submitted',
      leave: newLeave,
    });
  } catch (error) {
    return handleControllerError(res, error, 'Failed to submit leave request');
  }
};

// update leave request{only date, leave type and reason of the leave requests}
// PUT /api/leave/:id
export const updateLeave = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { fromDate, toDate, leaveType, reason } = req.body;

    const updatedLeave = await LeaveModel.findByIdAndUpdate(
      id,
      { fromDate, toDate, leaveType, reason },
      { new: true }
    );

    if (!updatedLeave) {
      return res.status(404).json({ message: 'Leave request not found' });
    }

    return res.status(200).json({
      message: 'Leave request updated',
      leave: updatedLeave,
    });
  } catch (error) {
    return handleControllerError(res, error, 'Failed to update leave request');
  }
};

// Delete leave request by Employee
// DELETE /api/leave/:id
export const deleteLeave = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const deletedLeave = await LeaveModel.findByIdAndDelete(id);

    if (!deletedLeave) {
      return res.status(404).json({ message: 'Leave request not found' });
    }

    return res.status(200).json({ message: 'Leave request deleted' });
  } catch (error) {
    return handleControllerError(res, error, 'Failed to delete leave request');
  }
};

// Get all leaves requested by an employee
// GET /api/leave/getMyLeaves/:employeeId 
export const getLeavesByEmployeeId = async (req: Request, res: Response) => {
  try {
    const employeeId = req.params.employeeId;

    const leaves = await LeaveModel.find({ employeeId })
      .populate('managerId', 'fullName email role')
      .sort({ appliedAt: -1 });

    if (!leaves || leaves.length === 0) {
      return res.status(404).json({ message: 'No leave requests found for this employee.' });
    }

    res.status(200).json({
      message: 'Leave requests fetched successfully',
      count: leaves.length,
      data: leaves,
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err });
  }
};


// Leave controller for Manager { get all leaves requested by employees under a manager, approve or reject leave requests}

// get all leaves which requested by all employee to a particular manager
// get /api/leave/manager/:managerId
export const getLeavesByManagerId = async (req: Request, res: Response) => {
  try {
<<<<<<< Updated upstream
    const { managerId } = req.params;
    
    const leaves = await LeaveModel.find({ managerId: managerId });
    
    res.status(200).json({
=======
    const managerId = req.userId;

    const leaves = await LeaveModel.find({ managerId });

    return res.status(200).json({
>>>>>>> Stashed changes
      message: 'Leave requests fetched',
      leaves,
    });
  } catch (error) {
    return handleControllerError(res, error, 'Failed to fetch leave requests for manager');
  }
};

// Approve or reject leave request by Manager
// PUT /api/leave/:id/approve
export const approveLeaveByManager = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const updatedLeave = await LeaveModel.findByIdAndUpdate(
      id,
      { status, updatedBy: req.userId },
      { new: true }
    );

    if (!updatedLeave) {
      return res.status(404).json({ message: 'Leave request not found' });
    }

    return res.status(200).json({
      message: 'Leave request updated',
      leave: updatedLeave,
    });
  } catch (error) {
    return handleControllerError(res, error, 'Failed to approve leave request');
  }
};

// get all leaves requests for HR {rejected, approved, pending all}
// GET /api/leave/all-leave-requests
export const getAllLeaveRequestsByHR = async (req: Request, res: Response) => {
  try {
    const { page, limit, skip } = getPaginationParams(req.query.page, req.query.limit, 20, 100);

    const [leaves, total] = await Promise.all([
      LeaveModel.find()
        .populate('employeeId', 'fullName email role')
        .populate('updatedBy', 'fullName email role')
        .sort({ appliedAt: -1 })
        .skip(skip)
        .limit(limit),
      LeaveModel.countDocuments(),
    ]);

    return res.status(200).json({
      message: 'All leave requests fetched successfully',
      page,
      limit,
      total,
      count: leaves.length,
      data: leaves,
    });
  } catch (error) {
    return handleControllerError(res, error, 'Failed to fetch leave requests');
  }
};


