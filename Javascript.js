Javascrpt.js,
const express = require("express");
const cors = require("cors");
const morgan = require("morgan");

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

// In-memory database
let posts = [
  { id: 1, title: "First Post", content: "Hello CommunityHub!" },
  { id: 2, title: "Second Post", content: "Learning backend is fun!" }
];

// Custom Middleware (Logger)
const logger = (req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
};

app.use(logger);

// Routes

// GET all posts
app.get("/posts", (req, res) => {
  res.json(posts);
});

// GET single post
app.get("/posts/:id", (req, res) => {
  const post = posts.find(p => p.id === parseInt(req.params.id));
  
  if (!post) {
    return res.status(404).json({ message: "Post not found" });
  }

  res.json(post);
});

// POST create new post
app.post("/posts", (req, res) => {
  const { title, content } = req.body;

  if (!title || !content) {
    return res.status(400).json({ message: "Title and content required" });
  }

  const newPost = {
    id: posts.length + 1,
    title,
    content
  };

  posts.push(newPost);
  res.status(201).json(newPost);
});

// PUT update post
app.put("/posts/:id", (req, res) => {
  const { title, content } = req.body;
  const postIndex = posts.findIndex(p => p.id === parseInt(req.params.id));

  if (postIndex === -1) {
    return res.status(404).json({ message: "Post not found" });
  }

  posts[postIndex] = {
    ...posts[postIndex],
    title: title || posts[postIndex].title,
    content: content || posts[postIndex].content
  };

  res.json(posts[postIndex]);
});

// DELETE post
app.delete("/posts/:id", (req, res) => {
  const postIndex = posts.findIndex(p => p.id === parseInt(req.params.id));

  if (postIndex === -1) {
    return res.status(404).json({ message: "Post not found" });
  }

  const deletedPost = posts.splice(postIndex, 1);
  res.json(deletedPost[0]);
});

// Error Handling Middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: "Something went wrong!" });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

README.md..Markdown,
# CommunityHub API

## Features
- CRUD operations for posts
- Middleware (logger, error handling)
- RESTful API design

## Run Project
npm install
npm run dev

## Endpoints
GET /posts
POST /posts
PUT /posts/:id
DELETE /posts/:id
