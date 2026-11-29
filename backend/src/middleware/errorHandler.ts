import { Request, Response, NextFunction } from 'express';
import config from '../config/env';

export const errorHandler = (err: any, req: Request, res: Response, _next: NextFunction) => {
  console.error(`[Error] ${req.method} ${req.url}:`, err);

  const statusCode = typeof err.statusCode === 'number' ? err.statusCode : 500;
  const isCorsError = err.message === 'Not allowed by CORS';
  const finalStatus = isCorsError ? 403 : statusCode;
  const message =
    finalStatus >= 500 && config.isProd
      ? 'Internal Server Error'
      : err.message || 'Internal Server Error';

  res.status(finalStatus).json({
    success: false,
    error: message,
    ...(config.isDev && { stack: err.stack })
  });
};
