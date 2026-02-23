import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import UserModel from '../models/User.model';
import { generateToken } from '../utils/generateToken';
import { handleControllerError } from '../utils/handleControllerError';

// Register a new employee
export const registerEmployee = async (req: Request, res: Response) => {
  try {
    const { fullName, email, password, role, joiningDate } = req.body;

    const existingUser = await UserModel.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    const newUser = await UserModel.create({
      fullName,
      email,
      passwordHash: hashedPassword,
      role,
      joiningDate,
    });

    const token = generateToken(newUser._id.toString(), newUser.role);

    return res.status(201).json({
      message: 'User registered successfully',
      token,
      user: {
        id: newUser._id,
        fullName: newUser.fullName,
        email: newUser.email,
        role: newUser.role,
      },
    });
  } catch (error) {
    return handleControllerError(res, error, 'Failed to register user');
  }
};

// Login an existing employee
export const loginEmployee = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    const user = await UserModel.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = generateToken(user._id.toString(), user.role);

    return res.status(200).json({
      message: 'Login successful',
      token,
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        role: user.role,
        managerId: user.managerId,
      },
    });
  } catch (error) {
    return handleControllerError(res, error, 'Failed to login');
  }
};

