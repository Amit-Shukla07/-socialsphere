import { z } from 'zod';

export const updateProfileSchema = z.object({
  body: z.object({
    name: z.string().min(2).max(80).optional(),
    bio: z.string().max(280).optional(),
    avatar: z.string().url('Avatar must be a valid URL').or(z.literal('')).optional(),
  }),
});

export const userIdParamSchema = z.object({
  params: z.object({
    userId: z.string().length(24, 'Invalid user id'),
  }),
});

export const searchUsersSchema = z.object({
  query: z.object({
    q: z.string().min(1, 'Search query is required').max(50),
    page: z.coerce.number().int().positive().optional().default(1),
    limit: z.coerce.number().int().positive().max(50).optional().default(10),
  }),
});
