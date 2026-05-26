import { Notification } from '../models/notification.model.js';

export const createNotification = async ({ recipientId, senderId, type, postId, message }) => {
  if (recipientId.toString() === senderId.toString()) return null;

  return Notification.create({
    recipient: recipientId,
    sender: senderId,
    type,
    post: postId,
    message,
  });
};

export const getNotificationsForUser = async (userId, { page = 1, limit = 20 }) => {
  const skip = (page - 1) * limit;

  const [items, total] = await Promise.all([
    Notification.find({ recipient: userId })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .populate('sender', 'name username avatar')
      .populate('post', 'content'),
    Notification.countDocuments({ recipient: userId }),
  ]);

  return { items, total, page, pages: Math.ceil(total / limit) };
};

export const markAllAsRead = (userId) =>
  Notification.updateMany({ recipient: userId, read: false }, { read: true });

export const getUnreadCount = (userId) =>
  Notification.countDocuments({ recipient: userId, read: false });
