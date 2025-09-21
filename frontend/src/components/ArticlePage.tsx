import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

interface Comment {
  id: number;
  author_name: string;
  content: string;
  created_at: string;
}

interface Article {
  id: number;
  title: string;
  content: string;
  created_at: string;
  comments: Comment[];
}

const ArticlePage: React.FC = () => {
  const { id } = useParams();
  const [article, setArticle] = useState<Article | null>(null);
  const [authorName, setAuthorName] = useState('');
  const [comment, setComment] = useState('');

  useEffect(() => {
    fetch(`/api/articles/${id}`)
      .then(res => res.json())
      .then(data => setArticle(data));
  }, [id]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetch(`/api/articles/${id}/comments`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ author_name: authorName, content: comment }),
    })
      .then(res => res.json())
      .then(newComment => {
        setArticle(prev => prev ? { ...prev, comments: [...prev.comments, newComment] } : null);
        setAuthorName('');
        setComment('');
      });
  };

  if (!article) return <p>Загрузка...</p>;

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-2">{article.title}</h1>
      <p className="mb-4">{article.content}</p>

      <h2 className="text-xl font-semibold mb-2">Комментарии</h2>
      {article.comments.map(c => (
        <div key={c.id} className="mb-2">
          <p><strong>{c.author_name}:</strong> {c.content}</p>
          <p className="text-xs text-gray-500">{new Date(c.created_at).toLocaleString()}</p>
        </div>
      ))}

      <form onSubmit={handleSubmit} className="mt-4">
        <input
          type="text"
          placeholder="Ваше имя"
          value={authorName}
          onChange={e => setAuthorName(e.target.value)}
          className="border p-2 mr-2"
          required
        />
        <input
          type="text"
          placeholder="Комментарий"
          value={comment}
          onChange={e => setComment(e.target.value)}
          className="border p-2 mr-2"
          required
        />
        <button type="submit" className="bg-blue-500 text-white px-4 py-2">Отправить</button>
      </form>
    </div>
  );
};

export default ArticlePage;
