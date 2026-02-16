import { useEffect, useState } from "react";
import axios from "../lib/axios";

export default function Posts() {
  const [posts, setPosts] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios.get("/posts")
      .then(res => {
        const data = Array.isArray(res.data)
          ? res.data
          : res.data.data;

        setPosts(data || []);
      })
      .catch(err => {
        console.error("POSTS ERROR:", err);
        setError("Failed to load posts");
      });
  }, []);

  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <div>
      <h1>Posts</h1>
      {posts.length === 0 && <p>No posts found</p>}
      {posts.map(p => (
        <div key={p.id}>{p.title}</div>
      ))}
    </div>
  );
}
