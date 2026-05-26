import { z } from 'zod';

export const createPostSchema = z.object({
  body: z.object({
    content: z.string().min(1, 'Post content is required').max(2000),
    image: z.string().url('Image must be a valid URL').or(z.literal('')).optional(),
  }),
});

export const postIdParamSchema = z.object({
  params: z.object({
    postId: z.string().length(24, 'Invalid post id'),
  }),
});

export const createCommentSchema = z.object({
  params: z.object({
    postId: z.string().length(24, 'Invalid post id'),
  }),
  body: z.object({
    text: z.string().min(1, 'Comment cannot be empty').max(500),
  }),
});

export const feedQuerySchema = z.object({
  query: z.object({
    page: z.coerce.number().int().positive().optional().default(1),
    limit: z.coerce.number().int().positive().max(30).optional().default(10),
  }),
});

export const userPostsSchema = z.object({
  params: z.object({
    userId: z.string().length(24, 'Invalid user id'),
  }),
  query: z.object({
    page: z.coerce.number().int().positive().optional().default(1),
    limit: z.coerce.number().int().positive().max(30).optional().default(10),
  }),
});
