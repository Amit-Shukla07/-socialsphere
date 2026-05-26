import { useState } from 'react';
import Button from '../ui/Button.jsx';
import Textarea from '../ui/Textarea.jsx';
import Input from '../ui/Input.jsx';
import * as postApi from '../../services/postService.js';

export default function CreatePostForm({ onCreated }) {
  const [content, setContent] = useState('');
  const [image, setImage] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!content.trim()) {
      setError('Write something before posting.');
      return;
    }

    setSubmitting(true);
    try {
      const { data } = await postApi.createPost({
        content: content.trim(),
        image: image.trim(),
      });
      onCreated(data.data.post);
      setContent('');
      setImage('');
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="surface-card space-y-4 p-5">
      <h2 className="text-lg font-semibold">Create a post</h2>
      <Textarea
        label="What's on your mind?"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Share an update with your network..."
      />
      <Input
        label="Image URL (optional)"
        value={image}
        onChange={(e) => setImage(e.target.value)}
        placeholder="https://..."
      />
      {error && <p className="text-sm text-rose-500">{error}</p>}
      <Button type="submit" disabled={submitting}>
        {submitting ? 'Publishing...' : 'Publish'}
      </Button>
    </form>
  );
}
