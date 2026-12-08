
const db = require("../config/db");

// Add New Blog
exports.createBlog = (req, res) => {
    const { title, description, publish_date } = req.body;

    const image = req.file
        ? req.file.filename
        : req.body.image;

    // Validation
    if (!title || !description || !image || !publish_date) {
        return res.status(400).json({
            success: false,
            message: "All fields are required"
        });
    }

    const sql = `
        INSERT INTO blogs (title, description, image, publish_date)
        VALUES (?, ?, ?, ?)
    `;

    db.query(
        sql,
        [title, description, image, publish_date],
        (err, result) => {
            if (err) {
                return res.status(500).json({
                    success: false,
                    message: "Failed to create blog",
                    error: err.message
                });
            }

            res.status(201).json({
                success: true,
                message: "Blog created successfully",
                blogId: result.insertId
            });
        }
    );
};


// Get All Blogs
exports.getAllBlogs = (req, res) => {
    const sql = "SELECT * FROM blogs ORDER BY publish_date DESC";

    db.query(sql, (err, results) => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: "Failed to fetch blogs",
                error: err.message
            });
        }

        res.status(200).json({
            success: true,
            message: "Blogs fetched successfully",
            data: results
        });
    });
};


// Get Blog By ID
exports.getBlogById = (req, res) => {
    const { id } = req.params;

    if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
        return res.status(400).json({
            success: false,
            message: "Invalid blog ID"
        });
    }

    const sql = "SELECT * FROM blogs WHERE id = ?";

    db.query(sql, [id], (err, results) => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: "Failed to fetch blog",
                error: err.message
            });
        }

        if (results.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Blog not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Blog fetched successfully",
            data: results[0]
        });
    });
};


// Update Blog
exports.updateBlog = (req, res) => {
    const { id } = req.params;
    const { title, description, publish_date } = req.body;

    if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
        return res.status(400).json({
            success: false,
            message: "Invalid blog ID"
        });
    }

    if (!title || !description || !publish_date) {
        return res.status(400).json({
            success: false,
            message: "Title, description and publish date are required"
        });
    }

    // Check if blog exists
    db.query(
        "SELECT * FROM blogs WHERE id = ?",
        [id],
        (err, results) => {
            if (err) {
                return res.status(500).json({
                    success: false,
                    message: "Database error",
                    error: err.message
                });
            }

            if (results.length === 0) {
                return res.status(404).json({
                    success: false,
                    message: "Blog not found"
                });
            }

            // Keep old image if no new image is uploaded
            const image = req.file
                ? req.file.filename
                : results[0].image;

            const sql = `
                UPDATE blogs
                SET title = ?,
                    description = ?,
                    image = ?,
                    publish_date = ?
                WHERE id = ?
            `;

            db.query(
                sql,
                [title, description, image, publish_date, id],
                (err, result) => {
                    if (err) {
                        return res.status(500).json({
                            success: false,
                            message: "Failed to update blog",
                            error: err.message
                        });
                    }

                    res.status(200).json({
                        success: true,
                        message: "Blog updated successfully"
                    });
                }
            );
        }
    );
};


// Delete Blog
exports.deleteBlog = (req, res) => {
    const { id } = req.params;

    if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
        return res.status(400).json({
            success: false,
            message: "Invalid blog ID"
        });
    }

    const sql = "DELETE FROM blogs WHERE id = ?";

    db.query(sql, [id], (err, result) => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: "Failed to delete blog",
                error: err.message
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Blog not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Blog deleted successfully"
        });
    });
};
