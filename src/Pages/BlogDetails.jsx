import React from "react";

import { useParams, useLocation } from "react-router-dom";

const BlogDetails = () => {
  const { id } = useParams();
  const location = useLocation();
  const blog = location.state?.blog;

  if (!blog) {
    return <p>No blog data found for ID {id}</p>;
  }

  return (
    <div style={{ padding: "100px" }}>
      <h2>{blog.title}</h2>
      <p>📅 {blog.date}</p>
      <img src={blog.image} alt={blog.title} style={{ width: "400px" }} />
      <p>{blog.description}</p>
    </div>
  );
};

export default BlogDetails;


