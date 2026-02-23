import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import UserModel from '../models/User.model';

// Extend Request to include custom fields
declare global {
  namespace Express {
    interface Request {
      employeeId?: string;
      role?: string;
      userId?: string;
      userRole?: string;
      isAdmin?: boolean;
      isHR?: boolean;
      isManager?: boolean;
      isEmployee?: boolean;
    }
  }
}

interface DecodedToken {
  employeeId: string;
  role: string;
  iat: number;
  exp: number;
}

export const protect = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const authHeader = req.headers.authorization ?? '';
    const [, token] = authHeader.split(' ');

    if (!token) {
      return res.status(401).json({ message: 'No token, access denied' });
    }

    const secret = process.env.JWT_SECRET_KEY;
    if (!secret) {
      return res.status(500).json({ message: 'JWT secret is not configured on the server' });
    }

    const decoded = jwt.verify(token, secret) as DecodedToken;
    const user = await UserModel.findById(decoded.employeeId).select('-passwordHash');

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const userId = user._id.toString();

    // Attach identity and role in a consistent way
    req.employeeId = userId;
    req.role = user.role;
    req.userId = userId;
    req.userRole = user.role;

    // Role-based booleans for convenience
    req.isAdmin = user.role === 'Admin';
    req.isHR = user.role === 'HR';
    req.isManager = user.role === 'Manager';
    req.isEmployee = user.role === 'Employee';

    next();
  } catch (err: unknown) {
    console.log('Caught error in protect middleware:', err);
    return res.status(401).json({ message: 'Invalid token' });
  }
};

