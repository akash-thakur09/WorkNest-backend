import { Request, Response, NextFunction } from 'express';
import { authorizeRoles } from '../../middleware/rbac.middleware';

describe('authorizeRoles middleware', () => {
  let req: Partial<Request>;
  let res: Partial<Response>;
  let next: NextFunction;
  let statusMock: jest.Mock;
  let jsonMock: jest.Mock;

  beforeEach(() => {
    req = {};
    jsonMock = jest.fn();
    statusMock = jest.fn().mockReturnValue({ json: jsonMock });
    res = {
      status: statusMock,
      json: jsonMock,
    };
    next = jest.fn();
  });

  it('returns 403 when role is missing on request', () => {
    const middleware = authorizeRoles('Admin');

    middleware(req as Request, res as Response, next);

    expect(statusMock).toHaveBeenCalledWith(403);
    expect(jsonMock).toHaveBeenCalledWith({ message: 'Role not found in request' });
    expect(next).not.toHaveBeenCalled();
  });

  it('returns 403 when role is not allowed', () => {
    const middleware = authorizeRoles('Admin');
    req.role = 'Employee';

    middleware(req as Request, res as Response, next);

    expect(statusMock).toHaveBeenCalledWith(403);
    expect(jsonMock).toHaveBeenCalledWith({
      message: 'Access denied. Required roles: Admin',
      currentRole: 'Employee',
    });
    expect(next).not.toHaveBeenCalled();
  });

  it('calls next when role is allowed', () => {
    const middleware = authorizeRoles('Admin', 'HR');
    req.role = 'HR';

    middleware(req as Request, res as Response, next);

    expect(next).toHaveBeenCalled();
  });
});

