import { useEffect, useState } from "react";
import axios from "axios";
import Hero from "../components/Hero";
import SearchBar from "../components/SearchBar";
import BlogCard from "../components/BlogCard";

function Home() {
  const [blogs, setBlogs] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    getBlogs();
  }, []);

  const getBlogs = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/blogs");
      setBlogs(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const filteredBlogs = blogs.filter((blog) =>
    blog.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <Hero />

      <SearchBar search={search} setSearch={setSearch} />

      <div className="container mt-5">
        <div className="row">
          {filteredBlogs.length > 0 ? (
            filteredBlogs.map((blog) => (
              <BlogCard key={blog.id} blog={blog} />
            ))
          ) : (
            <h3 className="text-center">No Blogs Found</h3>
          )}
        </div>
      </div>
    </>
  );
}

export default Home;