import { Comment } from '../models/comment.model.js';
import { Post } from '../models/post.model.js';
import { User } from '../models/user.model.js';
import { AppError } from '../utils/AppError.js';
import { createNotification } from './notification.service.js';

export const addComment = async (postId, authorId, text) => {
  const post = await Post.findById(postId);

  if (!post) {
    throw new AppError('Post not found', 404);
  }

  const comment = await Comment.create({ post: postId, author: authorId, text });
  await comment.populate('author', 'name username avatar');

  const author = await User.findById(authorId).select('name');
  await createNotification({
    recipientId: post.author,
    senderId: authorId,
    type: 'comment',
    postId,
    message: `${author.name} commented on your post`,
  });

  return {
    id: comment._id,
    text: comment.text,
    author: comment.author,
    createdAt: comment.createdAt,
  };
};

export const getComments = async (postId, { page = 1, limit = 20 }) => {
  const skip = (page - 1) * limit;

  const [comments, total] = await Promise.all([
    Comment.find({ post: postId })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .populate('author', 'name username avatar'),
    Comment.countDocuments({ post: postId }),
  ]);

  return {
    comments: comments.map((c) => ({
      id: c._id,
      text: c.text,
      author: c.author,
      createdAt: c.createdAt,
    })),
    total,
    page,
    pages: Math.ceil(total / limit),
  };
};
