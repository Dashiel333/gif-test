export default function Modal({ gif, onClose }) {
  if (!gif) return null

  const originalUrl = gif?.images?.original?.url
  const username = gif?.username || "Unknown"
  const date = gif?.import_datetime || "Unknown"

  const copyLink = () => {
    if (originalUrl) {
      navigator.clipboard.writeText(originalUrl)
      alert("Ссылка скопирована!")
    }
  }

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        background: "rgba(0,0,0,0.6)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 1000,
      }}
      onClick={onClose}
    >
      <div
        style={{ background: "#fff", padding: "20px" }}
        onClick={(e) => e.stopPropagation()}
      >
        {originalUrl && (
          <img
            src={originalUrl}
            alt={gif.title}
            style={{ maxWidth: "500px", maxHeight: "500px" }}
          />
        )}
        <p>Автор: {username}</p>
        <p>Дата: {date}</p>

        <button onClick={copyLink}>Copy link</button>
        {originalUrl && (
          <a href={originalUrl} download style={{ marginLeft: "10px" }}>
            Download
          </a>
        )}
        <br />
        <button onClick={onClose} style={{ marginTop: "10px" }}>
          Close
        </button>
      </div>
    </div>
  )
}
