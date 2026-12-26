import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import api from '../utils/api';
import PageHeader from '../components/PageHeader';
import { prettyDate } from '../utils/format';

const Cinema = () => {
  const [params, setParams] = useSearchParams();
  const [movies, setMovies] = useState([]);
  const [cities, setCities] = useState([]);
  const [error, setError] = useState('');
  const city = params.get('city') || 'All';

  useEffect(() => {
    const load = async () => {
      try {
        const [movieRes, cityRes] = await Promise.all([api.get('/movies'), api.get('/cities')]);
        setMovies(movieRes.data.data.movies);
        setCities(cityRes.data.data.cities.filter((item) => item.cinemas.length));
      } catch (err) {
        setError('The cinema list could not be loaded. Start the API on port 5001 and refresh.');
      }
    };
    load();
  }, []);

  const showing = movies.filter((movie) => movie.status === 'Now Showing' && (city === 'All' || movie.screenings.some((show) => show.city === city)));
  const soon = movies.filter((movie) => movie.status === 'Coming Soon');

  return (
    <div className="pb-16">
      <PageHeader kicker="Cinema" title="Now showing" text="Pick a city, then a hall. Silver is Rs. 500, gold is Rs. 800, platinum is Rs. 1,200. Formats are 2D, 3D and IMAX." />
      <div className="max-w-7xl mx-auto px-4 mt-6 flex gap-2 overflow-x-auto pb-2">
        {['All', ...cities.map((item) => item.name)].map((name) => (
          <button
            key={name}
            type="button"
            onClick={() => setParams(name === 'All' ? {} : { city: name })}
            className={`shrink-0 px-4 py-2 rounded-full text-sm font-bold border ${city === name ? 'bg-secondary text-dark border-secondary' : 'border-white/10 text-gray-300'}`}
          >
            {name}
          </button>
        ))}
      </div>

      {error && <p className="max-w-7xl mx-auto px-4 mt-6 text-red-300">{error}</p>}

      <div className="max-w-7xl mx-auto px-4 mt-6 grid lg:grid-cols-2 gap-5">
        {showing.map((movie) => {
          const shows = movie.screenings.filter((show) => city === 'All' || show.city === city).slice(0, 3);
          return (
            <article key={movie.id} className="rounded-3xl border border-white/10 bg-dark-card overflow-hidden grid md:grid-cols-[180px_1fr]">
              <div className="bg-gradient-to-b from-primary to-black p-5 flex flex-col justify-end min-h-[180px]">
                <p className="text-xs text-secondary font-bold">{movie.rating || '—'} ★</p>
                <h2 className="text-2xl font-black leading-tight mt-2">{movie.title}</h2>
              </div>
              <div className="p-5">
                <p className="text-sm text-gray-400">{movie.description}</p>
                <p className="text-xs text-gray-500 mt-3">{movie.language} · {movie.duration} min · {movie.genre.join(', ')}</p>
                <ul className="mt-4 space-y-2">
                  {shows.map((show) => (
                    <li key={show.id} className="text-sm flex justify-between gap-3">
                      <span>{show.cinemaName}</span>
                      <span className="text-gray-400 shrink-0">{prettyDate(show.date)} · {show.time} · {show.format}</span>
                    </li>
                  ))}
                </ul>
                <Link to={`/cinema/${movie.id}${city !== 'All' ? `?city=${encodeURIComponent(city)}` : ''}`} className="inline-block mt-5 bg-primary hover:bg-primary-light px-5 py-2.5 rounded-xl text-sm font-bold">
                  Choose seats
                </Link>
              </div>
            </article>
          );
        })}
      </div>

      <section className="max-w-7xl mx-auto px-4 mt-14">
        <h2 className="text-3xl font-black">Coming soon</h2>
        <div className="grid md:grid-cols-2 gap-4 mt-5">
          {soon.map((movie) => (
            <article key={movie.id} className="rounded-3xl border border-dashed border-white/15 p-6">
              <p className="text-xs font-black uppercase tracking-widest text-secondary">Not on sale yet</p>
              <h3 className="text-2xl font-black mt-2">{movie.title}</h3>
              <p className="text-sm text-gray-400 mt-2">{movie.description}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Cinema;
