import React from 'react'

const MoviePoster = ({ movie: { title, poster_path, vote_average, release_date } }) => {
  return (
    <li className="group relative bg-gray-800 rounded-xl overflow-hidden shadow-lg transition-transform duration-300 hover:scale-105 hover:shadow-2xl cursor-pointer">
      <div className="aspect-[2/3] w-full overflow-hidden">
        <img 
          src={poster_path ? `https://image.tmdb.org/t/p/w500/${poster_path}` : '/no-movie.png'} 
          alt={title} 
          className="h-full w-full object-cover transition-opacity duration-300 group-hover:opacity-80"
          loading="lazy"
        />
      </div>
      
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
        <h3 className="text-lg font-bold text-white truncate" title={title}>
            {title}
        </h3>
        
        <div className="flex justify-between items-center mt-2 text-sm text-gray-300">
            <span className="flex items-center text-yellow-400 font-semibold">
                <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                {vote_average ? vote_average.toFixed(1) : 'N/A'}
            </span>
            <span>{release_date ? release_date.split('-')[0] : 'Unknown'}</span>
        </div>
      </div>
    </li>
  )
}

export default MoviePoster