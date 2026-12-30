import { useState } from "react";
import "./App.css";

export default function App() {
  const [username, setUsername] = useState("");
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;
    const u = username.trim();
    setUser(null);
    setError("");
    if (!u) {
      setError("Please enter a GitHub username.");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(`https://api.github.com/users/${u}`);
      if (!res.ok) {
        throw new Error(res.status === 404 ? "User not found" : "Something went wrong. Please try again.");
      }
      setUser(await res.json());
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const blog = user?.blog && (/^https?:\/\//i.test(user.blog) ? user.blog : `https://${user.blog}`);

  return (
    <div className="page">
      <div className="card">
        <h1>GitHub User Finder</h1>
        <p className="subtitle">Search a GitHub username to see profile details.</p>
        <form className="search" onSubmit={handleSubmit}>
          <input type="text" name="username" placeholder="e.g. torvalds, gaearon, octocat"
            value={username} onChange={(e) => setUsername(e.target.value)} />
          <button type="submit">Search</button>
        </form>

        {loading && <p className="message">Loading...</p>}
        {error && <p className="message error">{error}</p>}
        {!loading && !error && !user && (
          <p className="message">No user yet. Try searching for "octocat".</p>
        )}

        {user && (
          <div className="profile">
            <img src={user.avatar_url} alt={user.login} />
            <div>
              <h2>{user.name || user.login} <span>@{user.login}</span></h2>
              <ul className="stats">
                <li><strong>{user.public_repos}</strong> Repos</li>
                <li><strong>{user.followers}</strong> Followers</li>
                <li><strong>{user.following}</strong> Following</li>
              </ul>
              <div className="links">
                {user.location && <span>📍 {user.location}</span>}
                {user.company && <span>🏢 {user.company}</span>}
                {blog && <span>🔗 <a href={blog} target="_blank" rel="noreferrer">{user.blog}</a></span>}
                <span>🐙 <a href={user.html_url} target="_blank" rel="noreferrer">View on GitHub</a></span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
