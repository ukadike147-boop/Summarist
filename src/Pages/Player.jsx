import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";

function Player() {
  const { id } = useParams();
  const [book, setBook] = useState(null);

  useEffect(() => {
    fetch(
      `https://us-central1-summaristt.cloudfunctions.net/getBook?id=${id}`
    )
      .then((response) => response.json())
      .then((data) => setBook(data));
  }, [id]);

  if (!book) return <p>Loading book...</p>;

  return (
    <div className="player">
      <h1>{book.title}</h1>
      <p>{book.summary}</p>

      <audio controls src={book.audioLink} />
    </div>
  );
}

export default Player;