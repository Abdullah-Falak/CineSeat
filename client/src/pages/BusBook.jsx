import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';
import { estimateBus, money, prettyDate } from '../utils/format';

const BusBook = () => {
  const { busId } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [bus, setBus] = useState(null);
  const [picked, setPicked] = useState([]);
  const [age, setAge] = useState('25');
  const [error, setError] = useState('');
  const [receipt, setReceipt] = useState(null);
  const [busy, setBusy] = useState(false);

  const load = async () => {
    const res = await api.get(`/buses/${busId}`);
    setBus(res.data.data.bus);
  };

  useEffect(() => {
    load().catch(() => setError('That coach is not on the board.'));
  }, [busId]);

  const toggle = (seat) => {
    if (seat.booked) return;
    setPicked((current) => {
      if (current.includes(seat.id)) return current.filter((id) => id !== seat.id);
      if (current.length >= 4) return current;
      return [...current, seat.id];
    });
  };

  const estimate = estimateBus(bus?.fare || 0, picked.length, age);

  const book = async () => {
    if (!user) {
      navigate('/login', { state: { from: location.pathname } });
      return;
    }
    setBusy(true);
    setError('');
    try {
      const res = await api.post('/bookings', { type: 'Bus', referenceId: bus.id, seats: picked, age: Number(age) });
      setReceipt(res.data.data.booking);
      setPicked([]);
      await load();
    } catch (err) {
      setError(err.response?.data?.message || 'Booking failed');
    } finally {
      setBusy(false);
    }
  };

  if (!bus) return <div className="max-w-7xl mx-auto px-4 py-16 text-gray-400">{error || 'Loading the coach...'}</div>;

  const rows = [...new Set(bus.seats.map((seat) => seat.row))];

  return (
    <div className="max-w-7xl mx-auto px-4 py-10 grid lg:grid-cols-[1fr_320px] gap-8">
      <div>
        <Link to="/bus" className="text-sm font-bold text-secondary">Back to routes</Link>
        <p className="text-xs uppercase tracking-widest text-secondary mt-4">{bus.operator} · {bus.type}</p>
        <h1 className="text-4xl font-black mt-2">{bus.from} to {bus.to}</h1>
        <p className="text-gray-400 mt-2">{bus.busNumber} · {prettyDate(bus.date)} · {bus.departureTime} to {bus.arrivalTime}</p>
        <p className="text-sm text-secondary mt-2">{bus.availableSeats} seats open · {money(bus.fare)} each</p>

        <div className="mt-8 max-w-md mx-auto">
          <div className="text-center text-xs tracking-[0.3em] uppercase text-gray-500 mb-4">Front of coach</div>
          <div className="space-y-2">
            {rows.map((row) => (
              <div key={row} className="flex justify-center gap-2">
                {bus.seats.filter((seat) => seat.row === row).map((seat) => (
                  <button
                    key={seat.id}
                    type="button"
                    disabled={seat.booked}
                    onClick={() => toggle(seat)}
                    className={`w-12 h-10 rounded-lg text-xs font-bold border ${seat.number === 3 ? 'ml-6' : ''} ${
                      seat.booked ? 'bg-white/10 text-gray-600 border-transparent' : picked.includes(seat.id) ? 'bg-secondary text-dark border-secondary' : 'border-white/20'
                    }`}
                  >
                    {seat.id}
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      <aside className="rounded-3xl border border-white/10 bg-dark-card p-5 h-fit lg:sticky lg:top-24">
        <h2 className="font-black text-xl">Fare</h2>
        {receipt ? (
          <div className="mt-4">
            <p className="text-secondary font-bold">Booked</p>
            <p className="text-3xl font-black mt-2">{receipt.pnr}</p>
            <p className="text-sm text-gray-400 mt-2">Seats {receipt.seats.join(', ')} · {money(receipt.finalAmount)}</p>
            <Link to="/bookings" className="inline-block mt-4 text-sm font-bold text-secondary">View my bookings</Link>
          </div>
        ) : (
          <>
            <label className="block text-xs text-gray-400 mt-4">Passenger age
              <input type="number" min="1" max="120" value={age} onChange={(event) => setAge(event.target.value)} className="mt-1 w-full bg-dark border border-white/10 rounded-xl px-3 py-2" />
            </label>
            <p className="text-sm text-gray-300 mt-4">{picked.length ? picked.join(', ') : 'Select up to 4 seats'}</p>
            <dl className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between"><dt>Subtotal</dt><dd>{money(estimate.subtotal)}</dd></div>
              <div className="flex justify-between"><dt>Senior discount</dt><dd>{money(estimate.discount)}</dd></div>
              <div className="flex justify-between font-black"><dt>To pay</dt><dd>{money(estimate.finalAmount)}</dd></div>
            </dl>
            {error && <p className="text-sm text-red-300 mt-3">{error}</p>}
            <button type="button" disabled={!picked.length || busy} onClick={book} className="mt-4 w-full bg-primary disabled:opacity-40 rounded-xl py-3 font-bold">
              {user ? 'Confirm booking' : 'Log in to book'}
            </button>
          </>
        )}
      </aside>
    </div>
  );
};

export default BusBook;
