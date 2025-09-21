import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const NewArticle: React.FC = () => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetch('/api/articles', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, content }),
    })
      .then(res => res.json())
      .then(() => navigate('/'));
  };

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-4">Новая статья</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Заголовок"
          value={title}
          onChange={e => setTitle(e.target.value)}
          className="border p-2 mb-2 block w-full"
          required
        />
        <textarea
          placeholder="Содержание"
          value={content}
          onChange={e => setContent(e.target.value)}
          className="border p-2 mb-2 block w-full"
          required
        />
        <button type="submit" className="bg-green-500 text-white px-4 py-2">Создать</button>
      </form>
    </div>
  );
};

export default NewArticle;
