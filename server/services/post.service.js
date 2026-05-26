import { Post } from '../models/post.model.js';
import { User } from '../models/user.model.js';
import { AppError } from '../utils/AppError.js';
import { createNotification } from './notification.service.js';

const authorPopulate = { path: 'author', select: 'name username avatar' };

const mapPost = (post, currentUserId) => ({
  id: post._id,
  content: post.content,
  image: post.image,
  likesCount: post.likes.length,
  isLiked: currentUserId
    ? post.likes.some((id) => id.toString() === currentUserId.toString())
    : false,
  author: post.author,
  createdAt: post.createdAt,
  updatedAt: post.updatedAt,
});

export const createPost = async (authorId, { content, image }) => {
  const post = await Post.create({ author: authorId, content, image: image || '' });
  await post.populate(authorPopulate);
  return mapPost(post, authorId);
};

export const getFeed = async (userId, { page, limit }) => {
  const currentUser = await User.findById(userId).select('following');
  const authorIds = [userId, ...currentUser.following.map((id) => id.toString())];
  const skip = (page - 1) * limit;

  const [posts, total] = await Promise.all([
    Post.find({ author: { $in: authorIds } })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .populate(authorPopulate),
    Post.countDocuments({ author: { $in: authorIds } }),
  ]);

  return {
    posts: posts.map((p) => mapPost(p, userId)),
    total,
    page,
    pages: Math.ceil(total / limit),
  };
};

export const getPostsByUser = async (profileUserId, currentUserId, { page, limit }) => {
  const skip = (page - 1) * limit;

  const [posts, total] = await Promise.all([
    Post.find({ author: profileUserId })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .populate(authorPopulate),
    Post.countDocuments({ author: profileUserId }),
  ]);

  return {
    posts: posts.map((p) => mapPost(p, currentUserId)),
    total,
    page,
    pages: Math.ceil(total / limit),
  };
};

export const toggleLike = async (postId, userId) => {
  const post = await Post.findById(postId).populate('author', 'name username');

  if (!post) {
    throw new AppError('Post not found', 404);
  }

  const likedIndex = post.likes.findIndex((id) => id.toString() === userId.toString());
  const isLiked = likedIndex >= 0;

  if (isLiked) {
    post.likes.splice(likedIndex, 1);
  } else {
    post.likes.push(userId);
    const liker = await User.findById(userId).select('name');
    await createNotification({
      recipientId: post.author._id,
      senderId: userId,
      type: 'like',
      postId: post._id,
      message: `${liker.name} liked your post`,
    });
  }

  await post.save();
  await post.populate(authorPopulate);

  return mapPost(post, userId);
};

export const deletePost = async (postId, userId, isAdmin) => {
  const post = await Post.findById(postId);

  if (!post) {
    throw new AppError('Post not found', 404);
  }

  if (post.author.toString() !== userId.toString() && !isAdmin) {
    throw new AppError('Not allowed to delete this post', 403);
  }

  await post.deleteOne();
};
