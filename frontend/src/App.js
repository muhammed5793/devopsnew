import React, { useState, useEffect } from "react";

const API_BASE = process.env.REACT_APP_API_BASE || "http://localhost:8000/api";

function App() {
  const [hello, setHello] = useState("");
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [posts, setPosts] = useState([]);

  useEffect(() => { fetchPosts(); }, []);

  const callHello = async () => {
    try {
      const res = await fetch(`${API_BASE}/hello/`);
      const data = await res.json();
      setHello(data.message);
    } catch (err) {
      setHello("error calling backend");
    }
  };

  const createPost = async (e) => {
    e.preventDefault();
    const res = await fetch(`${API_BASE}/posts/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, content })
    });
    if (res.status === 201) {
      setTitle(""); setContent("");
      fetchPosts();
    } else {
      alert("Error creating post");
    }
  };

  const fetchPosts = async () => {
    try {
      const res = await fetch(`${API_BASE}/posts/`);
      const data = await res.json();
      setPosts(data);
    } catch (err) {
      setPosts([]);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Three-tier demo</h1>

      <div>
        <button onClick={callHello}>Call Backend Hello</button>
        <div>{hello}</div>
      </div>

      <hr/>

      <h2>Create Post</h2>
      <form onSubmit={createPost}>
        <div>
          <input placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} />
        </div>
        <div>
          <textarea placeholder="Content" value={content} onChange={e=>setContent(e.target.value)} />
        </div>
        <button type="submit">Save</button>
      </form>

      <h2>Posts</h2>
      <ul>
        {posts.map(p => <li key={p.id}><b>{p.title}</b>: {p.content}</li>)}
      </ul>
    </div>
  );
}

export default App;
