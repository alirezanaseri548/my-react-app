import { useEffect, useState } from "react";
import axios from "./api/axios";

function App() {
  const [posts, setPosts] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios.get("/posts")
      .then(res => {
        let data = res.data;

        // اگر string بود (BOM یا JSON خام)
        if (typeof data === "string") {
          data = data.replace(/^\uFEFF/, "");
          data = JSON.parse(data);
        }

        if (Array.isArray(data)) {
          setPosts(data);
        } else {
          setError("API response is not array");
        }
      })
      .catch(() => {
        setError("API failed");
      });
  }, []);

  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <div style={{ padding: 20 }}>
      <h1>Posts</h1>

      {Array.isArray(posts) && posts.map(p => (
        <div key={p.id}>{p.title}</div>
      ))}
    </div>
  );
}

export default App;
