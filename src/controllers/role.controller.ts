import { Request, Response } from 'express';
import RoleModel from '../models/Role.model';
import { handleControllerError } from '../utils/handleControllerError';

// 1️⃣ Create Role
export const createRole = async (req: Request, res: Response) => {
  try {
    const { name, description } = req.body;

    const existing = await RoleModel.findOne({ name });
    if (existing) {
      return res.status(400).json({ message: 'Role already exists' });
    }

    const role = await RoleModel.create({ name, description });

    return res.status(201).json({ message: 'Role created', role });
  } catch (error) {
    return handleControllerError(res, error, 'Failed to create role');
  }
};

// 2️⃣ Get All Roles
export const getAllRoles = async (_req: Request, res: Response) => {
  try {
    const roles = await RoleModel.find().sort({ createdAt: -1 });
    return res.status(200).json({ message: 'All roles', roles });
  } catch (error) {
    return handleControllerError(res, error, 'Failed to fetch roles');
  }
};

// 3️⃣ Update Role
export const updateRole = async (req: Request, res: Response) => {
  try {
    const { name, description } = req.body;
    const { id } = req.params;

    const updated = await RoleModel.findByIdAndUpdate(
      id,
      { name, description },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ message: 'Role not found' });
    }

    return res.status(200).json({ message: 'Role updated', role: updated });
  } catch (error) {
    return handleControllerError(res, error, 'Failed to update role');
  }
};

// 4️⃣ Delete Role
export const deleteRole = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const deleted = await RoleModel.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ message: 'Role not found' });
    }

    return res.status(200).json({ message: 'Role deleted' });
  } catch (error) {
    return handleControllerError(res, error, 'Failed to delete role');
  }
};
