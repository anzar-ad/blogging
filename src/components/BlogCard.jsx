import { Link } from "react-router-dom";

function BlogCard({ blog }) {
  return (
    <div className="col-md-4 mb-4">

      <div className="card shadow h-100">

        <img
          src={`http://localhost:5000/uploads/${blog.image}`}
          className="card-img-top"
          alt={blog.title}
          style={{ height: "220px", objectFit: "cover" }}
        />

        <div className="card-body">

          <h4>{blog.title}</h4>

          <p>
            {blog.content.substring(0, 100)}...
          </p>

          <Link
            to={`/blog/${blog.id}`}
            className="btn btn-primary"
          >
            Read More
          </Link>

        </div>

      </div>

    </div>
  );
}

export default BlogCard;