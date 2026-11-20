import { Link } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import SearchBar from "../components/SearchBar";
import { useEffect, useState } from "react";

function MyLibrary() {
  const [savedBooks, setSavedBooks] = useState([]);
  const [finishedBooks, setFinishedBooks] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("savedBooks")) || [];
    const finished = JSON.parse(localStorage.getItem("finishedBooks")) || [];

    setSavedBooks(saved);
    setFinishedBooks(finished);
  }, []);
  
  const filteredSavedBooks = savedBooks.filter((book) =>
  book.title.toLowerCase().includes(searchTerm.toLowerCase())
);

const filteredFinishedBooks = finishedBooks.filter((book) =>
  book.title.toLowerCase().includes(searchTerm.toLowerCase())
);
const removeBook = (book) => {
  const updatedBooks = savedBooks.filter(
    (savedBook) => savedBook.id !== book.id
  );

  setSavedBooks(updatedBooks);

  localStorage.setItem(
    "savedBooks",
    JSON.stringify(updatedBooks)
  );
};
const removeFinishedBook = (book) => {
  const updatedBooks = finishedBooks.filter(
    (finishedBook) => finishedBook.id !== book.id
  );

  setFinishedBooks(updatedBooks);

  localStorage.setItem(
    "finishedBooks",
    JSON.stringify(updatedBooks)
  );
};

const markAsFinished = (book) => {
  const updatedSavedBooks = savedBooks.filter(
    (savedBook) => savedBook.id !== book.id
  );

  const updatedFinishedBooks = finishedBooks.some(
  (finishedBook) => finishedBook.id === book.id
)
  ? finishedBooks
  : [...finishedBooks, book];

  setSavedBooks(updatedSavedBooks);
  const uniqueFinished = updatedFinishedBooks.filter(
  (book, index, books) =>
    books.findIndex((item) => item.id === book.id) === index
);

setFinishedBooks(uniqueFinished);

localStorage.setItem(
  "finishedBooks",
  JSON.stringify(uniqueFinished)
);

  localStorage.setItem(
    "savedBooks",
    JSON.stringify(updatedSavedBooks)
  );
};

  return (
    <div className="foryou">
      <Sidebar />

      <div className="foryou__content">
        <SearchBar
  searchTerm={searchTerm}
  setSearchTerm={setSearchTerm}
/>
        <h1>My Library</h1>

        <h2>Saved Books</h2>

{savedBooks.length === 0 ? (
  <div className="library__empty">
    <p>You have no saved books yet.</p>
  </div>
) : (
  <div className="books">
    {filteredSavedBooks.map((book) => (
      <div className="book" key={book.id}>
        <Link to={`/book/${book.id}`}>
  <img src={book.imageLink} alt={book.title} />
</Link>
        <Link to={`/book/${book.id}`}>
  <h3>{book.title}</h3>
</Link>
        <p>{book.author}</p>
        <button
  className="book__button"
  onClick={() => removeFinishedBook(book)}
>
  Remove Book
</button>

        <button
  className="book__button"
  onClick={() => markAsFinished(book)}
>
  Mark as Finished
</button>
<button
  className="book__button"
  onClick={() => removeBook(book)}
>
  Remove Book
</button>
      </div>
    ))}
  </div>
)}

<h2>Finished Books</h2>

{finishedBooks.length === 0 ? (
  <div className="library__empty">
    <p>You have no finished books yet.</p>
  </div>
) : (
  <div className="books">
    {filteredFinishedBooks.map((book) => (
      <div className="book" key={book.id}>
        <Link to={`/book/${book.id}`}>
  <img src={book.imageLink} alt={book.title} />
</Link>
        <Link to={`/book/${book.id}`}>
  <h3>{book.title}</h3>
</Link>
        <p>{book.author}</p>
      </div>
    ))}
  </div>
)}

      </div>
    </div>
  );
}

export default MyLibrary;