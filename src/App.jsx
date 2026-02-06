import React, { useEffect, useState } from "react";
import Search from "./component/search";
import Spinner from "./component/spinner";
import MoviePoster from "./component/movieposter"; 

const API_BASE_URL = 'https://api.themoviedb.org/3';
const API_KEY = import.meta.env.VITE_API_MOVIE_KEY;

const API_OPTIONS = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: `Bearer ${API_KEY}`
  }
}

const App = () => {
  const [search, setSearch] = useState("");
  const [errorMessage, setErrorMessage] = useState();
  const [movieList, setMovieList] = useState([]);
  const [isLoading, setIsLoading] = useState(false)

  const fetchMovies = async (query = '') => {
    setIsLoading(true)
    setErrorMessage('')

    try {
      const endpoint = query
        ? `${API_BASE_URL}/search/movie?query=${encodeURI(query)}`
        : `${API_BASE_URL}/discover/movie?sort_by=popularity.desc`;
      
      const response = await fetch(endpoint, API_OPTIONS)
      
      if (!response.ok) {
        throw new Error('Failed to fetch movies') 
      }
      
      const data = await response.json()
      
      if (data.response === 'false') {
        setErrorMessage(data.error || 'Problems when catching')
        setMovieList([])
        return
      }
      
      setMovieList(data.results || [])
    } catch (error) {
      console.log(`Error when fetching movies: ${error}`)
      setErrorMessage('Something went wrong, please try again later')
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchMovies(search)
  }, [search])

  return (
    <main className="min-h-screen bg-slate-950 text-white font-sans pb-10">
      {/* Декоративный фоновый градиент */}
      <div className="absolute top-0 z-[-2] h-screen w-screen bg-slate-950 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))]"></div>

      <div className="container mx-auto px-4 py-8">
        
        {/* Заголовок и поиск */}
        <header className="flex flex-col items-center mb-10 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Найди свой фильм
          </h1>
          <Search search={search} setSearch={setSearch} />
        </header>

        {/* Секция с контентом */}
        <section>
          <h2 className="text-2xl font-semibold mb-6 border-l-4 border-purple-500 pl-4">
            {search ? 'Результаты поиска' : 'Популярное сейчас'}
          </h2>

          {isLoading ? (
            <div className="flex justify-center items-center h-64">
               <Spinner />
            </div>
          ) : errorMessage ? (
            <div className="bg-red-500/10 border border-red-500 text-red-500 p-4 rounded-lg text-center">
              {errorMessage}
            </div>
          ) : (
            <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {movieList.map((movie) => (
                <MoviePoster key={movie.id} movie={movie} />
              ))}
            </ul>
          )}
        </section>
      </div>
    </main>
  );
};

export default App;