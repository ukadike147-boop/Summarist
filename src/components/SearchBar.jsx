
function SearchBar({ searchTerm, setSearchTerm }) {
  return (
    <div className="searchbar">
      <input
        placeholder="Search for books..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
    </div>
  );
}

export default SearchBar;