import React from 'react';
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
import ArticlesList from './components/ArticlesList';
import ArticlePage from './components/ArticlePage';
import NewArticle from './components/NewArticle';

const App: React.FC = () => (
  <Router>
    <nav className="p-4 bg-gray-200">
      <Link to="/" className="mr-4">Главная</Link>
      <Link to="/new">Добавить статью</Link>
    </nav>
    <Routes>
      <Route path="/" element={<ArticlesList />} />
      <Route path="/articles/:id" element={<ArticlePage />} />
      <Route path="/new" element={<NewArticle />} />
    </Routes>
  </Router>
);

export default App;
