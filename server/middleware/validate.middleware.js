import { AppError } from '../utils/AppError.js';

export const validate = (schema) => (req, res, next) => {
  const result = schema.safeParse({
    body: req.body,
    params: req.params,
    query: req.query,
  });

  if (!result.success) {
    const message = result.error.errors.map((e) => e.message).join(', ');
    throw new AppError(message, 400);
  }

  const { body, params, query } = result.data;
  if (body) req.body = body;
  if (params) req.params = params;
  if (query) req.query = query;

  next();
};
