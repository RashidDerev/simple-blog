import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

interface Article {
  id: number;
  title: string;
  content: string;
  created_at: string;
}

const ArticlesList: React.FC = () => {
  const [articles, setArticles] = useState<Article[]>([]);

  useEffect(() => {
    fetch('/api/articles')
      .then(res => res.json())
      .then(data => setArticles(data));
  }, []);

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-4">Статьи</h1>
      {articles.map(article => (
        <div key={article.id} className="mb-4">
          <Link to={`/articles/${article.id}`} className="text-blue-600 font-semibold">
            {article.title}
          </Link>
          <p className="text-gray-600 text-sm">{new Date(article.created_at).toLocaleDateString()}</p>
          <p>{article.content.substring(0, 100)}...</p>
        </div>
      ))}
    </div>
  );
};

export default ArticlesList;
