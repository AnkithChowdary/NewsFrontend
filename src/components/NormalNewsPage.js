import React, { useEffect, useState } from 'react';
import './NormalNews.css';
import { ExternalLink, Star } from 'lucide-react';
import { useNavigate } from "react-router-dom";

function NormalNewsPage() {
  const [articles, setArticles] = useState([]);
  const [nextPageToken, setNextPageToken] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const navigate = useNavigate();
  const isLoggedIn = !!localStorage.getItem('token');

  // Redirect to login if not logged in
  useEffect(() => {
    if (!isLoggedIn) {
      navigate("/login");
    }
  }, [isLoggedIn, navigate]);

  const handleStar = async (article) => {
    const token = localStorage.getItem('token');
    if (!token) return alert("Login required");

    try {
      const response = await fetch(`${process.env.REACT_APP_API_URL}/star/addstar`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title: article.title,
          description: article.description,
          link: article.link,
          image_url: article.image_url,
          source_id: article.source_id,
          pubDate: article.pubDate,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        console.error("Star failed:", data);
        return alert(data.message || "Failed to star news");
      }

      alert("News starred successfully");
    } catch (err) {
      console.error("Network error:", err);
      alert("Failed to star news");
    }
  };

  const fetchNews = async (page = null) => {
    setLoading(true);
    setError(null);
    try {
      const apiUrl = `https://newsdata.io/api/1/latest?apikey=pub_6652658fe3bb5097c9d174bd4d1cc10d2fad4&country=in&q=latest+news+india${page ? `&page=${page}` : ''}`;
      const response = await fetch(apiUrl);
      const data = await response.json();
      const results = Array.isArray(data.results) ? data.results : [];
      setArticles((prev) => (page ? [...prev, ...results] : results));
      setNextPageToken(data.nextPage);
    } catch (err) {
      setError('Failed to fetch news. Please try again later.');
      console.error('API error:', err);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchNews();
  }, []);

  const handleLoadMore = () => {
    if (nextPageToken) {
      fetchNews(nextPageToken);
    }
  };

  if (!isLoggedIn) {
    return null; // Will redirect automatically, no need to render anything
  }

  return (
    <div className="news-container">
      <h2 className="news-heading">📰 Latest News</h2>
      {error && <p className="error-text">{error}</p>}
      {loading && <p className="loading-text">Loading...</p>}

      <div className="news-grid">
        {articles.map((article, index) => (
          <div key={index} className="news-card">
            {article.image_url && (
              <img src={article.image_url} alt={article.title} className="news-image" />
            )}
            <h3 className="news-title">{article.title}</h3>
            <p className="news-description">{article.description}</p>
            <div className="news-meta">
              <span>📡 {article.source_id}</span>
              <span>🕒 {new Date(article.pubDate).toLocaleString()}</span>
            </div>
            <div className="news-actions">
              <a href={article.link} target="_blank" rel="noopener noreferrer" className="news-button">
                <ExternalLink size={16} /> Read More
              </a>
              <button className="news-button" onClick={() => handleStar(article)}>
                <Star size={16} /> Star
              </button>
            </div>
          </div>
        ))}
      </div>

      {nextPageToken && !loading && (
        <div className="load-more-container">
          <button onClick={handleLoadMore} className="load-more-button">
            Load More
          </button>
        </div>
      )}
    </div>
  );
}

export default NormalNewsPage;
