import { useState, useRef, useEffect } from "react";
import type { Gif } from "../types";
import Modal from "./Modal";

const Main: React.FC = () => {
  const [query, setQuery] = useState<string>("");
  const [gifs, setGifs] = useState<Gif[]>([]);
  const [selectedGif, setSelectedGif] = useState<Gif | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const API_KEY = import.meta.env.VITE_GIPHY_API_KEY; 
  const controllerRef = useRef<AbortController | null>(null);

  useEffect(() => {
    const savedQuery = localStorage.getItem("query");
    const savedGifs = localStorage.getItem("gifs");

    if (savedQuery) setQuery(savedQuery);
    if (savedGifs) {
      try {
        setGifs(JSON.parse(savedGifs));
      } catch {
        setGifs([]);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("query", query);
    localStorage.setItem("gifs", JSON.stringify(gifs));
  }, [query, gifs]);

  const searchGifs = async (searchQuery: string) => {
    if (!searchQuery.trim()) {
      setError("Введите поисковый запрос");
      setGifs([]);
      return;
    }

    setLoading(true);
    setError(null);

    controllerRef.current?.abort();
    const controller = new AbortController();
    controllerRef.current = controller;

    try {
      const res = await fetch(
        `https://api.giphy.com/v1/gifs/search?api_key=${API_KEY}&q=${encodeURIComponent(
          searchQuery
        )}&limit=12`,
        { signal: controller.signal }
      );
      if (!res.ok) throw new Error("Ошибка сети");
      const data = await res.json();

      if (!data.data || data.data.length === 0) {
        setGifs([]);
        setError("GIF по этому запросу не найден");
      } else {
        setGifs(data.data);
        setError(null);
      }
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") return;
      setError("Ошибка. Не удалось загрузить GIF");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
  };

  // Дебаунс через useEffect
  useEffect(() => {
    if (!query.trim()) return;

    const timer = setTimeout(() => {
      searchGifs(query);
    }, 2000);

    return () => clearTimeout(timer);
  }, [query]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      searchGifs(query);
    }
  };

  return (
    <main className="p-6">
      <div className="flex gap-3 justify-center mb-6">
        <input
          value={query}
          onChange={handleInputChange}
          placeholder="Search GIF"
          onKeyDown={handleKeyDown}
          className="text-center border px-3 py-2 rounded placeholder:text-gray-400"
        />
        <button
          onClick={() => searchGifs(query)}
          className="px-4 py-2 bg-blue-500 text-black rounded hover:bg-blue-600"
        >
          Search
        </button>
      </div>

      {loading && <p className="text-center text-gray-500">Loading...</p>}
      {error && <p className="text-center text-red-500">{error}</p>}

      <div className="grid grid-cols-3 gap-2">
        {gifs.map((gif) => (
          <img
            key={gif.id}
            src={gif.images.fixed_height.url}
            alt={gif.title || "GIF"}
            className="cursor-pointer"
            onClick={(e) => {
              e.stopPropagation();
              console.log("CLICK on gif:", gif); 
              setSelectedGif({ ...gif });
            }}
          />
        ))}
      </div>

      {selectedGif && (
        <Modal gif={selectedGif} onClose={() => setSelectedGif(null)} />
      )}
    </main>
  );
};

export default Main;
