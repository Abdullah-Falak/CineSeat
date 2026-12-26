import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';
import PageHeader from '../components/PageHeader';
import { money } from '../utils/format';

const Bookings = () => {
  const { user, loading } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [error, setError] = useState('');

  const load = async () => {
    const res = await api.get('/bookings/mine');
    setBookings(res.data.data.bookings);
  };

  useEffect(() => {
    if (!user) return;
    load().catch((err) => setError(err.response?.data?.message || 'Bookings could not be loaded.'));
  }, [user]);

  const cancel = async (id) => {
    await api.patch(`/bookings/${id}/cancel`);
    await load();
  };

  if (loading) return null;
  if (!user) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center">
        <h1 className="text-4xl font-black">Your bookings</h1>
        <p className="text-gray-400 mt-3">Log in to see cinema and bus tickets on this account.</p>
        <Link to="/login" state={{ from: '/bookings' }} className="inline-block mt-6 bg-primary rounded-xl px-5 py-3 font-bold">Log in</Link>
      </div>
    );
  }

  return (
    <div className="pb-16">
      <PageHeader kicker="Account" title="My bookings" text="Confirmed tickets can be cancelled. The seats go back on sale." />
      {error && <p className="max-w-7xl mx-auto px-4 text-red-300">{error}</p>}
      <div className="max-w-7xl mx-auto px-4 mt-6 space-y-3">
        {bookings.length === 0 && <p className="text-gray-400">No tickets yet. <Link to="/cinema" className="text-secondary font-bold">Book a film</Link> or <Link to="/bus" className="text-secondary font-bold">a coach</Link>.</p>}
        {bookings.map((booking) => (
          <article key={booking.id} className="rounded-3xl border border-white/10 p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
            <div>
              <p className="text-xs uppercase tracking-widest text-secondary">{booking.type} · {booking.status}</p>
              <h2 className="text-xl font-black mt-1">{booking.title}</h2>
              <p className="text-sm text-gray-400 mt-1">{booking.detail}</p>
              <p className="text-sm mt-2">PNR {booking.pnr} · seats {booking.seats.join(', ')} · {money(booking.finalAmount)}</p>
            </div>
            {booking.status === 'Confirmed' && (
              <button type="button" onClick={() => cancel(booking.id)} className="border border-red-400/40 text-red-200 rounded-xl px-4 py-2 text-sm font-bold">Cancel</button>
            )}
          </article>
        ))}
      </div>
    </div>
  );
};

export default Bookings;
