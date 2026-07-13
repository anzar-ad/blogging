import { useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

function Dashboard() {
  const [blogs, setBlogs] = useState([]);
  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) {
      navigate("/login");
      return;
    }

    fetchBlogs();
  }, []);

  async function fetchBlogs() {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/blogs",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setBlogs(res.data);
    } catch (err) {
      console.log(err);
    }
  }

  async function deleteBlog(id) {
    if (!window.confirm("Delete this blog?")) return;

    try {
      await axios.delete(
        `http://localhost:5000/api/blog/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      fetchBlogs();
    } catch (err) {
      console.log(err);
    }
  }

  function logout() {
    localStorage.removeItem("token");
    navigate("/login");
  }

  return (
    <div className="container mt-5">

      <div className="d-flex justify-content-between mb-4">
        <h2>Dashboard</h2>

        <div>
          <Link
            to="/create"
            className="btn btn-success me-2"
          >
            Create Blog
          </Link>

          <button
            className="btn btn-danger"
            onClick={logout}
          >
            Logout
          </button>
        </div>
      </div>

      <div className="row">

        {blogs.length === 0 ? (
          <h4>No Blogs Found</h4>
        ) : (
          blogs.map((blog) => (
            <div className="col-md-4 mb-4" key={blog.id}>
              <div className="card shadow">

                <img
                  src={`http://localhost:5000/uploads/${blog.image}`}
                  className="card-img-top"
                  style={{ height: "220px", objectFit: "cover" }}
                  alt={blog.title}
                />

                <div className="card-body">

                  <h5>{blog.title}</h5>

                  <p>
                    {blog.content.substring(0, 80)}...
                  </p>

                  <Link
                    to={`/blog/${blog.id}`}
                    className="btn btn-primary btn-sm me-2"
                  >
                    View
                  </Link>

                  <Link
                    to={`/edit/${blog.id}`}
                    className="btn btn-warning btn-sm me-2"
                  >
                    Edit
                  </Link>

                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => deleteBlog(blog.id)}
                  >
                    Delete
                  </button>

                </div>

              </div>
            </div>
          ))
        )}

      </div>

    </div>
  );
}

export default Dashboard;