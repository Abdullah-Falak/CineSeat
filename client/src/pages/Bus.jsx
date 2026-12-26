import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import api from '../utils/api';
import PageHeader from '../components/PageHeader';
import { money, prettyDate } from '../utils/format';

const Bus = () => {
  const [params, setParams] = useSearchParams();
  const [cities, setCities] = useState([]);
  const [buses, setBuses] = useState([]);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState({
    from: params.get('from') || '',
    to: params.get('to') || '',
    date: params.get('date') || '',
    operator: params.get('operator') || '',
    type: params.get('type') || '',
  });

  useEffect(() => {
    api.get('/cities').then((res) => setCities(res.data.data.cities.map((city) => city.name))).catch(() => {});
  }, []);

  useEffect(() => {
    const load = async () => {
      try {
        const query = new URLSearchParams();
        Object.entries(filters).forEach(([key, value]) => {
          if (value) query.set(key, value);
        });
        const res = await api.get(`/buses?${query.toString()}`);
        setBuses(res.data.data.buses);
        setError('');
      } catch (err) {
        setError('Bus routes could not be loaded. Start the API on port 5001 and refresh.');
      }
    };
    load();
  }, [filters]);

  const update = (key, value) => {
    const next = { ...filters, [key]: value };
    setFilters(next);
    const query = new URLSearchParams();
    Object.entries(next).forEach(([name, item]) => { if (item) query.set(name, item); });
    setParams(query);
  };

  const operators = ['Daewoo Express', 'Faisal Movers', 'Skyways', 'Bilal Travels', 'Niazi Express', 'Road Master'];

  return (
    <div className="pb-16">
      <PageHeader kicker="Bus" title="Intercity coaches" text="Daewoo, Faisal Movers, Skyways, Bilal Travels, Niazi Express and Road Master. AC fares include 20%. You can book up to 4 seats. Age over 60 gets 15% off." />
      <div className="max-w-7xl mx-auto px-4 mt-6 grid md:grid-cols-5 gap-3">
        <select className="bg-dark-card border border-white/10 rounded-xl px-3 py-3" value={filters.from} onChange={(event) => update('from', event.target.value)}>
          <option value="">From any city</option>
          {cities.map((city) => <option key={city}>{city}</option>)}
        </select>
        <select className="bg-dark-card border border-white/10 rounded-xl px-3 py-3" value={filters.to} onChange={(event) => update('to', event.target.value)}>
          <option value="">To any city</option>
          {cities.map((city) => <option key={city}>{city}</option>)}
        </select>
        <input type="date" className="bg-dark-card border border-white/10 rounded-xl px-3 py-3" value={filters.date} onChange={(event) => update('date', event.target.value)} />
        <select className="bg-dark-card border border-white/10 rounded-xl px-3 py-3" value={filters.operator} onChange={(event) => update('operator', event.target.value)}>
          <option value="">All operators</option>
          {operators.map((name) => <option key={name}>{name}</option>)}
        </select>
        <select className="bg-dark-card border border-white/10 rounded-xl px-3 py-3" value={filters.type} onChange={(event) => update('type', event.target.value)}>
          <option value="">AC and Non-AC</option>
          <option>AC</option>
          <option>Non-AC</option>
        </select>
      </div>

      {error && <p className="max-w-7xl mx-auto px-4 mt-6 text-red-300">{error}</p>}

      <div className="max-w-7xl mx-auto px-4 mt-6 space-y-3">
        {buses.length === 0 && !error && (
          <div className="rounded-3xl border border-dashed border-white/15 p-10 text-center text-gray-400">
            No coach matches those cities. Try another pair, or clear the date.
          </div>
        )}
        {buses.map((bus) => (
          <article key={bus.id} className="rounded-3xl border border-white/10 bg-dark-card p-5 grid lg:grid-cols-[1.4fr_1fr_auto] gap-4 items-center">
            <div>
              <p className="text-xs font-black uppercase tracking-widest text-secondary">{bus.operator} · {bus.type}</p>
              <h2 className="text-2xl font-black mt-1">{bus.from} to {bus.to}</h2>
              <p className="text-sm text-gray-400 mt-1">{bus.busNumber} · {prettyDate(bus.date)} · {bus.departureTime} – {bus.arrivalTime}</p>
              <p className="text-xs text-gray-500 mt-2">{bus.amenities.join(' · ')}</p>
            </div>
            <div>
              <p className="text-2xl font-black">{money(bus.fare)}</p>
              <p className="text-sm text-secondary">{bus.availableSeats} of {bus.totalSeats} seats open</p>
            </div>
            <Link to={`/bus/${bus.id}`} className="bg-primary hover:bg-primary-light text-center font-bold rounded-xl px-5 py-3">Select seats</Link>
          </article>
        ))}
      </div>
    </div>
  );
};

export default Bus;
