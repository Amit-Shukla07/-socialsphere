import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../components/ui/Button.jsx';
import Input from '../../components/ui/Input.jsx';
import Textarea from '../../components/ui/Textarea.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import * as userApi from '../../services/userService.js';

export default function EditProfilePage() {
  const { user, updateUser } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: user?.name || '',
    bio: user?.bio || '',
    avatar: user?.avatar || '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const { data } = await userApi.updateProfile(form);
      updateUser(data.data.profile);
      navigate(`/profile/${user.id}`);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container">
      <form onSubmit={handleSubmit} className="surface-card mx-auto max-w-lg space-y-4 p-6">
        <h1 className="text-xl font-bold">Edit profile</h1>
        <Input label="Name" name="name" value={form.name} onChange={handleChange} required />
        <Textarea label="Bio" name="bio" value={form.bio} onChange={handleChange} />
        <Input label="Avatar URL" name="avatar" value={form.avatar} onChange={handleChange} />
        {error && <p className="text-sm text-rose-500">{error}</p>}
        <div className="flex gap-3">
          <Button type="submit" disabled={loading}>
            {loading ? 'Saving...' : 'Save changes'}
          </Button>
          <Button type="button" variant="secondary" onClick={() => navigate(-1)}>
            Cancel
          </Button>
        </div>
      </form>
    </div>
  );
}
