import { useCallback, useEffect, useState } from 'react';
import CreatePostForm from '../../components/common/CreatePostForm.jsx';
import PostCard from '../../components/common/PostCard.jsx';
import EmptyState from '../../components/ui/EmptyState.jsx';
import Spinner from '../../components/ui/Spinner.jsx';
import Button from '../../components/ui/Button.jsx';
import * as postApi from '../../services/postService.js';

export default function FeedPage() {
  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadFeed = useCallback(async (pageNum = 1, append = false) => {
    setLoading(true);
    setError('');
    try {
      const { data } = await postApi.getFeed(pageNum);
      setPosts((prev) => (append ? [...prev, ...data.data.posts] : data.data.posts));
      setPage(data.data.page);
      setPages(data.data.pages);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadFeed();
  }, [loadFeed]);

  const handleCreated = (post) => {
    setPosts((prev) => [post, ...prev]);
  };

  return (
    <div className="page-container space-y-6">
      <CreatePostForm onCreated={handleCreated} />

      {loading && posts.length === 0 ? (
        <div className="flex justify-center py-16">
          <Spinner />
        </div>
      ) : error ? (
        <EmptyState title="Could not load feed" description={error} />
      ) : posts.length === 0 ? (
        <EmptyState
          title="Your feed is empty"
          description="Follow people or create your first post to get started."
        />
      ) : (
        <div className="space-y-4">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}

      {page < pages && (
        <div className="flex justify-center pb-4">
          <Button variant="secondary" onClick={() => loadFeed(page + 1, true)} disabled={loading}>
            Load more
          </Button>
        </div>
      )}
    </div>
  );
}
