import { Response } from 'express';

const isProd = process.env.NODE_ENV === 'production';

export function handleControllerError(
  res: Response,
  error: unknown,
  fallbackMessage = 'Server error'
): Response {
  // Central place to log errors from controllers
  // In a real app this would go to a logger (Winston, Pino, etc.)
  // eslint-disable-next-line no-console
  console.error(fallbackMessage, error);

  if (!isProd && error instanceof Error) {
    return res.status(500).json({
      message: fallbackMessage,
      error: error.message,
    });
  }

  return res.status(500).json({ message: fallbackMessage });
}

