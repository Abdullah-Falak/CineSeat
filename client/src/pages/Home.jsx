import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Film, Bus, Train, Plane, MapPin, Ticket } from 'lucide-react';
import api from '../utils/api';

const Home = () => {
  const navigate = useNavigate();
  const [movies, setMovies] = useState([]);
  const [cities, setCities] = useState([]);
  const [operators, setOperators] = useState([]);
  const [trip, setTrip] = useState({ from: 'Lahore', to: 'Islamabad', date: '' });

  useEffect(() => {
    const load = async () => {
      try {
        const [movieRes, cityRes, busRes] = await Promise.all([
          api.get('/movies'),
          api.get('/cities'),
          api.get('/buses'),
        ]);
        setMovies(movieRes.data.data.movies.filter((movie) => movie.status === 'Now Showing').slice(0, 4));
        setCities(cityRes.data.data.cities);
        const names = [...new Set(busRes.data.data.buses.map((bus) => bus.operator))];
        setOperators(names);
        const now = new Date();
        const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
        setTrip((current) => ({ ...current, date: today }));
      } catch (err) {
        console.error(err);
      }
    };
    load();
  }, []);

  const searchBus = (event) => {
    event.preventDefault();
    const params = new URLSearchParams({ from: trip.from, to: trip.to, date: trip.date });
    navigate(`/bus?${params.toString()}`);
  };

  return (
    <div>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(139,0,0,0.45),_transparent_42%),radial-gradient(circle_at_bottom_right,_rgba(212,175,55,0.18),_transparent_36%)]" />
        <div className="relative max-w-7xl mx-auto px-4 py-16 md:py-24 grid lg:grid-cols-[1.2fr_0.8fr] gap-10 items-center">
          <div>
            <p className="text-secondary text-xs font-black uppercase tracking-[0.28em]">Pakistan cinema and coach tickets</p>
            <h1 className="mt-4 text-5xl md:text-7xl font-black tracking-tight leading-[0.95]">
              Seats for the film.<br />Seats for the road.
            </h1>
            <p className="mt-6 text-lg text-gray-300 max-w-xl">
              Book a hall in Karachi, Lahore, Islamabad and other cities, or a coach between them. Train and air tickets are being introduced next.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/cinema" className="inline-flex items-center gap-2 bg-primary hover:bg-primary-light px-6 py-3 rounded-2xl font-bold">
                <Film className="w-4 h-4" /> Book cinema
              </Link>
              <Link to="/bus" className="inline-flex items-center gap-2 border border-secondary/50 text-secondary px-6 py-3 rounded-2xl font-bold hover:bg-secondary/10">
                <Bus className="w-4 h-4" /> Find a bus
              </Link>
            </div>
          </div>

          <form onSubmit={searchBus} className="bg-[#1b1b1b] border border-white/10 rounded-3xl p-6 shadow-2xl">
            <p className="text-sm font-black uppercase tracking-widest text-secondary">Search a coach</p>
            <div className="grid gap-3 mt-5">
              <label className="text-xs text-gray-400">From
                <select className="mt-1 w-full bg-dark border border-white/10 rounded-xl px-3 py-3" value={trip.from} onChange={(event) => setTrip({ ...trip, from: event.target.value })}>
                  {cities.map((city) => <option key={city.name}>{city.name}</option>)}
                </select>
              </label>
              <label className="text-xs text-gray-400">To
                <select className="mt-1 w-full bg-dark border border-white/10 rounded-xl px-3 py-3" value={trip.to} onChange={(event) => setTrip({ ...trip, to: event.target.value })}>
                  {cities.map((city) => <option key={city.name}>{city.name}</option>)}
                </select>
              </label>
              <label className="text-xs text-gray-400">Date
                <input type="date" className="mt-1 w-full bg-dark border border-white/10 rounded-xl px-3 py-3" value={trip.date} onChange={(event) => setTrip({ ...trip, date: event.target.value })} required />
              </label>
              <button type="submit" className="bg-secondary text-dark font-black rounded-xl py-3">Show buses</button>
            </div>
          </form>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-8 grid md:grid-cols-3 gap-4">
        {[
          [Ticket, 'Live seats', 'Cinema halls and coaches keep a real seat map. A taken seat cannot be sold twice.'],
          [MapPin, 'Main cities', 'Karachi, Lahore, Islamabad, Peshawar, Quetta, Multan, Faisalabad and more.'],
          [Train, 'What is next', 'Train and air ticketing are on the way. Leave your city and we will open that desk first.'],
        ].map(([Icon, title, text]) => (
          <article key={title} className="rounded-3xl border border-white/10 bg-dark-card p-6">
            <Icon className="w-6 h-6 text-secondary" />
            <h2 className="mt-4 text-xl font-bold">{title}</h2>
            <p className="mt-2 text-sm text-gray-400 leading-relaxed">{text}</p>
          </article>
        ))}
      </section>

      <section className="max-w-7xl mx-auto px-4 py-10">
        <div className="flex items-end justify-between gap-4 mb-6">
          <h2 className="text-3xl font-black">Now showing</h2>
          <Link to="/cinema" className="text-secondary text-sm font-bold">All films</Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {movies.map((movie) => (
            <Link key={movie.id} to={`/cinema/${movie.id}`} className="rounded-3xl overflow-hidden border border-white/10 bg-gradient-to-br from-primary/40 to-[#1a1a1a] min-h-[240px] p-5 flex flex-col justify-end hover:border-secondary/40">
              <p className="text-xs uppercase tracking-widest text-secondary">{movie.language} · {movie.duration} min</p>
              <h3 className="text-2xl font-black mt-2">{movie.title}</h3>
              <p className="text-sm text-gray-300 mt-2">From Rs. 500 · {movie.screenings.length} shows</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-6">
        <h2 className="text-3xl font-black mb-6">Cities</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {cities.map((city) => (
            <Link key={city.name} to={`/cities?city=${encodeURIComponent(city.name)}`} className="rounded-2xl border border-white/10 p-4 hover:border-secondary/40">
              <p className="font-bold">{city.name}</p>
              <p className="text-xs text-gray-400 mt-1">{city.cinemas.length} cinemas · {city.departures} departures</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-10">
        <h2 className="text-3xl font-black mb-6">Coach operators</h2>
        <div className="flex flex-wrap gap-3">
          {operators.map((name) => (
            <Link key={name} to={`/bus?operator=${encodeURIComponent(name)}`} className="px-4 py-3 rounded-2xl bg-white/5 border border-white/10 text-sm font-semibold hover:border-secondary/40">
              {name}
            </Link>
          ))}
        </div>
        <div className="mt-8 grid md:grid-cols-2 gap-4">
          <Link to="/train" className="rounded-3xl border border-dashed border-secondary/40 p-6 hover:bg-secondary/5">
            <Train className="w-6 h-6 text-secondary" />
            <h3 className="text-2xl font-black mt-3">Train ticketing is opening</h3>
            <p className="text-gray-400 mt-2 text-sm">We are at the start. Rail routes will sit beside the coaches you can book today.</p>
          </Link>
          <Link to="/plane" className="rounded-3xl border border-dashed border-secondary/40 p-6 hover:bg-secondary/5">
            <Plane className="w-6 h-6 text-secondary" />
            <h3 className="text-2xl font-black mt-3">Air ticketing is opening</h3>
            <p className="text-gray-400 mt-2 text-sm">Domestic flights are the next desk. Leave a city and we will tell you when seats go on sale.</p>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
