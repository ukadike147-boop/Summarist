import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import SearchBar from "../components/SearchBar";
import { useNavigate } from "react-router-dom";
function BookDuration({ audioLink }) {
  const [duration, setDuration] = useState("--:--");

  return (
    <>
      <audio
        src={audioLink}
        preload="metadata"
        onLoadedMetadata={(event) => {
          const total = Math.floor(event.target.duration);

          if (!Number.isFinite(total)) return;

          const minutes = Math.floor(total / 60);
          const seconds = total % 60;

          setDuration(
            `${minutes}:${String(seconds).padStart(2, "0")}`
          );
        }}
      />
      {duration}
    </>
  );
}
function ForYou() {
  const [selectedBook, setSelectedBook] = useState(null);
  const [recommendedBooks, setRecommendedBooks] = useState([]);
  const [suggestedBooks, setSuggestedBooks] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const filteredSuggestedBooks = suggestedBooks.filter((book) =>
  book.title.toLowerCase().includes(searchTerm.toLowerCase())
);
const navigate = useNavigate();
const [sidebarOpen, setSidebarOpen] = useState(false);

 useEffect(() => {
  fetch(
    "https://us-central1-summaristt.cloudfunctions.net/getBooks?status=selected"
  )
    .then((response) => response.json())
    .then((data) => {
      console.log("BOOK DATA:", data);
      setSelectedBook(data[0]);
    });
}, []);
useEffect(() => {
  fetch(
    "https://us-central1-summaristt.cloudfunctions.net/getBooks?status=recommended"
  )
    .then((response) => response.json())
    .then((data) => {
      setRecommendedBooks(data);
    });
}, []);
useEffect(() => {
  fetch(
    "https://us-central1-summaristt.cloudfunctions.net/getBooks?status=suggested"
  )
    .then((response) => response.json())
    .then((data) => {
      setSuggestedBooks(data);
    });
}, []);
const saveBook = (book) => {
  const savedBooks =
    JSON.parse(localStorage.getItem("savedBooks")) || [];

  const alreadySaved = savedBooks.some(
    (savedBook) => savedBook.id === book.id
  );

  if (!alreadySaved) {
    savedBooks.push(book);
    localStorage.setItem(
      "savedBooks",
      JSON.stringify(savedBooks)
    );
  }
};
  return (
  <div className="foryou">
    <button
      className="mobile__menu"
      onClick={() => setSidebarOpen(true)}
      aria-label="Open menu"
    >
      ☰
    </button>

{sidebarOpen && (
  <div
    className="sidebar__overlay"
    onClick={() => setSidebarOpen(false)}
  />
)}

<Sidebar
  isOpen={sidebarOpen}
  closeSidebar={() => setSidebarOpen(false)}
/>
      <div className="foryou__content">
        <SearchBar
  searchTerm={searchTerm}
  setSearchTerm={setSearchTerm}
/>
    <h2>Selected just for you</h2>

    {selectedBook && (
  <div
    className="selected__book--content"
    onClick={() => navigate("/book/" + selectedBook.id)}
  >
    <p>{selectedBook.subTitle}</p>

    <img
      src={selectedBook.imageLink}
      alt={selectedBook.title}
    />

    <div>
      <h3>{selectedBook.title}</h3>
      <p>{selectedBook.author}</p>
      <span>
        ▶ <BookDuration audioLink={selectedBook.audioLink} />
      </span>
    </div>
  </div>
)}

<h2>Recommended For You</h2>
<p className="section__subtitle">
  We think you'll like these
</p>
<div className="books">
{recommendedBooks.map((book) => (
<div
className="book"
key={book.id}
onClick={() => navigate("/book/" + book.id)}
>
<img src={book.imageLink} alt={book.title} />
<h3>{book.title}</h3>
<p>{book.author}</p>
<p>{book.subTitle}</p>
<div className="book__stats">
  <span>⏱ <BookDuration audioLink={book.audioLink} /></span>
  <span>☆ {book.averageRating}</span>
</div>
</div>
))}
</div>
<h2>Suggested For You</h2>
<p className="section__subtitle">
  We think you'll like these
</p>
<div className="books">
{filteredSuggestedBooks.map((book) => (
<div
className="book"
key={book.id}
onClick={() => navigate("/book/" + book.id)}
>
<img src={book.imageLink} alt={book.title} />
<h3>{book.title}</h3>
<p>{book.author}</p>
<p>{book.subTitle}</p>
<div className="book__stats">
  <span>⏱ <BookDuration audioLink={book.audioLink} /></span>
  <span>☆ {book.averageRating}</span>
</div>

</div>

))}

</div>

</div>

</div>

);

}

export default ForYou;