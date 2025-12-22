import { useState } from "react";
import Modal from "./Modal";

export default function Main() {
  const [query, setQuery] = useState("");
  const [gifs, setGifs] = useState([]);
  const [selectedGif, setSelectedGif] = useState(null);

  const API_KEY = import.meta.env.VITE_GIPHY_API_KEY;

  const searchGifs = async () => {
    if (!query) return;

    try {
      const res = await fetch(
        `https://api.giphy.com/v1/gifs/search?api_key=${API_KEY}&q=${query}&limit=12`
      );
      const data = await res.json();
      setGifs(data.data || []);
    } catch (err) {
      console.error("Ошибка при запросе Giphy:", err);
    }
  };

  return (
    <main>
      <div className="flex gap-3 justify-center mb-6">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search GIF"
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              searchGifs();
            }
          }}
          className="text-center placeholder: border px-3 py-2 rounded"
        />
        <button onClick={searchGifs}>Search</button>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "10px",
        }}
      >
        {gifs.map((gif) => (
          <img
            key={gif.id}
            src={gif?.images?.fixed_height?.url}
            alt={gif?.title || "GIF"}
            style={{ cursor: "pointer" }}
            onClick={() => setSelectedGif(gif)}
          />
        ))}
      </div>

      {selectedGif && (
        <Modal gif={selectedGif} onClose={() => setSelectedGif(null)} />
      )}
    </main>
  );
}
