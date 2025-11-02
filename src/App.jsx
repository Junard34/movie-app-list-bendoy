import { useState, useEffect } from "react";
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import MovieList from './components/MovieList';
import Footer from './components/Footer';

const API_URL = "http://www.omdbapi.com/?apikey=bf33499b"; 

function App() {
  const [movies, setMovies] = useState([]);
  const [searchTerm, setSearchTerm] = useState("Avengers");

  const fetchMovies = async (title) => {
    try {
      const response = await fetch(`${API_URL}&s=${title}`);
      const data = await response.json();
      setMovies(data.Search || []);
    } catch (error) {
      console.error("Error fetching movies:", error);
    }
  };
  
  
 useEffect(() => {
  fetchMovies(searchTerm);
  // eslint-disable-next-line react-hooks/exhaustive-deps
}, []);


  return (
    <div className="min-h-screen flex flex-col items-center bg-gray-100 text-gray-800">
      <Header />
      <SearchBar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        onSearch={() => fetchMovies(searchTerm)} 
      />
      <MovieList movies={movies} />
      <Footer />
    </div>
  );
}

export default App;
