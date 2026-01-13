import { useState, useEffect } from "react";
import { Gif } from "../types";

interface ModalProps {
  gif: Gif | null;
  onClose: () => void;
}

export default function Modal({ gif, onClose }: ModalProps) {
  const [imgLoading, setImgLoading] = useState(true);
  const [imgError, setImgError] = useState(false);

  // Логируем открытие модала один раз
  useEffect(() => {
    if (gif) {
      console.log("MODAL RENDER", gif);
      setImgLoading(true);
      setImgError(false);
    }
  }, [gif]);

  if (!gif) return null;

  const originalUrl = gif.images.original.url;
  const username = gif.username || "Unknown";
  const date = gif.import_datetime || "Unknown";

  const copyLink = () => {
    if (!originalUrl) return;
    navigator.clipboard.writeText(originalUrl);
    alert("Ссылка скопирована!");
  };

  return (
    <div
      className="fixed top-0 left-0 w-full h-full bg-black/60 flex justify-center items-center z-50"
      onClick={onClose}
    >
      <div
        className="bg-white p-5 rounded max-w-full"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-center items-center mb-3">
          {imgLoading && !imgError && <p className="text-gray-500">Loading...</p>}
          {imgError && <p className="text-red-500">Failed to load image</p>}
          {!imgError && (
            <img
              src={originalUrl}
              alt={gif.title}
              className={`max-w-[500px] max-h-[500px] ${imgLoading ? "hidden" : "block"}`}
              onLoad={() => setImgLoading(false)}
              onError={() => {
                setImgLoading(false);
                setImgError(true);
              }}
            />
          )}
        </div>

        <p>Автор: {username}</p>
        <p>Дата: {date}</p>

        <div className="mt-4 flex justify-center gap-2">
          <button
            onClick={copyLink}
            disabled={!originalUrl}
            className={`px-3 py-1 rounded text-black ${originalUrl ? "bg-blue-500 hover:bg-blue-600" : "bg-gray-300 cursor-not-allowed"}`}
          >
            Copy link
          </button>
          {originalUrl && (
            <a
              href={originalUrl}
              download
              className="px-3 py-1 flex items-center bg-gray-300 rounded hover:bg-gray-400"
            >
              Download
            </a>
          )}
        </div>

        <button
          onClick={onClose}
          className="mt-3 px-3 py-1 bg-red-500 text-black rounded hover:bg-red-600"
        >
          Close
        </button>
      </div>
    </div>
  );
}
