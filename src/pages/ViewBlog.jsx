import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, Link } from "react-router-dom";

function ViewBlog() {
  const { id } = useParams();

  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBlog();
  }, []);

  async function fetchBlog() {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/blog/${id}`
      );

      setBlog(res.data);
    } catch (err) {
      console.log(err);
      alert("Unable to load blog.");
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="container mt-5 text-center">
        <h3>Loading...</h3>
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="container mt-5 text-center">
        <h3>Blog Not Found</h3>

        <Link to="/" className="btn btn-primary mt-3">
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="container mt-5">

      <div className="card shadow">

        {blog.image && (
          <img
            src={`http://localhost:5000/uploads/${blog.image}`}
            className="card-img-top"
            alt={blog.title}
            style={{ maxHeight: "450px", objectFit: "cover" }}
          />
        )}

        <div className="card-body">

          <h2 className="mb-3">{blog.title}</h2>

          <p className="text-muted">
            {blog.created_at
              ? new Date(blog.created_at).toLocaleDateString()
              : ""}
          </p>

          <hr />

          <p style={{ whiteSpace: "pre-line" }}>
            {blog.content}
          </p>

          <Link
            to="/"
            className="btn btn-primary mt-3"
          >
            Back
          </Link>

        </div>

      </div>

    </div>
  );
}

export default ViewBlog;