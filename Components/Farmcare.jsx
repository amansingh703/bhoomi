import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const FarmCare = () => {
  const [query, setQuery] = useState("");
  const [videos, setVideos] = useState([]);
  const apiKey = "AIzaSyDTq--71Had7PlxN6EP6LOsrbm8oplUKoM"; // Make sure this is protected in production!

  const relevantKeywords = [
    "farming",
    "agriculture",
    "crop",
    "irrigation",
    "pest",
    "soil",
    "harvest",
    "farmer",
    "organic",
    "plant disease",
    "fertilizer",
    "agri",
    "farm technique"
  ];

  const fetchVideos = async () => {
    if (!query) return;

    const refinedQuery = `${query} farming agriculture crop problem`;

    try {
      const response = await fetch(
        `https://www.googleapis.com/youtube/v3/search?part=snippet&maxResults=10&q=${refinedQuery}&type=video&key=${apiKey}`
      );
      const data = await response.json();

      // Filter videos that contain relevant keywords in title or description
      const filtered = data.items.filter((video) =>
        relevantKeywords.some((keyword) =>
          (video.snippet.title + video.snippet.description).toLowerCase().includes(keyword)
        )
      );

      setVideos(filtered);
    } catch (error) {
      console.error("Error fetching videos:", error);
    }
  };

  return (
    <div
      className="container-fluid text-center d-flex flex-column align-items-center justify-content-start min-vh-100 py-4"
      style={{ backgroundColor: "#f8f9fa", color: "#1e3c72" }}
    >
      <nav className="navbar" style={{ backgroundColor: "#3e3e3e", width: "100%" }}>
        <h1 className="mx-auto display-5 fw-bold text-light py-3">
          Search for Farm Problems & Solutions
        </h1>
      </nav>

      <div className="mt-4 w-50">
        <input
          type="text"
          className="form-control text-center fs-5 border-0 border-bottom rounded-0"
          placeholder="Enter a farm problem (e.g., pests, irrigation)..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          style={{
            backgroundColor: "transparent",
            color: "#1e3c72",
            borderBottom: "2px solid #3e3e3e",
          }}
        />
        <button
          className="btn mt-3 px-4 py-2 w-100 fw-bold shadow-sm"
          style={{ backgroundColor: "#3e3e3e", color: "#fff" }}
          onClick={fetchVideos}
        >
          Search Videos
        </button>
      </div>

      {videos.length > 0 ? (
        <div className="row mt-5 justify-content-center w-75">
          {videos.map((video) => (
            <div key={video.id.videoId} className="col-md-4 p-3">
              <div className="card shadow-sm border-0">
                <iframe
                  width="100%"
                  height="200"
                  src={`https://www.youtube.com/embed/${video.id.videoId}`}
                  title={video.snippet.title}
                  allowFullScreen
                ></iframe>
                <div className="card-body">
                  <h5 className="card-title">{video.snippet.title}</h5>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        query && (
          <p className="mt-4 text-muted">
            No farming-related videos found. Try a different search.
          </p>
        )
      )}
    </div>
  );
};

export default FarmCare;
