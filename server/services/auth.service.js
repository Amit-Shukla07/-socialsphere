import { User } from '../models/user.model.js';
import { AppError } from '../utils/AppError.js';
import { signToken } from '../utils/token.js';

const publicUserFields = 'name username email bio avatar role createdAt';

const formatUser = (user) => ({
  id: user._id,
  name: user.name,
  username: user.username,
  email: user.email,
  bio: user.bio,
  avatar: user.avatar,
  role: user.role,
  followersCount: user.followers?.length ?? 0,
  followingCount: user.following?.length ?? 0,
  createdAt: user.createdAt,
});

export const registerUser = async ({ name, username, email, password }) => {
  const exists = await User.findOne({ $or: [{ email }, { username }] });

  if (exists) {
    const field = exists.email === email ? 'Email' : 'Username';
    throw new AppError(`${field} already in use`, 409);
  }

  const user = await User.create({ name, username, email, password });
  const token = signToken(user._id);

  return { token, user: formatUser(user) };
};

export const loginUser = async ({ email, password }) => {
  const user = await User.findOne({ email }).select('+password');

  if (!user || !(await user.comparePassword(password))) {
    throw new AppError('Invalid email or password', 401);
  }

  const token = signToken(user._id);
  const profile = await User.findById(user._id).select(publicUserFields);

  return { token, user: formatUser(profile) };
};

export const getCurrentUser = async (userId) => {
  const user = await User.findById(userId).select(publicUserFields);

  if (!user) {
    throw new AppError('User not found', 404);
  }

  return formatUser(user);
};
