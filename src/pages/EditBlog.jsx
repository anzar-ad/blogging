import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

function EditBlog() {

  const { id } = useParams();

  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  const [title, setTitle] = useState("");

  const [content, setContent] = useState("");

  const [image, setImage] = useState(null);

  useEffect(() => {

    getBlog();

  }, []);

  async function getBlog() {

    try {

      const res = await axios.get(
        `http://localhost:5000/api/blog/${id}`
      );

      setTitle(res.data.title);

      setContent(res.data.content);

    } catch (err) {

      console.log(err);

    }

  }

  async function handleSubmit(e) {

    e.preventDefault();

    const formData = new FormData();

    formData.append("title", title);

    formData.append("content", content);

    if (image) {

      formData.append("image", image);

    }

    try {

      await axios.put(

        `http://localhost:5000/api/blog/${id}`,

        formData,

        {

          headers: {

            Authorization: `Bearer ${token}`,

            "Content-Type": "multipart/form-data",

          },

        }

      );

      alert("Blog Updated Successfully");

      navigate("/dashboard");

    } catch (err) {

      console.log(err);

      alert("Update Failed");

    }

  }

  return (

    <div className="container mt-5">

      <div className="card shadow p-4">

        <h2 className="text-center mb-4">

          Edit Blog

        </h2>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            className="form-control mb-3"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />

          <textarea
            className="form-control mb-3"
            rows="8"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
          ></textarea>

          <input
            type="file"
            className="form-control mb-3"
            onChange={(e) => setImage(e.target.files[0])}
          />

          <button className="btn btn-warning w-100">

            Update Blog

          </button>

        </form>

      </div>

    </div>

  );

}

export default EditBlog;