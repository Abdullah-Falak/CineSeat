import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Train, Plane } from 'lucide-react';
import api from '../utils/api';

const content = {
  train: {
    icon: Train,
    service: 'Train',
    kicker: 'Opening next',
    title: 'Train ticketing',
    text: 'CineSeat started with cinema seats and intercity coaches. We are also introducing train ticketing, and this desk is at the start. These Pakistan Railways corridors are the first ones we will open.',
    routes: [
      ['Karachi', 'Lahore', 'Tezgam / Khyber Mail corridor'],
      ['Lahore', 'Rawalpindi', 'Day and night services'],
      ['Rawalpindi', 'Peshawar', 'Khyber corridor'],
      ['Karachi', 'Quetta', 'Bolan route'],
      ['Faisalabad', 'Lahore', 'Regional shuttle'],
    ],
  },
  plane: {
    icon: Plane,
    service: 'Plane',
    kicker: 'Opening next',
    title: 'Air ticketing',
    text: 'Domestic air tickets are the other service we are introducing. Cinema and bus booking already work. Flights will use the same account, the same bookings page, and the same admin desk.',
    routes: [
      ['Karachi', 'Lahore', 'Daily trunk route'],
      ['Lahore', 'Islamabad', 'Short haul'],
      ['Karachi', 'Islamabad', 'Daily trunk route'],
      ['Peshawar', 'Karachi', 'North to coast'],
      ['Quetta', 'Karachi', 'West to coast'],
    ],
  },
};

const ComingSoon = () => {
  const serviceKey = useLocation().pathname.includes('plane') ? 'plane' : 'train';
  const page = content[serviceKey];
  const Icon = page.icon;
  const [form, setForm] = useState({ name: '', email: '', city: 'Lahore' });
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');

  const submit = async (event) => {
    event.preventDefault();
    setError('');
    setNotice('');
    try {
      await api.post('/messages', { type: 'waitlist', service: page.service, ...form, message: `Tell me when ${page.service.toLowerCase()} tickets open in ${form.city}.` });
      setNotice(`You are on the ${page.service.toLowerCase()} list. We will write to ${form.email}.`);
      setForm({ name: '', email: '', city: 'Lahore' });
    } catch (err) {
      setError(err.response?.data?.message || 'The form could not be sent.');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 grid lg:grid-cols-[1.1fr_0.9fr] gap-10">
      <div>
        <p className="text-secondary text-xs font-black uppercase tracking-[0.25em]">{page.kicker}</p>
        <div className="flex items-center gap-3 mt-3">
          <Icon className="w-8 h-8 text-secondary" />
          <h1 className="text-5xl font-black tracking-tight">{page.title}</h1>
        </div>
        <p className="text-gray-300 mt-5 text-lg leading-relaxed max-w-2xl">{page.text}</p>
        <div className="mt-8 space-y-3">
          {page.routes.map(([from, to, note]) => (
            <div key={`${from}-${to}`} className="rounded-2xl border border-white/10 px-4 py-4 flex items-center justify-between gap-4">
              <div>
                <p className="font-bold">{from} to {to}</p>
                <p className="text-sm text-gray-400">{note}</p>
              </div>
              <span className="text-xs font-black uppercase tracking-widest text-secondary">Soon</span>
            </div>
          ))}
        </div>
        <p className="text-sm text-gray-400 mt-6">Need a seat today? <Link to="/cinema" className="text-secondary font-bold">Book a film</Link> or <Link to="/bus" className="text-secondary font-bold">a coach</Link>.</p>
      </div>

      <form onSubmit={submit} className="rounded-3xl border border-secondary/30 bg-dark-card p-6 h-fit">
        <h2 className="text-2xl font-black">Tell us your city</h2>
        <p className="text-sm text-gray-400 mt-2">This list is saved and shows up in the admin panel.</p>
        <div className="grid gap-3 mt-5">
          <input required placeholder="Your name" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} className="bg-dark border border-white/10 rounded-xl px-4 py-3" />
          <input required type="email" placeholder="Email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} className="bg-dark border border-white/10 rounded-xl px-4 py-3" />
          <select value={form.city} onChange={(event) => setForm({ ...form, city: event.target.value })} className="bg-dark border border-white/10 rounded-xl px-4 py-3">
            {['Karachi', 'Lahore', 'Islamabad', 'Rawalpindi', 'Faisalabad', 'Multan', 'Peshawar', 'Quetta', 'Hyderabad', 'Sialkot'].map((city) => <option key={city}>{city}</option>)}
          </select>
          <button className="bg-primary rounded-xl py-3 font-bold">Join the {page.service.toLowerCase()} list</button>
          {notice && <p className="text-sm text-secondary">{notice}</p>}
          {error && <p className="text-sm text-red-300">{error}</p>}
        </div>
      </form>
    </div>
  );
};

export default ComingSoon;
