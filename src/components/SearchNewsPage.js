import React, { useState } from 'react';
import './SearchNews.css';
import { ExternalLink, Star } from 'lucide-react';

const languageOptions = [
  { label: 'Chinese', value: 'zh' },
  { label: 'English', value: 'en' },
  { label: 'French', value: 'fr' },
  { label: 'Gujarati', value: 'gu' },
  { label: 'Hindi', value: 'hi' },
  { label: 'Italian', value: 'it' },
  { label: 'Japanese', value: 'jp' },
  { label: 'Korean', value: 'ko' },
  { label: 'Marathi', value: 'mr' },
  { label: 'Punjabi', value: 'pa' },
  { label: 'Tamil', value: 'ta' },
  { label: 'Telugu', value: 'te' },
];

const countryOptions = [
  { label: 'Australia', value: 'au' },
  { label: 'France', value: 'fr' },
  { label: 'India', value: 'in' },
  { label: 'Italy', value: 'it' },
  { label: 'Japan', value: 'jp' },
  { label: 'Nepal', value: 'np' },
  { label: 'North Korea', value: 'kp' },
  { label: 'Russia', value: 'ru' },
  { label: 'South Africa', value: 'za' },
  { label: 'South Korea', value: 'kr' },
  { label: 'Spain', value: 'es' },
  { label: 'Sri Lanka', value: 'lk' },
  { label: 'United Kingdom', value: 'gb' },
  { label: 'United States of America', value: 'us' },
  { label: 'World', value: 'wo' },
];

function SearchNewsPage() {
  const [articles, setArticles] = useState([]);
  const [query, setQuery] = useState('');
  const [language, setLanguage] = useState('en');
  const [country, setCountry] = useState('in');
  const [nextPageToken, setNextPageToken] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [hasSearched, setHasSearched] = useState(false);
  const isLoggedIn = !!localStorage.getItem('token');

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

  const fetchNews = async (searchQuery, page = null) => {
    setLoading(true);
    setError(null);
    try {
      const apiUrl = `https://newsdata.io/api/1/latest?apikey=pub_6652658fe3bb5097c9d174bd4d1cc10d2fad4&q=${searchQuery}&language=${language}&country=${country}${page ? `&page=${page}` : ''}`;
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

  const handleSearch = () => {
    if (query.trim()) {
      setHasSearched(true);
      fetchNews(query);
    }
  };

  const handleLoadMore = () => {
    if (nextPageToken) {
      fetchNews(query, nextPageToken);
    }
  };
  
  if (!isLoggedIn) {
    return (
      <div className="news-container">
        <p className="error-text" style={{ textAlign: 'center', fontSize: '1.2rem', color: 'red' }}>
          Please log in to access this feature.
        </p>
      </div>
    );
  }
  return (
    <div className="news-container">
      <h1 className="news-heading">📰 News Search</h1>

      <div className="search-container" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
        <input
          type="text"
          placeholder="Enter search term"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="search-input"
          style={{ padding: '0.6rem', fontSize: '1rem', flexGrow: 1, borderRadius: '8px', border: '1px solid #ccc' }}
        />

        <select value={language} onChange={(e) => setLanguage(e.target.value)} className="dropdown" style={{ padding: '0.6rem', borderRadius: '8px' }}>
          {languageOptions.map((lang) => (
            <option key={lang.value} value={lang.value}>{lang.label}</option>
          ))}
        </select>

        <select value={country} onChange={(e) => setCountry(e.target.value)} className="dropdown" style={{ padding: '0.6rem', borderRadius: '8px' }}>
          {countryOptions.map((c) => (
            <option key={c.value} value={c.value}>{c.label}</option>
          ))}
        </select>

        <button onClick={handleSearch} className="news-button">
          Search
        </button>
      </div>

      {error && <p className="error-text">{error}</p>}
      {loading && <p className="loading-text">Loading...</p>}

      {hasSearched && (
        <div className="news-grid">
          {articles.length === 0 && !loading && <p>No articles found.</p>}
          {articles.map((article, index) => (
            <div key={index} className="news-card">
              {article.image_url && (
                <img src={article.image_url} alt={article.title} className="news-image" />
              )}
              <h3 className="news-title">{article.title}</h3>
              <p className="news-description">{article.description}</p>
              <div className="news-meta">
                <span>{article.source_id}</span>
                <span>{new Date(article.pubDate).toLocaleString()}</span>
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
      )}

      {hasSearched && nextPageToken && !loading && (
        <div className="load-more-container">
          <button onClick={handleLoadMore} className="load-more-button">Load More</button>
        </div>
      )}
    </div>
  );
}

export default SearchNewsPage;
