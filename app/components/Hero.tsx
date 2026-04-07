interface HeroProps {
  mode: "video" | "playlist";
  setMode: (mode: "video" | "playlist") => void;
  extractionMethod: "client" | "server";
  setExtractionMethod: (method: "client" | "server") => void;
  url: string;
  setUrl: (url: string) => void;
  loading: boolean;
  onFetch: () => void;
  onKeyDown: (e: React.KeyboardEvent) => void;
  error: string | null;
  maxResults: number;
  setMaxResults: (max: number) => void;
}

export default function Hero({
  mode,
  setMode,
  extractionMethod,
  setExtractionMethod,
  url,
  setUrl,
  loading,
  onFetch,
  onKeyDown,
  error,
  maxResults,
  setMaxResults,
}: HeroProps) {
  return (
    <section
      style={{
        padding: "64px 32px 48px",
        maxWidth: 760,
        margin: "0 auto",
        width: "100%",
        textAlign: "center",
      }}
    >
      <h1
        style={{
          fontFamily: "'Syne', sans-serif",
          fontSize: "clamp(36px, 5vw, 56px)",
          fontWeight: 800,
          lineHeight: 1.05,
          letterSpacing: "-0.03em",
          margin: "0 0 16px",
          background: "linear-gradient(135deg, #fafafa 0%, #888 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}
      >
        Download YouTube
        <br />
        Subtitles Instantly
      </h1>
      <p
        style={{
          color: "var(--text-muted)",
          fontSize: 16,
          margin: "0 0 40px",
          lineHeight: 1.7,
        }}
      >
        Paste any YouTube URL. Get subtitles in SRT, VTT, TXT, JSON, or XML
        format.
        <br />
        <span style={{ color: "var(--accent)" }}>
          ✨ Now with client-side extraction
        </span>{" "}
        - bypasses all IP blocks!
      </p>

      {/* Mode Toggle */}
      <div
        style={{
          display: "flex",
          gap: 8,
          justifyContent: "center",
          marginBottom: 24,
        }}
      >
        <button
          onClick={() => setMode("video")}
          style={{
            background: mode === "video" ? "var(--accent)" : "var(--surface)",
            color: mode === "video" ? "white" : "var(--text-muted)",
            border: `1px solid ${mode === "video" ? "var(--accent)" : "var(--border)"}`,
            borderRadius: 8,
            padding: "8px 20px",
            fontSize: 14,
            fontWeight: 600,
            transition: "all 0.15s",
            display: "flex",
            alignItems: "center",
            gap: 8,
          }}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
            <line x1="8" y1="21" x2="16" y2="21" />
            <line x1="12" y1="17" x2="12" y2="21" />
          </svg>
          Single Video
        </button>
        <button
          onClick={() => setMode("playlist")}
          style={{
            background:
              mode === "playlist" ? "var(--accent)" : "var(--surface)",
            color: mode === "playlist" ? "white" : "var(--text-muted)",
            border: `1px solid ${mode === "playlist" ? "var(--accent)" : "var(--border)"}`,
            borderRadius: 8,
            padding: "8px 20px",
            fontSize: 14,
            fontWeight: 600,
            transition: "all 0.15s",
            display: "flex",
            alignItems: "center",
            gap: 8,
          }}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" />
          </svg>
          Playlist
        </button>
      </div>

      {/* Extraction Method Toggle */}
      {mode === "video" && (
        <div
          style={{
            display: "flex",
            gap: 8,
            justifyContent: "center",
            marginBottom: 16,
          }}
        >
          <button
            onClick={() => setExtractionMethod("client")}
            style={{
              background:
                extractionMethod === "client"
                  ? "rgba(34, 197, 94, 0.2)"
                  : "var(--surface)",
              color:
                extractionMethod === "client" ? "#22c55e" : "var(--text-muted)",
              border: `1px solid ${extractionMethod === "client" ? "rgba(34, 197, 94, 0.5)" : "var(--border)"}`,
              borderRadius: 8,
              padding: "6px 16px",
              fontSize: 13,
              fontWeight: 500,
            }}
          >
            🚀 Client-side (Recommended)
          </button>
          <button
            onClick={() => setExtractionMethod("server")}
            style={{
              background:
                extractionMethod === "server"
                  ? "var(--surface-2)"
                  : "var(--surface)",
              color:
                extractionMethod === "server"
                  ? "var(--text)"
                  : "var(--text-muted)",
              border: `1px solid ${extractionMethod === "server" ? "var(--border)" : "var(--border)"}`,
              borderRadius: 8,
              padding: "6px 16px",
              fontSize: 13,
              fontWeight: 500,
            }}
          >
            🖥️ Server-side
          </button>
        </div>
      )}

      {/* Search bar */}
      <div
        style={{
          display: "flex",
          gap: 8,
          maxWidth: 640,
          margin: "0 auto",
          flexDirection: "column",
        }}
      >
        <div style={{ display: "flex", gap: 8 }}>
          <div style={{ flex: 1, position: "relative" }}>
            <div
              style={{
                position: "absolute",
                left: 14,
                top: "50%",
                transform: "translateY(-50%)",
                color: "var(--text-dim)",
                pointerEvents: "none",
              }}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48" />
              </svg>
            </div>
            <input
              type="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              onKeyDown={onKeyDown}
              placeholder={
                mode === "video"
                  ? "https://www.youtube.com/watch?v=..."
                  : "https://www.youtube.com/playlist?list=..."
              }
              style={{ paddingLeft: 40 }}
            />
          </div>
          <button
            onClick={onFetch}
            disabled={loading || !url.trim()}
            style={{
              background: loading ? "var(--surface-2)" : "var(--accent)",
              color: loading ? "var(--text-muted)" : "white",
              border: "none",
              borderRadius: 8,
              padding: "12px 24px",
              fontSize: 14,
              fontWeight: 600,
              letterSpacing: "0.01em",
              transition: "all 0.15s",
              whiteSpace: "nowrap",
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            {loading ? (
              <>
                <span
                  style={{
                    width: 14,
                    height: 14,
                    border: "2px solid var(--text-dim)",
                    borderTopColor: "var(--text-muted)",
                    borderRadius: "50%",
                    display: "inline-block",
                    animation: "spin 0.8s linear infinite",
                  }}
                />
                {mode === "playlist" ? "Processing..." : "Fetching..."}
              </>
            ) : mode === "video" ? (
              "Fetch Subtitles"
            ) : (
              "Fetch Playlist"
            )}
          </button>
        </div>

        {/* Playlist options */}
        {mode === "playlist" && (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              padding: "12px 16px",
              background: "var(--surface)",
              borderRadius: 8,
              border: "1px solid var(--border)",
            }}
          >
            <span style={{ fontSize: 13, color: "var(--text-muted)" }}>
              Max videos:
            </span>
            <select
              value={maxResults}
              onChange={(e) => setMaxResults(Number(e.target.value))}
              style={{ width: "auto", minWidth: 80 }}
            >
              <option value={10}>10</option>
              <option value={25}>25</option>
              <option value={50}>50</option>
            </select>
            <span
              style={{
                fontSize: 12,
                color: "var(--text-dim)",
                marginLeft: "auto",
              }}
            >
              ⚠️ Playlist uses client-side extraction (slower)
            </span>
          </div>
        )}
      </div>

      {error && (
        <div
          className="animate-fade-up"
          style={{
            marginTop: 16,
            padding: "12px 16px",
            background: "rgba(220, 38, 38, 0.08)",
            border: "1px solid rgba(220, 38, 38, 0.3)",
            borderRadius: 8,
            color: "#f87171",
            fontSize: 14,
            maxWidth: 640,
            margin: "16px auto 0",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span>⚠️</span>
            <strong>Error:</strong> {error}
          </div>
        </div>
      )}
    </section>
  );
}
