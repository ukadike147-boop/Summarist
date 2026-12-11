
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function SearchBar({ searchTerm, setSearchTerm }) {
  const [books, setBooks] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const statuses = ["selected", "recommended", "suggested"];

    Promise.all(
      statuses.map((status) =>
        fetch(
          `https://us-central1-summaristt.cloudfunctions.net/getBooks?status=${status}`
        ).then((response) => response.json())
      )
    )
      .then((data) => setBooks(data.flat()))
      .catch((error) => console.error(error));
  }, []);

  const filteredBooks = books.filter((book) =>
    book.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="searchbar">
      <input
        placeholder="Search for books..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      {searchTerm.trim() && (
        <div className="searchbar__results">
          {filteredBooks.map((book) => (
            <div
              key={book.id}
              className="searchbar__result"
              onClick={() => {
                navigate(`/book/${book.id}`);
                setSearchTerm("");
              }}
            >
              <img src={book.imageLink} alt={book.title} />
              <div>
                <h4>{book.title}</h4>
                <p>{book.author}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default SearchBar;