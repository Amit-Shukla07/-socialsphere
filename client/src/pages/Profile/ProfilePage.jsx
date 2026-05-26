import { useCallback, useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import ProfileHeader from '../../components/common/ProfileHeader.jsx';
import PostCard from '../../components/common/PostCard.jsx';
import Spinner from '../../components/ui/Spinner.jsx';
import EmptyState from '../../components/ui/EmptyState.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import * as userApi from '../../services/userService.js';
import * as postApi from '../../services/postService.js';

export default function ProfilePage() {
  const { userId } = useParams();
  const navigate = useNavigate();
  const { user: currentUser } = useAuth();
  const [profile, setProfile] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  const isOwnProfile = currentUser?.id === userId;

  const loadProfile = useCallback(async () => {
    setLoading(true);
    try {
      const [profileRes, postsRes] = await Promise.all([
        userApi.getProfile(userId),
        postApi.getUserPosts(userId),
      ]);
      setProfile(profileRes.data.data.profile);
      setPosts(postsRes.data.data.posts);
    } finally {
      setLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    loadProfile();
  }, [loadProfile]);

  const handleFollow = async () => {
    const { data } = await userApi.followUser(userId);
    setProfile(data.data.profile);
  };

  const handleUnfollow = async () => {
    const { data } = await userApi.unfollowUser(userId);
    setProfile(data.data.profile);
  };

  const handleDeletePost = async (postId) => {
    await postApi.deletePost(postId);
    setPosts((prev) => prev.filter((p) => p.id !== postId));
  };

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <Spinner />
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="page-container">
        <EmptyState title="Profile not found" />
      </div>
    );
  }

  return (
    <div className="page-container space-y-6">
      <ProfileHeader
        profile={profile}
        isOwnProfile={isOwnProfile}
        onFollow={handleFollow}
        onUnfollow={handleUnfollow}
        onEdit={() => navigate('/settings/profile')}
      />

      <div className="space-y-4">
        {posts.length === 0 ? (
          <EmptyState title="No posts yet" description="This user hasn't shared anything." />
        ) : (
          posts.map((post) => (
            <PostCard
              key={post.id}
              post={post}
              onDelete={isOwnProfile ? handleDeletePost : undefined}
            />
          ))
        )}
      </div>
    </div>
  );
}
