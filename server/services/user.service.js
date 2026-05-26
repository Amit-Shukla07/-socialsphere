import { User } from '../models/user.model.js';
import { AppError } from '../utils/AppError.js';
import { createNotification } from './notification.service.js';

const profileSelect = 'name username bio avatar role followers following createdAt';

const mapProfile = (user, currentUserId) => ({
  id: user._id,
  name: user.name,
  username: user.username,
  bio: user.bio,
  avatar: user.avatar,
  role: user.role,
  followersCount: user.followers.length,
  followingCount: user.following.length,
  isFollowing: currentUserId
    ? user.followers.some((id) => id.toString() === currentUserId.toString())
    : false,
  createdAt: user.createdAt,
});

export const getUserProfile = async (userId, currentUserId) => {
  const user = await User.findById(userId).select(profileSelect);

  if (!user) {
    throw new AppError('User not found', 404);
  }

  return mapProfile(user, currentUserId);
};

export const updateUserProfile = async (userId, updates) => {
  const user = await User.findByIdAndUpdate(userId, updates, {
    new: true,
    runValidators: true,
  }).select(profileSelect);

  return mapProfile(user, userId);
};

export const searchUsers = async (query, currentUserId, { page, limit }) => {
  const skip = (page - 1) * limit;
  const regex = new RegExp(query, 'i');

  const filter = {
    $or: [{ name: regex }, { username: regex }],
    ...(currentUserId ? { _id: { $ne: currentUserId } } : {}),
  };

  const [users, total] = await Promise.all([
    User.find(filter).select(profileSelect).skip(skip).limit(limit),
    User.countDocuments(filter),
  ]);

  return {
    users: users.map((u) => mapProfile(u, currentUserId)),
    total,
    page,
    pages: Math.ceil(total / limit),
  };
};

export const followUser = async (currentUserId, targetUserId) => {
  if (currentUserId.toString() === targetUserId.toString()) {
    throw new AppError('You cannot follow yourself', 400);
  }

  const [currentUser, targetUser] = await Promise.all([
    User.findById(currentUserId),
    User.findById(targetUserId),
  ]);

  if (!targetUser) {
    throw new AppError('User not found', 404);
  }

  const alreadyFollowing = currentUser.following.some(
    (id) => id.toString() === targetUserId.toString()
  );

  if (alreadyFollowing) {
    throw new AppError('Already following this user', 400);
  }

  currentUser.following.push(targetUserId);
  targetUser.followers.push(currentUserId);

  await Promise.all([currentUser.save(), targetUser.save()]);

  await createNotification({
    recipientId: targetUserId,
    senderId: currentUserId,
    type: 'follow',
    message: `${currentUser.name} started following you`,
  });

  return mapProfile(targetUser, currentUserId);
};

export const unfollowUser = async (currentUserId, targetUserId) => {
  const [currentUser, targetUser] = await Promise.all([
    User.findById(currentUserId),
    User.findById(targetUserId),
  ]);

  if (!targetUser) {
    throw new AppError('User not found', 404);
  }

  currentUser.following = currentUser.following.filter(
    (id) => id.toString() !== targetUserId.toString()
  );
  targetUser.followers = targetUser.followers.filter(
    (id) => id.toString() !== currentUserId.toString()
  );

  await Promise.all([currentUser.save(), targetUser.save()]);

  return mapProfile(targetUser, currentUserId);
};

export const getAdminStats = async () => {
  const [users, posts] = await Promise.all([
    User.countDocuments(),
    (await import('../models/post.model.js')).Post.countDocuments(),
  ]);

  const recentUsers = await User.find()
    .sort({ createdAt: -1 })
    .limit(8)
    .select('name username email role createdAt');

  return { users, posts, recentUsers };
};
