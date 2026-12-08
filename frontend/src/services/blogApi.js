
const API_URL = "http://localhost:5000/api/blogs";

// Get All Blogs
export const getAllBlogs = async () => {
    const response = await fetch(API_URL);

    if (!response.ok) {
        throw new Error("Failed to fetch blogs");
    }

    return response.json();
};

// Get Blog By ID
export const getBlogById = async (id) => {
    const response = await fetch(`${API_URL}/${id}`);

    if (!response.ok) {
        throw new Error("Failed to fetch blog details");
    }

    return response.json();
};

// Create Blog
export const createBlog = async (formData) => {
    const response = await fetch(API_URL, {
        method: "POST",
        body: formData
    });

    if (!response.ok) {
        throw new Error("Failed to create blog");
    }

    return response.json();
};

// Update Blog
export const updateBlog = async (id, formData) => {
    const response = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        body: formData
    });

    if (!response.ok) {
        throw new Error("Failed to update blog");
    }

    return response.json();
};

// Delete Blog
export const deleteBlog = async (id) => {
    const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    });

    if (!response.ok) {
        throw new Error("Failed to delete blog");
    }

    return response.json();
};
