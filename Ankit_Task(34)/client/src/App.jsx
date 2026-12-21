import React, { useCallback, useEffect, useState } from "react";
import { getApiError, schemaApi } from "./api";

export default function App() {
  const [users, setUsers] = useState([]);
  const [posts, setPosts] = useState([]);
  const [userForm, setUserForm] = useState({ name: "", email: "" });
  const [postForm, setPostForm] = useState({ title: "", content: "", userId: "" });
  const [loading, setLoading] = useState(true);
  const [savingUser, setSavingUser] = useState(false);
  const [savingPost, setSavingPost] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const loadPosts = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const response = await schemaApi.getPosts();
      const loadedPosts = response.data.data || [];
      setPosts(loadedPosts);

      // Build a distinct user list from populated author references.
      const map = new Map();
      loadedPosts.forEach((post) => {
        if (post.user?._id) map.set(post.user._id, post.user);
      });
      setUsers(Array.from(map.values()));
    } catch (err) {
      setError(getApiError(err));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadPosts(); }, [loadPosts]);

  function changeUser(event) {
    const { name, value } = event.target;
    setUserForm((current) => ({ ...current, [name]: value }));
  }

  function changePost(event) {
    const { name, value } = event.target;
    setPostForm((current) => ({ ...current, [name]: value }));
  }

  async function submitUser(event) {
    event.preventDefault();
    setSavingUser(true);
    setError("");
    setNotice("");
    try {
      const response = await schemaApi.createUser(userForm);
      const createdUser = response.data.data;
      setUsers((current) => {
        const exists = current.some((user) => user._id === createdUser._id);
        return exists ? current : [...current, createdUser];
      });
      setPostForm((current) => ({ ...current, userId: createdUser._id }));
      setUserForm({ name: "", email: "" });
      setNotice("User created. You can now publish a post under this user.");
    } catch (err) {
      setError(getApiError(err));
    } finally {
      setSavingUser(false);
    }
  }

  async function submitPost(event) {
    event.preventDefault();
    setSavingPost(true);
    setError("");
    setNotice("");
    try {
      await schemaApi.createPost(postForm);
      setPostForm((current) => ({ ...current, title: "", content: "" }));
      setNotice("Post created and linked to its author.");
      await loadPosts();
    } catch (err) {
      setError(getApiError(err));
    } finally {
      setSavingPost(false);
    }
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="/">link<span>space.</span></a>
        <span className="top-note">MONGOOSE RELATIONSHIPS · ONE-TO-MANY</span>
      </header>

      <main className="container">
        <section className="hero">
          <div>
            <p className="eyebrow">TASK 34 / SCHEMA REFERENCE</p>
            <h1>People make<br /><em>the stories.</em></h1>
            <p className="hero-copy">Create users, publish posts, and see how a Mongoose reference connects each post to its author.</p>
          </div>
          <div className="relationship-card">
            <div className="schema-box"><span>01 / COLLECTION</span><strong>Users</strong><small>name · email</small></div>
            <div className="relation-line"><span>ObjectId reference</span><b>→</b></div>
            <div className="schema-box post-box"><span>02 / COLLECTION</span><strong>Posts</strong><small>title · content · user</small></div>
          </div>
        </section>

        {error && <div className="alert error" role="alert">{error}<button onClick={() => setError("")}>×</button></div>}
        {notice && <div className="alert success" role="status">{notice}<button onClick={() => setNotice("")}>×</button></div>}

        <section className="forms-grid">
          <article className="panel">
            <p className="eyebrow">CREATE DOCUMENT 01</p>
            <h2>Add a user</h2>
            <p className="panel-copy">Create a user document in the Users collection.</p>
            <form onSubmit={submitUser}>
              <label>Name<input name="name" value={userForm.name} onChange={changeUser} placeholder="e.g. Ankit Mishra" minLength="2" required /></label>
              <label>Email<input name="email" type="email" value={userForm.email} onChange={changeUser} placeholder="ankit@example.com" required /></label>
              <button className="primary" disabled={savingUser}>{savingUser ? "Creating..." : "＋ Create user"}</button>
            </form>
            <div className="schema-hint"><code>User</code> → name, email</div>
          </article>

          <article className="panel">
            <p className="eyebrow">CREATE DOCUMENT 02</p>
            <h2>Publish a post</h2>
            <p className="panel-copy">The post stores the selected user's ObjectId in its <code>user</code> field.</p>
            <form onSubmit={submitPost}>
              <label>Post title<input name="title" value={postForm.title} onChange={changePost} placeholder="Give your post a title" minLength="2" required /></label>
              <label>Content<textarea name="content" value={postForm.content} onChange={changePost} placeholder="Write something worth sharing..." rows="3" required /></label>
              <label>Author
                <select name="userId" value={postForm.userId} onChange={changePost} required>
                  <option value="">Select a user</option>
                  {users.map((user) => <option key={user._id} value={user._id}>{user.name} · {user.email}</option>)}
                </select>
              </label>
              <button className="primary" disabled={savingPost || users.length === 0}>{savingPost ? "Publishing..." : "↗ Publish post"}</button>
              {users.length === 0 && <small className="hint">Create a user first to enable post publishing.</small>}
            </form>
            <div className="schema-hint"><code>Post</code> → title, content, user (ref: User)</div>
          </article>
        </section>

        <section className="posts-section">
          <div className="section-title"><div><p className="eyebrow">POPULATED REFERENCES</p><h2>Latest stories</h2></div><button className="refresh" onClick={loadPosts}>↻ Refresh</button></div>
          {loading ? <div className="empty">Loading posts from MongoDB...</div> : posts.length === 0 ? <div className="empty"><span>✳</span><strong>No posts yet.</strong><p>Create a user, then publish the first post.</p></div> : (
            <div className="posts-grid">
              {posts.map((post) => <article className="post-card" key={post._id}>
                <div className="post-meta"><span>POST</span><time>{new Date(post.createdAt).toLocaleDateString()}</time></div>
                <h3>{post.title}</h3><p>{post.content}</p>
                <div className="author"><div className="avatar">{post.user?.name?.slice(0, 1)?.toUpperCase() || "?"}</div><div><strong>{post.user?.name || "Unknown user"}</strong><small>{post.user?.email || "Author reference unavailable"}</small></div></div>
              </article>)}
            </div>
          )}
        </section>
      </main>
      <footer>BUILT WITH REACT · EXPRESS · MONGOOSE · MONGODB</footer>
    </div>
  );
}
