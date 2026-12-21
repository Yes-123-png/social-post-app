import { useEffect, useState } from "react";
import api from "../api";

function PostCard({ post, user, refresh }) {
  const [comment, setComment] = useState("");
  const [busy, setBusy] = useState(false);
  const liked = post.likes.some(item => item.userId === user.id || item.userId?._id === user.id);

  async function toggleLike() {
    setBusy(true);
    try { await api.post(`/posts/${post._id}/like`); await refresh(); }
    catch (e) { alert(e.response?.data?.message || "Could not like post."); }
    finally { setBusy(false); }
  }
  async function addComment(e) {
    e.preventDefault();
    if (!comment.trim()) return;
    try { await api.post(`/posts/${post._id}/comments`, { text: comment }); setComment(""); await refresh(); }
    catch (e) { alert(e.response?.data?.message || "Could not comment."); }
  }

  return <article className="post-card">
    <div className="post-author"><div className="avatar">{post.username?.[0]?.toUpperCase()}</div><div><strong>{post.username}</strong><small>{new Date(post.createdAt).toLocaleString()}</small></div></div>
    {post.text && <p className="post-text">{post.text}</p>}
    {post.imageUrl && <img className="post-image" src={post.imageUrl} alt="Post attachment" onError={e=>{e.currentTarget.style.display="none";}} />}
    <div className="post-stats"><span>{post.likes.length} likes</span><span>{post.comments.length} comments</span></div>
    <div className="post-actions"><button disabled={busy} className={liked ? "action liked" : "action"} onClick={toggleLike}>{liked ? "♥ Liked" : "♡ Like"}</button><span className="action-label">Comment</span></div>
    {post.likes.length > 0 && <p className="liked-by">Liked by {post.likes.map(x=>x.username).join(", ")}</p>}
    <div className="comments">{post.comments.map(c=><p key={c._id}><strong>{c.username}</strong> {c.text}</p>)}</div>
    <form className="comment-form" onSubmit={addComment}><input value={comment} onChange={e=>setComment(e.target.value)} placeholder="Write a comment..." maxLength="500" /><button className="primary">Send</button></form>
  </article>;
}

export default function Feed({ user, onLogout }) {
  const [posts, setPosts] = useState([]);
  const [text, setText] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function load(nextPage = 1) {
    try {
      const { data } = await api.get(`/posts?page=${nextPage}&limit=10`);
      setPosts(data.posts); setPage(data.page); setPages(data.pages || 1);
    } catch { setError("Could not load the feed. Check your backend connection."); }
  }
  useEffect(() => { load(1); }, []);

  async function createPost(e) {
    e.preventDefault(); setError("");
    if (!text.trim() && !imageUrl.trim()) return setError("Add post text or an image URL.");
    setBusy(true);
    try { await api.post("/posts", { text, imageUrl }); setText(""); setImageUrl(""); await load(1); }
    catch (e) { setError(e.response?.data?.message || "Could not publish post."); }
    finally { setBusy(false); }
  }

  return <div className="app-shell">
    <header className="topbar"><div className="brand-mark">3W<span>Social</span></div><div className="top-user"><span>Hi, {user.username}</span><button className="logout" onClick={onLogout}>Log out</button></div></header>
    <main className="feed-layout"><section className="feed-main">
      <div className="welcome"><p className="eyebrow">COMMUNITY FEED</p><h1>What's happening?</h1><p className="muted">Share an update with the community.</p></div>
      <form className="composer" onSubmit={createPost}><div className="composer-head"><div className="avatar">{user.username[0].toUpperCase()}</div><strong>Create a post</strong></div>
        <textarea value={text} onChange={e=>setText(e.target.value)} placeholder="Write something worth sharing..." maxLength="2000" />
        <input className="image-url" value={imageUrl} onChange={e=>setImageUrl(e.target.value)} placeholder="Image URL (optional, https://...)" />
        {imageUrl && <img className="preview" src={imageUrl} alt="Preview" onError={e=>{e.currentTarget.style.display="none";}} />}
        {error && <p className="error">{error}</p>}
        <div className="composer-footer"><small>{text.length}/2000 characters</small><button className="primary" disabled={busy}>{busy ? "Publishing..." : "Publish post"}</button></div>
      </form>
      <div className="feed-heading"><h2>Latest posts</h2><button className="refresh" onClick={()=>load(page)}>Refresh ↻</button></div>
      {posts.length === 0 ? <div className="empty">No posts yet. Be the first to share something!</div> : posts.map(post=><PostCard key={post._id} post={post} user={user} refresh={()=>load(page)} />)}
      {pages > 1 && <div className="pagination"><button disabled={page<=1} onClick={()=>load(page-1)}>Previous</button><span>Page {page} of {pages}</span><button disabled={page>=pages} onClick={()=>load(page+1)}>Next</button></div>}
    </section><aside className="side-card"><div className="avatar large">{user.username[0].toUpperCase()}</div><h3>{user.username}</h3><p className="muted">Member of 3W Social</p><div className="side-divider"></div><p>Be kind, share ideas, and connect with the community.</p></aside></main>
  </div>;
}
