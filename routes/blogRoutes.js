import Blog from "../models/blog.js"
import express from "express"

export const blogRoutes = express.Router();
// ✅ Fetch Blogs with Author Info
// router.get("/api/blogs", async (req, res) => {
//     try {
//         const blogs = await Blog.find().populate("author", "username");
//         res.json(blogs);
//     } catch (error) {
//         res.status(500).json({ error: "Failed to fetch blogs" });
//     }
// });

// ✅ Add Blog with User ID
blogRoutes.post("/add", async (req, res) => {
    try {
        const { title, content, imageUrl, author } = req.body;
        const newBlog = new Blog({
            title,
            content,
            imageUrl,
            author: {
                fullName: author.fullName,
                _id: author._id
            },
        });

        const savedBlog = await newBlog.save();
        res.status(201).json({ blog: savedBlog }); // ✅ wrap in an object
    } catch (error) {
        res.status(500).json({ error: "Failed to add blog" });
    }
});


blogRoutes.get("/", async (req, res) => {
    try {
        const blogs = await Blog.find().sort({ _id: -1 }); // Fetch latest blogs first
        res.json(blogs);
    } catch (error) {
        res.status(500).json({ error: "Error fetching blogs" });
    }

}
);


