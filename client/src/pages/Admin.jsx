import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';
import { money, prettyDate } from '../utils/format';

const tabs = ['overview', 'movies', 'cinemas', 'buses', 'bookings', 'messages', 'users'];

const field = 'w-full bg-[#101010] border border-white/10 rounded-xl px-3 py-2 text-sm';

const Admin = () => {
  const { user, loading } = useAuth();
  const [tab, setTab] = useState('overview');
  const [overview, setOverview] = useState(null);
  const [rows, setRows] = useState([]);
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');
  const [movie, setMovie] = useState({ title: '', description: '', genre: 'Drama', duration: 120, rating: 7, status: 'Now Showing', language: 'Urdu' });
  const [cinema, setCinema] = useState({ name: '', city: 'Lahore', area: '', screens: 3 });
  const [bus, setBus] = useState({ operator: 'Daewoo Express', type: 'AC', from: 'Lahore', to: 'Islamabad', basePrice: 1500, departureTime: '08:00 AM', arrivalTime: '12:30 PM', date: '' });

  const load = async (next = tab) => {
    setError('');
    if (next === 'overview') {
      const res = await api.get('/admin/overview');
      setOverview(res.data.data);
      return;
    }
    const res = await api.get(`/admin/${next}`);
    setRows(res.data.data[next] || []);
  };

  useEffect(() => {
    if (user?.role !== 'admin') return;
    load(tab).catch((err) => setError(err.response?.data?.message || 'The admin data could not be loaded.'));
  }, [tab, user]);

  const run = async (action) => {
    setNotice('');
    setError('');
    try {
      await action();
      setNotice('Saved.');
      await load(tab);
    } catch (err) {
      setError(err.response?.data?.message || 'That change was rejected.');
    }
  };

  if (loading) return <div className="min-h-screen bg-[#0c0c0c]" />;
  if (!user) {
    return (
      <div className="min-h-screen bg-[#0c0c0c] text-white grid place-items-center px-4">
        <div className="max-w-md text-center">
          <h1 className="text-4xl font-black">Admin desk</h1>
          <p className="text-gray-400 mt-3">Log in with the admin account to change films, halls, coaches and messages.</p>
          <Link to="/login" state={{ from: '/admin' }} className="inline-block mt-6 bg-secondary text-black font-bold rounded-xl px-5 py-3">Log in</Link>
        </div>
      </div>
    );
  }
  if (user.role !== 'admin') {
    return (
      <div className="min-h-screen bg-[#0c0c0c] text-white grid place-items-center px-4">
        <div className="text-center">
          <h1 className="text-4xl font-black">Admins only</h1>
          <Link to="/" className="inline-block mt-6 text-secondary font-bold">Back to the site</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0c0c0c] text-white md:grid md:grid-cols-[240px_1fr]">
      <aside className="bg-[#16130e] border-r border-secondary/20 p-5 md:min-h-screen">
        <p className="text-xs font-black uppercase tracking-[0.25em] text-secondary">Control</p>
        <h1 className="text-2xl font-black mt-2">CineSeat desk</h1>
        <p className="text-xs text-gray-400 mt-1">{user.name}</p>
        <nav className="mt-6 flex md:block gap-2 overflow-x-auto">
          {tabs.map((item) => (
            <button key={item} type="button" onClick={() => setTab(item)} className={`block shrink-0 text-left capitalize px-3 py-2 rounded-xl text-sm font-semibold ${tab === item ? 'bg-secondary text-black' : 'text-gray-300 hover:bg-white/5'}`}>
              {item}
            </button>
          ))}
        </nav>
        <Link to="/" className="inline-block mt-6 text-sm text-secondary font-bold">View the site</Link>
      </aside>

      <section className="p-5 md:p-8">
        {notice && <p className="mb-4 text-sm text-secondary">{notice}</p>}
        {error && <p className="mb-4 text-sm text-red-300">{error}</p>}

        {tab === 'overview' && overview && (
          <div>
            <h2 className="text-3xl font-black">Today on the desk</h2>
            <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-3 mt-6">
              {[
                ['Films on sale', overview.nowShowing],
                ['Cinemas', overview.cinemas],
                ['Coaches', overview.buses],
                ['Open bus seats', overview.openBusSeats],
                ['Bookings', overview.bookings],
                ['Confirmed fare', money(overview.revenue)],
                ['New messages', overview.newMessages],
                ['Accounts', overview.users],
              ].map(([label, value]) => (
                <article key={label} className="rounded-2xl bg-[#171717] border border-white/10 p-4">
                  <p className="text-xs uppercase tracking-widest text-gray-500">{label}</p>
                  <p className="text-2xl font-black mt-2">{value}</p>
                </article>
              ))}
            </div>
            <h3 className="font-bold mt-8 mb-3">Latest tickets</h3>
            <div className="space-y-2">
              {overview.recentBookings.map((booking) => (
                <div key={booking.id} className="rounded-xl bg-[#171717] px-4 py-3 text-sm flex justify-between gap-3">
                  <span>{booking.title} · {booking.seats.join(', ')}</span>
                  <span className="text-secondary">{booking.pnr}</span>
                </div>
              ))}
              {overview.recentBookings.length === 0 && <p className="text-gray-500 text-sm">No tickets yet.</p>}
            </div>
          </div>
        )}

        {tab === 'movies' && (
          <div className="grid xl:grid-cols-[320px_1fr] gap-6">
            <form className="space-y-3" onSubmit={(event) => { event.preventDefault(); run(async () => { await api.post('/admin/movies', movie); setMovie({ ...movie, title: '', description: '' }); }); }}>
              <h2 className="text-2xl font-black">Add a film</h2>
              <input required className={field} placeholder="Title" value={movie.title} onChange={(event) => setMovie({ ...movie, title: event.target.value })} />
              <textarea className={field} rows="3" placeholder="Description" value={movie.description} onChange={(event) => setMovie({ ...movie, description: event.target.value })} />
              <input className={field} placeholder="Genres, comma separated" value={movie.genre} onChange={(event) => setMovie({ ...movie, genre: event.target.value })} />
              <input className={field} placeholder="Language" value={movie.language} onChange={(event) => setMovie({ ...movie, language: event.target.value })} />
              <div className="grid grid-cols-2 gap-2">
                <input className={field} type="number" value={movie.duration} onChange={(event) => setMovie({ ...movie, duration: event.target.value })} />
                <input className={field} type="number" step="0.1" value={movie.rating} onChange={(event) => setMovie({ ...movie, rating: event.target.value })} />
              </div>
              <select className={field} value={movie.status} onChange={(event) => setMovie({ ...movie, status: event.target.value })}>
                <option>Now Showing</option>
                <option>Coming Soon</option>
              </select>
              <button className="bg-secondary text-black font-bold rounded-xl px-4 py-2">Add film</button>
              <p className="text-xs text-gray-500">A film on sale gets showtimes at the first four cinemas.</p>
            </form>
            <div className="space-y-2">
              {rows.map((item) => (
                <article key={item.id} className="rounded-2xl bg-[#171717] border border-white/10 p-4 flex flex-col sm:flex-row sm:items-center gap-3 justify-between">
                  <div>
                    <h3 className="font-bold">{item.title}</h3>
                    <p className="text-xs text-gray-400">{item.status} · {item.language} · {item.screenings} shows</p>
                  </div>
                  <div className="flex gap-2">
                    <button type="button" className="text-xs border border-white/15 rounded-lg px-3 py-2" onClick={() => run(() => api.put(`/admin/movies/${item.id}`, { status: item.status === 'Now Showing' ? 'Coming Soon' : 'Now Showing' }))}>
                      {item.status === 'Now Showing' ? 'Mark soon' : 'Put on sale'}
                    </button>
                    <button type="button" className="text-xs text-red-300 border border-red-400/30 rounded-lg px-3 py-2" onClick={() => run(() => api.delete(`/admin/movies/${item.id}`))}>Remove</button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {tab === 'cinemas' && (
          <div className="grid xl:grid-cols-[320px_1fr] gap-6">
            <form className="space-y-3" onSubmit={(event) => { event.preventDefault(); run(async () => { await api.post('/admin/cinemas', cinema); setCinema({ ...cinema, name: '', area: '' }); }); }}>
              <h2 className="text-2xl font-black">Add a cinema</h2>
              <input required className={field} placeholder="Name" value={cinema.name} onChange={(event) => setCinema({ ...cinema, name: event.target.value })} />
              <input required className={field} placeholder="City" value={cinema.city} onChange={(event) => setCinema({ ...cinema, city: event.target.value })} />
              <input className={field} placeholder="Area" value={cinema.area} onChange={(event) => setCinema({ ...cinema, area: event.target.value })} />
              <input className={field} type="number" min="1" value={cinema.screens} onChange={(event) => setCinema({ ...cinema, screens: event.target.value })} />
              <button className="bg-secondary text-black font-bold rounded-xl px-4 py-2">Add cinema</button>
            </form>
            <div className="space-y-2">
              {rows.map((item) => (
                <article key={item.id} className="rounded-2xl bg-[#171717] border border-white/10 p-4 flex justify-between gap-3">
                  <div>
                    <h3 className="font-bold">{item.name}</h3>
                    <p className="text-xs text-gray-400">{item.city} · {item.area} · {item.screens} screens</p>
                  </div>
                  <button type="button" className="text-xs text-red-300" onClick={() => run(() => api.delete(`/admin/cinemas/${item.id}`))}>Remove</button>
                </article>
              ))}
            </div>
          </div>
        )}

        {tab === 'buses' && (
          <div className="grid xl:grid-cols-[320px_1fr] gap-6">
            <form className="space-y-3" onSubmit={(event) => { event.preventDefault(); run(() => api.post('/admin/buses', { ...bus, basePrice: Number(bus.basePrice) })); }}>
              <h2 className="text-2xl font-black">Add a coach</h2>
              <input className={field} placeholder="Operator" value={bus.operator} onChange={(event) => setBus({ ...bus, operator: event.target.value })} />
              <select className={field} value={bus.type} onChange={(event) => setBus({ ...bus, type: event.target.value })}>
                <option>AC</option>
                <option>Non-AC</option>
              </select>
              <div className="grid grid-cols-2 gap-2">
                <input className={field} placeholder="From" value={bus.from} onChange={(event) => setBus({ ...bus, from: event.target.value })} />
                <input className={field} placeholder="To" value={bus.to} onChange={(event) => setBus({ ...bus, to: event.target.value })} />
              </div>
              <input className={field} type="number" placeholder="Base fare" value={bus.basePrice} onChange={(event) => setBus({ ...bus, basePrice: event.target.value })} />
              <input className={field} placeholder="Departs" value={bus.departureTime} onChange={(event) => setBus({ ...bus, departureTime: event.target.value })} />
              <input className={field} placeholder="Arrives" value={bus.arrivalTime} onChange={(event) => setBus({ ...bus, arrivalTime: event.target.value })} />
              <input className={field} type="date" value={bus.date} onChange={(event) => setBus({ ...bus, date: event.target.value })} />
              <button className="bg-secondary text-black font-bold rounded-xl px-4 py-2">Add coach</button>
            </form>
            <div className="space-y-2">
              {rows.map((item) => (
                <article key={item.id} className="rounded-2xl bg-[#171717] border border-white/10 p-4 flex justify-between gap-3">
                  <div>
                    <h3 className="font-bold">{item.operator} · {item.from} to {item.to}</h3>
                    <p className="text-xs text-gray-400">{prettyDate(item.date)} · {item.departureTime} · {item.type} · {item.availableSeats}/{item.totalSeats} open</p>
                  </div>
                  <button type="button" className="text-xs text-red-300" onClick={() => run(() => api.delete(`/admin/buses/${item.id}`))}>Remove</button>
                </article>
              ))}
            </div>
          </div>
        )}

        {tab === 'bookings' && (
          <div className="space-y-2">
            <h2 className="text-2xl font-black mb-4">Tickets</h2>
            {rows.map((item) => (
              <article key={item.id} className="rounded-2xl bg-[#171717] border border-white/10 p-4 flex flex-col sm:flex-row justify-between gap-3">
                <div>
                  <h3 className="font-bold">{item.title}</h3>
                  <p className="text-xs text-gray-400">{item.detail} · {item.pnr} · {item.status} · {money(item.finalAmount)}</p>
                </div>
                {item.status === 'Confirmed' && (
                  <button type="button" className="text-xs text-red-300" onClick={() => run(() => api.patch(`/admin/bookings/${item.id}/cancel`))}>Cancel and free seats</button>
                )}
              </article>
            ))}
            {rows.length === 0 && <p className="text-gray-500">No tickets yet.</p>}
          </div>
        )}

        {tab === 'messages' && (
          <div className="space-y-3">
            <h2 className="text-2xl font-black">Inbox</h2>
            {rows.length === 0 && <p className="text-gray-500">No forms yet. Contact, careers and the coming-soon lists arrive here.</p>}
            {rows.map((item) => (
              <article key={item.id} className="rounded-2xl bg-[#171717] border border-white/10 p-4">
                <div className="flex justify-between gap-3">
                  <p className="text-xs uppercase tracking-widest text-secondary">{item.type} · {item.status}</p>
                  <select className="bg-transparent text-xs" value={item.status} onChange={(event) => run(() => api.patch(`/admin/messages/${item.id}`, { status: event.target.value }))}>
                    <option>New</option>
                    <option>Read</option>
                    <option>Closed</option>
                  </select>
                </div>
                <h3 className="font-bold mt-2">{item.name} · {item.email}</h3>
                <p className="text-sm text-gray-300 mt-1">{item.subject || item.service || item.company}</p>
                <p className="text-sm text-gray-400 mt-2">{item.message}</p>
              </article>
            ))}
          </div>
        )}

        {tab === 'users' && (
          <div className="space-y-2">
            <h2 className="text-2xl font-black mb-4">Accounts</h2>
            {rows.map((item) => (
              <article key={item.id} className="rounded-2xl bg-[#171717] border border-white/10 p-4 flex justify-between gap-3 items-center">
                <div>
                  <h3 className="font-bold">{item.name}</h3>
                  <p className="text-xs text-gray-400">{item.email}</p>
                </div>
                <select className="bg-[#101010] border border-white/10 rounded-lg px-2 py-2 text-sm" value={item.role} onChange={(event) => run(() => api.patch(`/admin/users/${item.id}`, { role: event.target.value }))}>
                  <option value="user">Regular</option>
                  <option value="member">Member</option>
                  <option value="student">Student</option>
                  <option value="admin">Admin</option>
                </select>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Admin;
