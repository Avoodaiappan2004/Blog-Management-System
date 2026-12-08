
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getBlogById, updateBlog } from "../services/blogApi";

function EditBlog() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [publishDate, setPublishDate] = useState("");
  const [image, setImage] = useState(null);
  const [oldImage, setOldImage] = useState("");
  const [preview, setPreview] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const response = await getBlogById(id);

        if (!response.success) {
          setError(response.message || "Blog not found");
          return;
        }

        const blog = response.data;

        setTitle(blog.title);
        setDescription(blog.description);
        setPublishDate(String(blog.publish_date).slice(0, 10));
        setOldImage(blog.image);
        setPreview(
          `http://localhost:5000/uploads/${blog.image}`
        );
      } catch (err) {
        setError("Failed to load blog");
      } finally {
        setLoading(false);
      }
    };

    fetchBlog();
  }, [id]);

  const handleImageChange = (e) => {
    const selectedImage = e.target.files[0];

    if (!selectedImage) return;

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/jpg",
      "image/webp",
    ];

    if (!allowedTypes.includes(selectedImage.type)) {
      setError("Only JPG, JPEG, PNG, and WEBP images are allowed");
      e.target.value = "";
      return;
    }

    if (selectedImage.size > 5 * 1024 * 1024) {
      setError("Image size must be less than 5MB");
      e.target.value = "";
      return;
    }

    setError("");
    setImage(selectedImage);
    setPreview(URL.createObjectURL(selectedImage));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!title.trim() || !description.trim() || !publishDate) {
      setError("Please fill all required fields");
      return;
    }

    try {
      const formData = new FormData();

      formData.append("title", title.trim());
      formData.append("description", description.trim());
      formData.append("publish_date", publishDate);

      if (image) {
        formData.append("image", image);
      }

      const response = await updateBlog(id, formData);

      if (response.success) {
        alert("Blog updated successfully");
        navigate("/");
      } else {
        setError(response.message || "Failed to update blog");
      }
    } catch (err) {
      setError("Something went wrong while updating the blog");
    }
  };

  if (loading) {
    return <h2 style={{ textAlign: "center" }}>Loading blog...</h2>;
  }

  if (error && !title) {
    return (
      <div style={{ textAlign: "center", marginTop: "40px" }}>
        <h2>{error}</h2>
        <button onClick={() => navigate("/")}>Go Home</button>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Edit Blog</h2>

      {error && <p style={styles.error}>{error}</p>}

      <form onSubmit={handleSubmit} style={styles.form}>
        <label>Blog Title</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter blog title"
          required
        />

        <label>Description</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Enter blog description"
          rows="6"
          required
        />

        <label>Publish Date</label>
        <input
          type="date"
          value={publishDate}
          onChange={(e) => setPublishDate(e.target.value)}
          required
        />

        <label>Current / New Image</label>

        {preview && (
          <img
            src={preview}
            alt="Blog preview"
            style={styles.preview}
          />
        )}

        <input
          type="file"
          accept="image/jpeg,image/png,image/jpg,image/webp"
          onChange={handleImageChange}
        />

        <p style={styles.note}>
          Leave the image field empty to keep the existing image.
        </p>

        <button type="submit" style={styles.button}>
          Update Blog
        </button>

        <button
          type="button"
          style={styles.cancelButton}
          onClick={() => navigate("/")}
        >
          Cancel
        </button>
      </form>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "600px",
    margin: "40px auto",
    padding: "25px",
    backgroundColor: "#ffffff",
    borderRadius: "10px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
  },
  heading: {
    textAlign: "center",
    marginBottom: "25px",
    color: "#333",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  preview: {
    width: "100%",
    maxHeight: "250px",
    objectFit: "cover",
    borderRadius: "8px",
    marginBottom: "10px",
  },
  note: {
    fontSize: "13px",
    color: "#666",
  },
  error: {
    color: "red",
    textAlign: "center",
  },
  button: {
    padding: "12px",
    backgroundColor: "#007bff",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    marginTop: "10px",
  },
  cancelButton: {
    padding: "12px",
    backgroundColor: "#6c757d",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
};

export default EditBlog;
