import { useState } from "react";

function MovieCard({ movie }) {
  const [showDetails, setShowDetails] = useState(false);
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(false);

  const API_KEY = "bf33499b"; // ✅ Your OMDb API key

  // Fetch full movie details by IMDb ID
  const fetchMovieDetails = async () => {
    setLoading(true);
    try {
      const res = await fetch(`https://www.omdbapi.com/?i=${movie.imdbID}&apikey=${API_KEY}&plot=full`);
      const data = await res.json();
      if (data.Response === "True") {
        setDetails(data);
        setShowDetails(true);
      } else {
        console.error("Movie not found");
      }
    } catch (err) {
      console.error("Error fetching details:", err);
    } finally {
      setLoading(false);
    }
  };

  // YouTube search URL for trailers
  const getYouTubeSearchUrl = () => {
    const query = encodeURIComponent(`${movie.Title} ${movie.Year} official trailer`);
    return `https://www.youtube.com/results?search_query=${query}`;
  };

  return (
    <div className="bg-white shadow rounded-lg p-3 text-center hover:shadow-lg transition relative">
      {/* 🎬 Movie Poster */}
      <img
        src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/150"}
        alt={movie.Title}
        className="w-full h-64 object-cover rounded-md"
      />

      {/* Movie Info */}
      <h2 className="font-bold mt-2 text-lg">{movie.Title}</h2>
      <p className="text-sm text-gray-600">{movie.Year}</p>

      {/* View Details Button */}
      <button
        onClick={fetchMovieDetails}
        className="mt-3 px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
      >
        View Details
      </button>

      {/* Modal */}
      {showDetails && details && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-60 z-50 p-4 overflow-y-auto">
          <div className="bg-white rounded-lg shadow-lg p-6 max-w-2xl w-full relative">
            <button
              onClick={() => setShowDetails(false)}
              className="absolute top-2 right-3 text-gray-500 hover:text-gray-700 text-3xl font-bold"
            >
              
            </button>

            {/* Poster + Info */}
            <div className="flex flex-col md:flex-row gap-4">
              <img
                src={details.Poster !== "N/A" ? details.Poster : "https://via.placeholder.com/300"}
                alt={details.Title}
                className="w-full md:w-64 h-auto rounded-md"
              />
              <div className="text-left">
                <h2 className="text-3xl font-bold mb-2">{details.Title}</h2>
                <p className="text-gray-600 mb-2 italic">{details.Genre}</p>
                <p className="text-gray-700 mb-2"><strong>Released:</strong> {details.Released}</p>
                <p className="text-gray-700 mb-2"><strong>Runtime:</strong> {details.Runtime}</p>
                <p className="text-gray-700 mb-2"><strong>Director:</strong> {details.Director}</p>
                <p className="text-gray-700 mb-2"><strong>Actors:</strong> {details.Actors}</p>
                <p className="text-gray-700 mb-2"><strong>Language:</strong> {details.Language}</p>
                <p className="text-gray-700 mb-2"><strong>IMDB Rating:</strong> ⭐ {details.imdbRating}/10</p>
              </div>
            </div>

            {/* Plot */}
            <div className="mt-6">
              <h3 className="font-semibold text-lg mb-2">Plot</h3>
              <p className="text-gray-700 text-sm leading-relaxed">{details.Plot}</p>
            </div>

            {/* 🎥 Watch Trailer Button */}
            <a
              href={getYouTubeSearchUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="block mt-6 w-full px-4 py-3 bg-red-600 text-white rounded-md hover:bg-red-700 transition"
            >
              🎬 Watch Trailer on YouTube
            </a>

            {/* Close Button */}
            <button
              onClick={() => setShowDetails(false)}
              className="mt-4 w-full px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Loading State */}
      {loading && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-60 z-50">
          <p className="text-white text-lg">Loading details...</p>
        </div>
      )}
    </div>
  );
}

export default MovieCard;
