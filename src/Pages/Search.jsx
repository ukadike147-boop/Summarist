import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import SearchBar from "../components/SearchBar";
function Search() {
  const [searchTerm, setSearchTerm] = useState("");
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
  fetch(
    "https://us-central1-summaristt.cloudfunctions.net/getBooks?status=recommended"
  )
    .then((response) => response.json())
    .then((data) => setBooks(data))
    .catch((error) => console.error(error))
    .finally(() => setLoading(false));
}, []);
const filteredBooks = books.filter((book) =>
  book.title.toLowerCase().includes(searchTerm.toLowerCase())
);

  return (
  <div>
    <div className="search__header">
      <h1>Search Books</h1>
      <SearchBar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />
    </div>

    <div className="books">
  {loading ? (
  <p>Loading books...</p>
) : filteredBooks.length === 0 ? (
    <p>No books found. Try another title.</p>
  ) : (
    filteredBooks.map((book) => (
       <Link
  to={`/book/${book.id}`}
  className="book"
  key={book.id}
>
  <img src={book.imageLink} alt={book.title} />
  <h3>{book.title}</h3>
  <p>{book.author}</p>
</Link>
       ))
  )}
    </div>
  </div>
 );
}

export default Search;