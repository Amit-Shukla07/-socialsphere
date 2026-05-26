import { Link } from 'react-router-dom';
import Avatar from '../ui/Avatar.jsx';
import Button from '../ui/Button.jsx';

export default function ProfileHeader({
  profile,
  isOwnProfile,
  onFollow,
  onUnfollow,
  onEdit,
}) {
  return (
    <section className="surface-card overflow-hidden">
      <div className="h-28 bg-gradient-to-r from-brand-600 to-indigo-500" />
      <div className="px-6 pb-6">
        <div className="-mt-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex items-end gap-4">
            <Avatar src={profile.avatar} name={profile.name} size="xl" className="ring-4" />
            <div>
              <h1 className="text-2xl font-bold">{profile.name}</h1>
              <p className="text-slate-500">@{profile.username}</p>
            </div>
          </div>

          <div className="flex gap-2">
            {isOwnProfile ? (
              <Button variant="secondary" onClick={onEdit}>
                Edit profile
              </Button>
            ) : profile.isFollowing ? (
              <Button variant="secondary" onClick={onUnfollow}>
                Unfollow
              </Button>
            ) : (
              <Button onClick={onFollow}>Follow</Button>
            )}
          </div>
        </div>

        {profile.bio && <p className="mt-4 text-sm text-slate-600 dark:text-slate-300">{profile.bio}</p>}

        <div className="mt-4 flex gap-6 text-sm">
          <span>
            <strong>{profile.followersCount}</strong>{' '}
            <span className="text-slate-500">followers</span>
          </span>
          <span>
            <strong>{profile.followingCount}</strong>{' '}
            <span className="text-slate-500">following</span>
          </span>
        </div>
      </div>
    </section>
  );
}
