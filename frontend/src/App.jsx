
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import AddBlog from "./pages/AddBlog";
import EditBlog from "./pages/EditBlog";
import BlogDetails from "./pages/BlogDetails";

function App() {
  return (
    <BrowserRouter>
 <Navbar />
      <Routes>
        {/* Homepage - Display All Blogs */}
        <Route path="/" element={<Home />} />

        {/* Add New Blog */}
        <Route path="/add-blog" element={<AddBlog />} />

        {/* Edit Existing Blog */}
        <Route path="/edit-blog/:id" element={<EditBlog />} />

        {/* View Blog Details */}
        <Route path="/blog/:id" element={<BlogDetails />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
