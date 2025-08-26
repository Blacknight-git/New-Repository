import React, { useState, useEffect } from "react";
import { supabase } from "./lib/supabase";

function App() {
  const [name, setName] = useState("");
  const [post, setPost] = useState("");
  const [posts, setPosts] = useState([]);
  const [editingId, setEditingId] = useState(null); 
  const [editName, setEditName] = useState(""); 
  const [editPost, setEditPost] = useState(""); 

  useEffect(() => {
    const fetchPosts = async () => {
      const { data, error } = await supabase.from("Blog").select();
      if (error) {
        console.error("Error fetching posts:", error);
      } else {
        setPosts(data);
      }
    };

    fetchPosts();
  }, []);

  const generatePost = async () => {
    if (!name || !post) {
      return;
    }

    const newPost = {
      Name: name,
      content: post,
    };

    const { error } = await supabase.from("Blog").insert([newPost]);
    if (error) {
      console.error("Error saving post:", error);
      return;
    }

    const { data } = await supabase.from("Blog").select();
    setPosts(data);
    setName("");
    setPost("");
  };

  const startEdit = (post) => {
    setEditingId(post.id);
    setEditName(post.Name);
    setEditPost(post.content);
  };


  const updatePost = async (id) => {
    if (!editName || !editPost) {
      console.log("Name or content cannot be empty");
      return;
    }

    const updatedPost = {
      Name: editName,
      content: editPost,
    };

    const { error } = await supabase.from("Blog").update(updatedPost).eq("id", id);
    if (error) {
      console.log("Failed to update post:", error);
    } else {
      const { data } = await supabase.from("Blog").select();
      setPosts(data || []);
      setEditingId(null); 
      setEditName("");
      setEditPost("");
    }
  };

  const deletePost = async (id) => {
    await supabase.from("Blog").delete().eq("id", id);
    const { data } = await supabase.from("Blog").select();
    setPosts(data || []);
  };

  return (
    <div style={{ marginTop: "20px" }}>
      <h1 style={{ padding: "30px 500px", color: "blue", marginInline: "auto", fontSize: "50px" }}>A.V. Blog</h1>
      <div style={{ marginTop: "20px" }}>
        {posts.map((p) => (
          <div
            key={p.id}
            style={{
              border: "1px solid gray",
              padding: "10px",
              margin: "10px 0",
              borderRadius: "8px",
              color: "#fff",
              background: "#242424",
              width: "50%",
              marginInline: "auto",
            }}
          >
            {editingId === p.id ? (
              <>
                <input
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  style={{ padding: "8px", marginBottom: "10px", width: "300px" }}
                />
                <br />
                <input
                  type="text"
                  value={editPost}
                  onChange={(e) => setEditPost(e.target.value)}
                  style={{ padding: "8px", marginBottom: "10px", width: "300px" }}
                />
                <br />
                <button
                  onClick={() => updatePost(p.id)}
                  style={{ padding: "8px 16px", background: "#007bff", color: "white", border: "none", borderRadius: "4px" }}
                >
                  Save
                </button>
                <button
                  onClick={() => setEditingId(null)}
                  style={{ padding: "8px 16px", background: "#6c757d", color: "white", border: "none", borderRadius: "4px", marginLeft: "10px" }}
                >
                  Cancel
                </button>
              </>
            ) : (
              <>
                <h3 style={{ borderBottom: "2px solid white" }}>{p.Name}</h3>
                <p>
                  <b>{p.Name}:</b> {p.content}
                </p>
                <button
                  onClick={() => startEdit(p)}
                  style={{ padding: "8px 16px", background: "#007bff", color: "white", border: "none", borderRadius: "4px" }}
                >
                  Edit
                </button>
                <button
                  onClick={() => deletePost(p.id)}
                  style={{ padding: "8px 16px", background: "#007bff", color: "white", border: "none", borderRadius: "4px", marginLeft: "10px" }}
                >
                  Delete
                </button>
              </>
            )}
          </div>
        ))}
      </div>
      <input
        type="text"
        placeholder="Username"
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={{ padding: "8px", marginBottom: "10px", width: "300px" }}
      />
      <br />
      <br />

      <input
        type="text"
        placeholder="Send post"
        value={post}
        onChange={(e) => setPost(e.target.value)}
        style={{ padding: "8px", marginBottom: "10px", width: "300px" }}
      />
      <br />

      <button
        onClick={generatePost}
        style={{ padding: "8px 16px", background: "#007bff", color: "white", border: "none", borderRadius: "4px" }}
      >
        Send
      </button>
    </div>
  );
}

export default App;