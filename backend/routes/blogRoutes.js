
const express = require("express");
const router = express.Router();

const blogController = require("../controllers/blogController");
const upload = require("../middleware/upload");

// Create Blog
router.post(
    "/",
    upload.single("image"),
    blogController.createBlog
);

// Get All Blogs
router.get(
    "/",
    blogController.getAllBlogs
);

// Get Blog By ID
router.get(
    "/:id",
    blogController.getBlogById
);

// Update Blog
router.put(
    "/:id",
    upload.single("image"),
    blogController.updateBlog
);

// Delete Blog
router.delete(
    "/:id",
    blogController.deleteBlog
);

module.exports = router;
