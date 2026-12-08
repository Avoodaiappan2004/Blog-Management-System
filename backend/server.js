
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");
dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
const blogRoutes = require("./routes/blogRoutes");
app.use("/api/blogs", blogRoutes);
const db = require("./config/db");
app.get("/", (req, res) => {
    res.status(200).json({
        message: "Blog Management API is running successfully!"
    });
});
app.get("/api/db-test", (req, res) => {
    db.query("SELECT 1 AS result", (err, results) => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: "Database connection failed",
                error: err.message
            });
        }

        res.status(200).json({
            success: true,
            message: "MySQL database is connected successfully",
            data: results
        });
    });
});
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log( `Server running on http://localhost:${PORT}`);
});
