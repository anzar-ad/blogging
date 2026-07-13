function SearchBar({ search, setSearch }) {
  return (
    <div className="container mt-4">

      <input
        type="text"
        className="form-control"
        placeholder="Search blogs..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

    </div>
  );
}

export default SearchBar;