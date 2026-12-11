import { useParams } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import SearchBar from "../components/SearchBar";
import { useState, useEffect, useRef } from "react";
import { FaPlay, FaPause, FaUndo, FaRedo } from "react-icons/fa";

function Player() {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [fontSize, setFontSize] = useState(16);
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");


  useEffect(() => {
    fetch(
      `https://us-central1-summaristt.cloudfunctions.net/getBook?id=${id}`
    )
      .then((response) => response.json())
      .then((data) => setBook(data));
  }, [id]);

  if (!book) return <p>Loading book...</p>;
  function togglePlay() {
  if (audioRef.current.paused) {
    audioRef.current.play();
  } else {
    audioRef.current.pause();
  }
}
function skipTime(seconds) {
  const audio = audioRef.current;

  if (!audio || !Number.isFinite(audio.duration)) return;

  audio.currentTime = Math.max(
    0,
    Math.min(audio.duration, audio.currentTime + seconds)
  );
}
function formatTime(time) {
  if (!Number.isFinite(time)) return "0:00";

  const minutes = Math.floor(time / 60);
  const seconds = Math.floor(time % 60);

  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
}
  return (
  <div className="player">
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
  fontSize={fontSize}
  setFontSize={setFontSize}
/>
    <div className="player__content">
      <SearchBar
  searchTerm={searchTerm}
  setSearchTerm={setSearchTerm}
/>
      <h1>{book.title}</h1>

      <p style={{ fontSize: `${fontSize}px` }}>
        {book.summary}
      </p>
    </div>

    <div className="player__controls">
  <audio
    ref={audioRef}
    src={book.audioLink}
    onPlay={() => setIsPlaying(true)}
    onPause={() => setIsPlaying(false)}
    onEnded={() => setIsPlaying(false)}
    onTimeUpdate={(e) => setCurrentTime(e.target.currentTime)}
    onLoadedMetadata={(e) => setDuration(e.target.duration)}
  />
   <button onClick={() => skipTime(-10)} aria-label="Rewind 10 seconds">
  <FaUndo />
</button>
  <button
    onClick={togglePlay}
    aria-label={isPlaying ? "Pause" : "Play"}
  >
    {isPlaying ? <FaPause /> : <FaPlay />}
  </button>
  <button onClick={() => skipTime(10)} aria-label="Forward 10 seconds">
  <FaRedo />
</button>
 <span>{formatTime(currentTime)}</span>
  <input
    type="range"
    min="0"
    max={duration}
    value={currentTime}
    step="0.1"
    onChange={(e) => {
      audioRef.current.currentTime = Number(e.target.value);
      setCurrentTime(Number(e.target.value));
    }}
  />
  <span>{formatTime(duration)}</span>
</div>
</div>
);
}

export default Player;