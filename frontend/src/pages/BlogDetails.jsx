
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getBlogById, deleteBlog } from "../services/blogApi";

function BlogDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const response = await getBlogById(id);

        if (response.success) {
          setBlog(response.data);
        } else {
          setError(response.message || "Blog not found");
        }
      } catch (err) {
        setError("Failed to fetch blog details");
      } finally {
        setLoading(false);
      }
    };

    fetchBlog();
  }, [id]);

  const handleDelete = async () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this blog?"
    );

    if (!confirmDelete) return;

    try {
      const response = await deleteBlog(id);

      if (response.success) {
        alert("Blog deleted successfully");
        navigate("/");
      } else {
        alert(response.message || "Failed to delete blog");
      }
    } catch (err) {
      alert("Something went wrong while deleting the blog");
    }
  };

  if (loading) {
    return <h2 style={{ textAlign: "center" }}>Loading blog...</h2>;
  }

  if (error || !blog) {
    return (
      <div style={styles.container}>
        <h2>{error || "Blog not found"}</h2>
        <button onClick={() => navigate("/")}>
          Back to Home
        </button>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <button
        style={styles.backButton}
        onClick={() => navigate("/")}
      >
        ← Back to Home
      </button>

      <h1 style={styles.title}>{blog.title}</h1>

      <p style={styles.date}>
        Published on:{" "}
        {new Date(blog.publish_date).toLocaleDateString("en-IN")}
      </p>

      {blog.image && (
        <img
          src={`http://localhost:5000/uploads/${blog.image}`}
          alt={blog.title}
          style={styles.image}
        />
      )}

      <div style={styles.description}>
        {blog.description}
      </div>

      <div style={styles.buttonContainer}>
        <button
          style={styles.editButton}
          onClick={() => navigate(`/edit-blog/${blog.id}`)}
        >
          Edit Blog
        </button>

        <button
          style={styles.deleteButton}
          onClick={handleDelete}
        >
          Delete Blog
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "900px",
    margin: "40px auto",
    padding: "25px",
    backgroundColor: "#ffffff",
    borderRadius: "10px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
  },
  backButton: {
    padding: "10px 15px",
    border: "none",
    backgroundColor: "#6c757d",
    color: "#fff",
    borderRadius: "5px",
    cursor: "pointer",
  },
  title: {
    fontSize: "32px",
    color: "#333",
    marginTop: "20px",
  },
  date: {
    color: "#777",
    fontSize: "14px",
    marginBottom: "20px",
  },
  image: {
    width: "100%",
    maxHeight: "450px",
    objectFit: "cover",
    borderRadius: "8px",
    marginBottom: "20px",
  },
  description: {
    fontSize: "17px",
    lineHeight: "1.8",
    color: "#444",
    whiteSpace: "pre-wrap",
  },
  buttonContainer: {
    display: "flex",
    gap: "15px",
    marginTop: "30px",
  },
  editButton: {
    padding: "12px 20px",
    backgroundColor: "#007bff",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
  deleteButton: {
    padding: "12px 20px",
    backgroundColor: "#dc3545",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
};

export default BlogDetails;
