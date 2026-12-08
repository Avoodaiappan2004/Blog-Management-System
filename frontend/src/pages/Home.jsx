
import React, { useEffect, useState } from "react";
import { getAllBlogs } from "../services/blogApi";

const Home = () => {
    const [blogs, setBlogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        fetchBlogs();
    }, []);

    const fetchBlogs = async () => {
        try {
            const result = await getAllBlogs();

            if (result.success) {
                setBlogs(result.data);
            } else {
                setError("Failed to load blogs");
            }
        } catch (err) {
            setError("Unable to connect to the server");
        } finally {
            setLoading(false);
        }
    };

    const formatDate = (date) => {
        return new Date(date).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "long",
            year: "numeric"
        });
    };

    if (loading) {
        return <h2 style={{ textAlign: "center" }}>Loading blogs...</h2>;
    }

    if (error) {
        return <h2 style={{ textAlign: "center", color: "red" }}>{error}</h2>;
    }

    return (
        <div style={styles.container}>
            <h1 style={styles.heading}>Blog Management</h1>

            <p style={styles.subheading}>
                Explore our latest blog posts
            </p>

            {blogs.length === 0 ? (
                <h3 style={{ textAlign: "center" }}>
                    No blog posts available
                </h3>
            ) : (
                <div style={styles.blogGrid}>
                    {blogs.map((blog) => (
                        <div key={blog.id} style={styles.blogCard}>
                            <img
                                src={`http://localhost:5000/uploads/${blog.image}`}
                                alt={blog.title}
                                style={styles.blogImage}
                            />

                            <div style={styles.blogContent}>
                                <h2 style={styles.blogTitle}>
                                    {blog.title}
                                </h2>

                                <p style={styles.blogDescription}>
                                    {blog.description.length > 150
                                        ? blog.description.substring(0, 150) + "..."
                                        : blog.description}
                                </p>

                                <p style={styles.blogDate}>
                                    Published: {formatDate(blog.publish_date)}
                                </p>

                                <a
                                    href={`/blog/${blog.id}`}
                                    style={styles.readMore}
                                >
                                    Read More →
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

const styles = {
    container: {
        padding: "40px",
        fontFamily: "Arial, sans-serif",
        backgroundColor: "#f5f5f5",
        minHeight: "100vh"
    },

    heading: {
        textAlign: "center",
        color: "#222",
        fontSize: "36px",
        marginBottom: "10px"
    },

    subheading: {
        textAlign: "center",
        color: "#666",
        marginBottom: "40px"
    },

    blogGrid: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
        gap: "25px"
    },

    blogCard: {
        backgroundColor: "#fff",
        borderRadius: "10px",
        overflow: "hidden",
        boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
    },

    blogImage: {
        width: "100%",
        height: "220px",
        objectFit: "cover"
    },

    blogContent: {
        padding: "20px"
    },

    blogTitle: {
        fontSize: "22px",
        color: "#222"
    },

    blogDescription: {
        color: "#555",
        lineHeight: "1.6"
    },

    blogDate: {
        color: "#888",
        fontSize: "14px"
    },

    readMore: {
        display: "inline-block",
        marginTop: "10px",
        color: "#007bff",
        textDecoration: "none",
        fontWeight: "bold"
    }
};

export default Home;
