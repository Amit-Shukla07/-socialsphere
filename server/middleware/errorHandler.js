import { AppError } from '../utils/AppError.js';
import { env } from '../config/env.js';

const handleCastError = () => new AppError('Resource not found', 404);
const handleDuplicateKey = () => new AppError('Duplicate field value', 409);
const handleValidationError = (err) => {
  const message = Object.values(err.errors)
    .map((e) => e.message)
    .join(', ');
  return new AppError(message, 400);
};

export const errorHandler = (err, req, res, next) => {
  let error = err instanceof AppError ? err : new AppError(err.message || 'Server error', err.statusCode || 500);

  if (err.name === 'CastError') error = handleCastError();
  if (err.code === 11000) error = handleDuplicateKey();
  if (err.name === 'ValidationError') error = handleValidationError(err);
  if (err.name === 'JsonWebTokenError') error = new AppError('Invalid token', 401);
  if (err.name === 'TokenExpiredError') error = new AppError('Token expired', 401);

  const statusCode = error.statusCode || 500;

  res.status(statusCode).json({
    success: false,
    message: error.message,
    ...(env.isProduction ? {} : { stack: err.stack }),
  });
};
