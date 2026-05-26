import { useState } from 'react';
import { Link } from 'react-router-dom';
import Avatar from '../ui/Avatar.jsx';
import Button from '../ui/Button.jsx';
import { formatRelativeTime } from '../../utils/formatDate.js';
import * as commentApi from '../../services/commentService.js';
import * as postApi from '../../services/postService.js';

export default function PostCard({ post: initialPost, onDelete }) {
  const [post, setPost] = useState(initialPost);
  const [showComments, setShowComments] = useState(false);
  const [comments, setComments] = useState([]);
  const [commentText, setCommentText] = useState('');
  const [loadingComments, setLoadingComments] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleLike = async () => {
    const { data } = await postApi.toggleLike(post.id);
    setPost(data.data.post);
  };

  const loadComments = async () => {
    setLoadingComments(true);
    try {
      const { data } = await commentApi.getComments(post.id);
      setComments(data.data.comments);
    } finally {
      setLoadingComments(false);
    }
  };

  const toggleComments = async () => {
    if (!showComments) await loadComments();
    setShowComments((prev) => !prev);
  };

  const handleComment = async (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;

    setSubmitting(true);
    try {
      const { data } = await commentApi.addComment(post.id, commentText.trim());
      setComments((prev) => [data.data.comment, ...prev]);
      setCommentText('');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <article className="surface-card p-5">
      <div className="flex items-start gap-3">
        <Link to={`/profile/${post.author.id || post.author._id}`}>
          <Avatar src={post.author.avatar} name={post.author.name} />
        </Link>
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <div>
              <Link
                to={`/profile/${post.author.id || post.author._id}`}
                className="font-semibold text-slate-900 hover:text-brand-600 dark:text-white"
              >
                {post.author.name}
              </Link>
              <p className="text-xs text-slate-500">@{post.author.username}</p>
            </div>
            <time className="text-xs text-slate-400">{formatRelativeTime(post.createdAt)}</time>
          </div>

          <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-slate-700 dark:text-slate-200">
            {post.content}
          </p>

          {post.image && (
            <img
              src={post.image}
              alt=""
              className="mt-4 max-h-96 w-full rounded-xl object-cover"
            />
          )}

          <div className="mt-4 flex items-center gap-3">
            <Button
              variant={post.isLiked ? 'primary' : 'secondary'}
              size="sm"
              onClick={handleLike}
            >
              {post.isLiked ? 'Liked' : 'Like'} · {post.likesCount}
            </Button>
            <Button variant="ghost" size="sm" onClick={toggleComments}>
              Comments
            </Button>
            {onDelete && (
              <Button variant="ghost" size="sm" onClick={() => onDelete(post.id)}>
                Delete
              </Button>
            )}
          </div>

          {showComments && (
            <div className="mt-4 border-t border-slate-200 pt-4 dark:border-slate-800">
              <form onSubmit={handleComment} className="flex gap-2">
                <input
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  placeholder="Write a comment..."
                  className="flex-1 rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
                />
                <Button type="submit" size="sm" disabled={submitting}>
                  Post
                </Button>
              </form>

              {loadingComments ? (
                <p className="mt-3 text-sm text-slate-500">Loading comments...</p>
              ) : (
                <ul className="mt-3 space-y-3">
                  {comments.map((comment) => (
                    <li key={comment.id} className="flex gap-2">
                      <Avatar src={comment.author.avatar} name={comment.author.name} size="sm" />
                      <div>
                        <p className="text-sm font-medium">{comment.author.name}</p>
                        <p className="text-sm text-slate-600 dark:text-slate-300">{comment.text}</p>
                      </div>
                    </li>
                  ))}
                  {comments.length === 0 && (
                    <p className="text-sm text-slate-500">No comments yet.</p>
                  )}
                </ul>
              )}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
