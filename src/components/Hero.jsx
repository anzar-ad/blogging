import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="bg-primary text-white text-center py-5">

      <div className="container">

        <h1 className="display-4">
          Welcome to My Blog
        </h1>

        <p className="lead">
          Read amazing blogs written by developers.
        </p>

        <Link
          to="/create"
          className="btn btn-light btn-lg mt-3"
        >
          Start Writing
        </Link>

      </div>

    </section>
  );
}

export default Hero;