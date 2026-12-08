
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createBlog } from "../services/blogApi";

const AddBlog = () => {
    const navigate = useNavigate();

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [publishDate, setPublishDate] = useState("");
    const [image, setImage] = useState(null);
    const [preview, setPreview] = useState("");
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");

    const handleImageChange = (e) => {
        const file = e.target.files[0];

        if (!file) return;

        const allowedTypes = [
            "image/jpeg",
            "image/png",
            "image/jpg",
            "image/webp"
        ];

        if (!allowedTypes.includes(file.type)) {
            setErrors({
                ...errors,
                image: "Only JPG, JPEG, PNG and WEBP images are allowed"
            });
            setImage(null);
            setPreview("");
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            setErrors({
                ...errors,
                image: "Image size must be less than 5MB"
            });
            setImage(null);
            setPreview("");
            return;
        }

        setImage(file);
        setPreview(URL.createObjectURL(file));

        setErrors({
            ...errors,
            image: ""
        });
    };

    const validateForm = () => {
        const newErrors = {};

        if (!title.trim()) {
            newErrors.title = "Title is required";
        } else if (title.trim().length > 255) {
            newErrors.title = "Title cannot exceed 255 characters";
        }

        if (!description.trim()) {
            newErrors.description = "Description is required";
        }

        if (!publishDate) {
            newErrors.publishDate = "Publish date is required";
        }

        if (!image) {
            newErrors.image = "Please upload an image";
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setMessage("");

        if (!validateForm()) {
            return;
        }

        const formData = new FormData();

        formData.append("title", title.trim());
        formData.append("description", description.trim());
        formData.append("publish_date", publishDate);
        formData.append("image", image);

        try {
            setLoading(true);

            const result = await createBlog(formData);

            if (result.success) {
                setMessage("Blog created successfully!");

                setTitle("");
                setDescription("");
                setPublishDate("");
                setImage(null);
                setPreview("");

                setTimeout(() => {
                    navigate("/");
                }, 1500);
            } else {
                setMessage(result.message || "Failed to create blog");
            }
        } catch (error) {
            setMessage(error.message || "Something went wrong");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.formCard}>
                <h1 style={styles.heading}>Add New Blog</h1>

                {message && (
                    <p style={styles.message}>{message}</p>
                )}

                <form onSubmit={handleSubmit}>
                    <div style={styles.formGroup}>
                        <label>Blog Title</label>

                        <input
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="Enter blog title"
                            maxLength={255}
                            style={styles.input}
                        />

                        {errors.title && (
                            <p style={styles.error}>{errors.title}</p>
                        )}
                    </div>

                    <div style={styles.formGroup}>
                        <label>Description</label>

                        <textarea
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="Enter blog description"
                            rows="6"
                            style={styles.textarea}
                        />

                        {errors.description && (
                            <p style={styles.error}>{errors.description}</p>
                        )}
                    </div>

                    <div style={styles.formGroup}>
                        <label>Publish Date</label>

                        <input
                            type="date"
                            value={publishDate}
                            onChange={(e) => setPublishDate(e.target.value)}
                            style={styles.input}
                        />

                        {errors.publishDate && (
                            <p style={styles.error}>{errors.publishDate}</p>
                        )}
                    </div>

                    <div style={styles.formGroup}>
                        <label>Blog Image</label>

                        <input
                            type="file"
                            accept="image/jpeg,image/png,image/jpg,image/webp"
                            onChange={handleImageChange}
                            style={styles.input}
                        />

                        {errors.image && (
                            <p style={styles.error}>{errors.image}</p>
                        )}

                        {preview && (
                            <img
                                src={preview}
                                alt="Image preview"
                                style={styles.preview}
                            />
                        )}
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        style={styles.button}
                    >
                        {loading ? "Creating Blog..." : "Create Blog"}
                    </button>
                </form>
            </div>
        </div>
    );
};

const styles = {
    container: {
        minHeight: "100vh",
        backgroundColor: "#f4f6f9",
        padding: "40px 20px",
        fontFamily: "Arial, sans-serif"
    },

    formCard: {
        maxWidth: "700px",
        margin: "auto",
        backgroundColor: "#fff",
        padding: "30px",
        borderRadius: "12px",
        boxShadow: "0 4px 15px rgba(0,0,0,0.1)"
    },

    heading: {
        textAlign: "center",
        marginBottom: "30px",
        color: "#222"
    },

    formGroup: {
        marginBottom: "20px",
        display: "flex",
        flexDirection: "column",
        gap: "8px"
    },

    input: {
        padding: "12px",
        border: "1px solid #ccc",
        borderRadius: "6px",
        fontSize: "15px"
    },

    textarea: {
        padding: "12px",
        border: "1px solid #ccc",
        borderRadius: "6px",
        fontSize: "15px",
        resize: "vertical"
    },

    preview: {
        width: "100%",
        maxHeight: "300px",
        objectFit: "contain",
        marginTop: "10px",
        borderRadius: "8px"
    },

    error: {
        color: "red",
        fontSize: "13px",
        margin: "0"
    },

    message: {
        textAlign: "center",
        color: "green",
        fontWeight: "bold"
    },

    button: {
        width: "100%",
        padding: "14px",
        backgroundColor: "#2563eb",
        color: "#fff",
        border: "none",
        borderRadius: "6px",
        fontSize: "16px",
        cursor: "pointer"
    }
};

export default AddBlog;
