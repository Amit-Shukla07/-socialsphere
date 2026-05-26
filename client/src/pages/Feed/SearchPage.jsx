import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Avatar from '../../components/ui/Avatar.jsx';
import Button from '../../components/ui/Button.jsx';
import EmptyState from '../../components/ui/EmptyState.jsx';
import Input from '../../components/ui/Input.jsx';
import { useDebounce } from '../../hooks/useDebounce.js';
import * as userApi from '../../services/userService.js';

export default function SearchPage() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const debouncedQuery = useDebounce(query);

  useEffect(() => {
    if (!debouncedQuery.trim()) {
      setResults([]);
      return;
    }

    const search = async () => {
      setLoading(true);
      try {
        const { data } = await userApi.searchUsers(debouncedQuery.trim());
        setResults(data.data.users);
      } catch {
        setResults([]);
      } finally {
        setLoading(false);
      }
    };

    search();
  }, [debouncedQuery]);

  const handleFollowToggle = async (user) => {
    const action = user.isFollowing ? userApi.unfollowUser : userApi.followUser;
    const { data } = await action(user.id);
    setResults((prev) =>
      prev.map((item) => (item.id === user.id ? data.data.profile : item))
    );
  };

  return (
    <div className="page-container space-y-6">
      <div className="surface-card p-5">
        <h1 className="text-xl font-bold">Discover people</h1>
        <div className="mt-4">
          <Input
            placeholder="Search by name or username"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </div>

      {loading && <p className="text-center text-sm text-slate-500">Searching...</p>}

      {!loading && debouncedQuery && results.length === 0 && (
        <EmptyState title="No users found" description="Try a different search term." />
      )}

      <div className="space-y-3">
        {results.map((user) => (
          <div key={user.id} className="surface-card flex items-center justify-between gap-4 p-4">
            <Link to={`/profile/${user.id}`} className="flex min-w-0 items-center gap-3">
              <Avatar src={user.avatar} name={user.name} />
              <div className="min-w-0">
                <p className="truncate font-semibold">{user.name}</p>
                <p className="truncate text-sm text-slate-500">@{user.username}</p>
              </div>
            </Link>
            <Button
              size="sm"
              variant={user.isFollowing ? 'secondary' : 'primary'}
              onClick={() => handleFollowToggle(user)}
            >
              {user.isFollowing ? 'Following' : 'Follow'}
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}
