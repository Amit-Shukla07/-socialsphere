import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Avatar from '../../components/ui/Avatar.jsx';
import EmptyState from '../../components/ui/EmptyState.jsx';
import Spinner from '../../components/ui/Spinner.jsx';
import { formatRelativeTime } from '../../utils/formatDate.js';
import { useNotifications } from '../../hooks/useNotifications.js';
import * as notificationApi from '../../services/notificationService.js';

export default function NotificationsPage() {
  const { refreshUnread } = useNotifications();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await notificationApi.getNotifications();
        setItems(data.data.items);
        await notificationApi.markNotificationsRead();
        refreshUnread();
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [refreshUnread]);

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <Spinner />
      </div>
    );
  }

  return (
    <div className="page-container space-y-4">
      <h1 className="text-2xl font-bold">Notifications</h1>

      {items.length === 0 ? (
        <EmptyState title="All caught up" description="New activity will show up here." />
      ) : (
        <ul className="space-y-3">
          {items.map((item) => (
            <li
              key={item._id}
              className={`surface-card flex items-start gap-3 p-4 ${!item.read ? 'border-brand-200 dark:border-brand-800' : ''}`}
            >
              <Avatar src={item.sender?.avatar} name={item.sender?.name} />
              <div className="min-w-0 flex-1">
                <p className="text-sm">{item.message}</p>
                <p className="mt-1 text-xs text-slate-500">{formatRelativeTime(item.createdAt)}</p>
                {item.post && (
                  <Link
                    to="/"
                    className="mt-2 inline-block text-xs font-medium text-brand-600 hover:underline"
                  >
                    View related post
                  </Link>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
