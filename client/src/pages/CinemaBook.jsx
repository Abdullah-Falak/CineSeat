import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';
import { estimateCinema, money, prettyDate } from '../utils/format';

const tierStyle = {
  silver: 'border-zinc-400 text-zinc-200',
  gold: 'border-secondary text-secondary',
  platinum: 'border-red-300 text-red-200',
};

const CinemaBook = () => {
  const { movieId } = useParams();
  const [params] = useSearchParams();
  const city = params.get('city');
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [movie, setMovie] = useState(null);
  const [screening, setScreening] = useState(null);
  const [picked, setPicked] = useState([]);
  const [coupon, setCoupon] = useState('');
  const [error, setError] = useState('');
  const [receipt, setReceipt] = useState(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.get(`/movies/${movieId}`);
        setMovie(res.data.data.movie);
      } catch (err) {
        setError('That film is not on the schedule.');
      }
    };
    load();
  }, [movieId]);

  const shows = useMemo(() => {
    if (!movie) return [];
    return movie.screenings.filter((show) => !city || show.city === city);
  }, [movie, city]);

  const openShow = async (id) => {
    setError('');
    setReceipt(null);
    setPicked([]);
    const res = await api.get(`/screenings/${id}`);
    setScreening(res.data.data.screening);
  };

  const toggle = (seat) => {
    if (seat.booked) return;
    setPicked((current) => {
      if (current.find((item) => item.id === seat.id)) return current.filter((item) => item.id !== seat.id);
      if (current.length >= 6) return current;
      return [...current, seat];
    });
  };

  const estimate = estimateCinema(picked, user?.role, coupon);

  const book = async () => {
    if (!user) {
      navigate('/login', { state: { from: location.pathname + location.search } });
      return;
    }
    setBusy(true);
    setError('');
    try {
      const res = await api.post('/bookings', {
        type: 'Cinema',
        referenceId: screening.id,
        seats: picked.map((seat) => seat.id),
        coupon,
      });
      setReceipt(res.data.data.booking);
      setPicked([]);
      const fresh = await api.get(`/screenings/${screening.id}`);
      setScreening(fresh.data.data.screening);
    } catch (err) {
      setError(err.response?.data?.message || 'Booking failed');
    } finally {
      setBusy(false);
    }
  };

  if (!movie) {
    return <div className="max-w-7xl mx-auto px-4 py-16 text-gray-400">{error || 'Loading the film...'}</div>;
  }

  const rows = screening ? [...new Set(screening.seats.map((seat) => seat.row))] : [];

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <Link to="/cinema" className="text-sm text-secondary font-bold">Back to films</Link>
      <h1 className="text-4xl font-black mt-3">{movie.title}</h1>
      <p className="text-gray-400 mt-2 max-w-2xl">{movie.description}</p>
      <p className="text-sm text-gray-500 mt-2">{movie.language} · {movie.duration} min · up to 6 seats · coupon SAVE10 from Rs. 2,000</p>

      <div className="grid lg:grid-cols-[1fr_320px] gap-6 mt-8">
        <div>
          <h2 className="font-bold mb-3">Showtimes</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {shows.map((show) => (
              <button
                key={show.id}
                type="button"
                onClick={() => openShow(show.id)}
                className={`text-left rounded-2xl border p-4 ${screening?.id === show.id ? 'border-secondary bg-secondary/10' : 'border-white/10 hover:border-white/30'}`}
              >
                <p className="font-bold">{show.cinemaName}</p>
                <p className="text-sm text-gray-400">{show.city} · {show.area}</p>
                <p className="text-sm mt-2">{prettyDate(show.date)} · {show.time} · {show.format}</p>
                <p className="text-xs text-secondary mt-1">{show.availableSeats} seats open</p>
              </button>
            ))}
          </div>

          {screening && (
            <div className="mt-8">
              <div className="mx-auto max-w-xl text-center text-xs tracking-[0.3em] uppercase text-gray-500 border-b border-white/10 pb-3">Screen</div>
              <div className="mt-4 space-y-2">
                {rows.map((row) => (
                  <div key={row} className="flex justify-center gap-1.5">
                    {screening.seats.filter((seat) => seat.row === row).map((seat) => {
                      const active = picked.some((item) => item.id === seat.id);
                      return (
                        <button
                          key={seat.id}
                          type="button"
                          disabled={seat.booked}
                          onClick={() => toggle(seat)}
                          className={`w-8 h-8 rounded-md text-[10px] font-bold border ${seat.number === 5 ? 'ml-4' : ''} ${
                            seat.booked ? 'bg-white/10 text-gray-600 border-transparent' : active ? 'bg-secondary text-dark border-secondary' : tierStyle[seat.tier]
                          }`}
                        >
                          {seat.number}
                        </button>
                      );
                    })}
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-4 justify-center text-xs text-gray-400 mt-4">
                <span>Silver Rs. 500</span><span>Gold Rs. 800</span><span>Platinum Rs. 1,200</span><span>Grey seats are taken</span>
              </div>
            </div>
          )}
        </div>

        <aside className="rounded-3xl border border-white/10 bg-dark-card p-5 h-fit lg:sticky lg:top-24">
          <h2 className="font-black text-xl">Your tickets</h2>
          {receipt ? (
            <div className="mt-4">
              <p className="text-secondary font-bold">Booked</p>
              <p className="text-3xl font-black mt-2">{receipt.pnr}</p>
              <p className="text-sm text-gray-400 mt-2">Seats {receipt.seats.join(', ')} · {money(receipt.finalAmount)}</p>
              <Link to="/bookings" className="inline-block mt-4 text-sm font-bold text-secondary">View my bookings</Link>
            </div>
          ) : (
            <>
              <p className="text-sm text-gray-400 mt-2">{picked.length ? picked.map((seat) => seat.id).join(', ') : 'No seats selected'}</p>
              <label className="block text-xs text-gray-400 mt-4">Coupon
                <input value={coupon} onChange={(event) => setCoupon(event.target.value)} placeholder="SAVE10" className="mt-1 w-full bg-dark border border-white/10 rounded-xl px-3 py-2 text-sm" />
              </label>
              {estimate.couponHint && <p className="text-xs text-amber-300 mt-2">SAVE10 needs a total of at least Rs. 2,000.</p>}
              <dl className="mt-4 space-y-2 text-sm">
                <div className="flex justify-between"><dt>Subtotal</dt><dd>{money(estimate.subtotal)}</dd></div>
                <div className="flex justify-between"><dt>Discount</dt><dd>{money(estimate.discount)}</dd></div>
                <div className="flex justify-between font-black text-base"><dt>To pay</dt><dd>{money(estimate.finalAmount)}</dd></div>
              </dl>
              {estimate.notes.length > 0 && <p className="text-xs text-gray-400 mt-2">{estimate.notes.join(' · ')}</p>}
              {error && <p className="text-sm text-red-300 mt-3">{error}</p>}
              <button type="button" disabled={!picked.length || busy} onClick={book} className="mt-4 w-full bg-primary disabled:opacity-40 rounded-xl py-3 font-bold">
                {user ? 'Confirm booking' : 'Log in to book'}
              </button>
            </>
          )}
        </aside>
      </div>
    </div>
  );
};

export default CinemaBook;
