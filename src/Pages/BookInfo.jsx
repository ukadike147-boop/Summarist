import Sidebar from "../components/Sidebar";
import SearchBar from "../components/SearchBar";
import { Link, useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { BsBookmark } from "react-icons/bs";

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
function BookInfo() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [book, setBook] = useState(null);
  const [isSaved, setIsSaved] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
const [searchTerm, setSearchTerm] = useState("");
  useEffect(() => {
  fetch(
    `https://us-central1-summaristt.cloudfunctions.net/getBook?id=${id}`
  )
    .then((response) => response.json())
    .then((data) => {
  console.log("Book details:", data);
  setBook(data);
})
    .catch((error) => {
      console.error("Error fetching book:", error);
    });
}, [id]);
useEffect(() => {
  if (!book) return;

  const savedBooks = JSON.parse(
    localStorage.getItem("savedBooks")
  ) || [];

  setIsSaved(savedBooks.some(b => b.id === book.id));
}, [book]);
const saveBook = () => {
  if (!book) return;

  const savedBooks =
    JSON.parse(localStorage.getItem("savedBooks")) || [];

  const alreadySaved = savedBooks.some(
    (savedBook) => savedBook.id === book.id
  );

  if (alreadySaved) {
    alert("This book is already saved!");
    return;
  }

  savedBooks.push(book);

  localStorage.setItem(
    "savedBooks",
    JSON.stringify(savedBooks)
  );

  alert("Book saved successfully!");
  setIsSaved(true);
};
const removeBook = () => {
  const savedBooks = JSON.parse(
    localStorage.getItem("savedBooks")
  ) || [];

  const updatedBooks = savedBooks.filter(
    (savedBook) => savedBook.id !== book.id
  );

  localStorage.setItem(
    "savedBooks",
    JSON.stringify(updatedBooks)
  );

  alert("Book removed!");
  setIsSaved(false);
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

    <div className="book-info">
    {book ? (
  <div>
    <div className="book-info__header">
      <img
        src={book.imageLink}
        alt={book.title}
      />

      <div className="book-info__details">
        <h2>{book.title}</h2>
        <h3>{book.author}</h3>
        <p>{book.subTitle}</p>
        <div className="book-info__stats">
          <span>
  <BookDuration audioLink={book.audioLink} />
</span>
  <span>☆ {book.averageRating} ({book.totalRating} ratings)</span>
  <span>{book.type}</span>
  <span>💡 {book.keyIdeas} Key Ideas</span>
</div>
         <div className="book-info__actions">
  <button onClick={() => navigate(`/player/${id}`)}>
    Read
  </button>

  <button onClick={() => navigate(`/player/${id}`)}>
    Listen
  </button>
</div>
        <button
  className="book-info__library"
  onClick={isSaved ? removeBook : saveBook}
>
  <BsBookmark />
  {isSaved
    ? "Remove title from My Library"
    : "Add title to My Library"}
</button>

      </div>
    </div>
        <h3>What's it about?</h3>

<div className="book-info__tags">
  {book.tags?.map((tag) => (
    <span key={tag}>{tag}</span>
  ))}
</div>

<p>{book.bookDescription}</p>
        <h3>Book Summary</h3>
<p>{book.summary}</p>
        <audio controls src={book.audioLink}>
  Your browser does not support audio.
</audio>
      </div>
    ) : (
      <p>Loading book...</p>
    )}
  </div>
  </div>
  </div>
);
}

export default BookInfo;