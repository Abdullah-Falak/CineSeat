import { useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';
import PageHeader from '../components/PageHeader';

export const About = () => (
  <div className="pb-16">
    <PageHeader kicker="Company" title="About CineSeat" text="CineSeat sells cinema seats and intercity bus seats in Pakistan from one account. Train and air ticketing are the next desks, and they are not on sale yet." />
    <div className="max-w-3xl mx-auto px-4 mt-8 space-y-4 text-gray-300 leading-relaxed">
      <p>Halls include Nueplex, Cinepax, Universal, The Arena, Atrium, Capri, Sozo World and city cineplexes from Karachi to Quetta.</p>
      <p>Coaches include Daewoo Express, Faisal Movers, Skyways, Bilal Travels, Niazi Express and Road Master on the main city pairs.</p>
      <p>An admin can add films, halls, coaches, read messages, and cancel a ticket. The public site and the admin panel share the same bookings.</p>
    </div>
  </div>
);

export const Help = () => (
  <div className="pb-16">
    <PageHeader kicker="Support" title="Help center" text="Short answers for the things people actually do on the site." />
    <div className="max-w-3xl mx-auto px-4 mt-8 space-y-4">
      {[
        ['How do I book a film?', 'Open Cinema, choose a city, open the film, pick a showtime and up to 6 seats. SAVE10 takes 10% off when the total is at least Rs. 2,000.'],
        ['How do I book a bus?', 'Open Bus, set the cities, and pick up to 4 seats. Enter the passenger age. Over 60 gets 15% off. AC fares already include 20%.'],
        ['Where are train and flight tickets?', 'Those desks are opening. The pages explain the first routes and save your city so we can tell you when they go on sale.'],
        ['Where do I change what is on sale?', 'Log in as admin and open the admin panel. Films, cinemas, coaches, bookings, messages and accounts are all there.'],
      ].map(([title, text]) => (
        <article key={title} className="rounded-2xl border border-white/10 p-5">
          <h2 className="font-bold">{title}</h2>
          <p className="text-sm text-gray-400 mt-2">{text}</p>
        </article>
      ))}
      <Link to="/contact" className="inline-block text-secondary font-bold">Still stuck? Contact support</Link>
    </div>
  </div>
);

export const Privacy = () => (
  <div className="pb-16">
    <PageHeader kicker="Legal" title="Privacy" text="CineSeat stores the name, email and tickets you create so you can see them again." />
    <div className="max-w-3xl mx-auto px-4 mt-8 text-gray-300 space-y-3 text-sm leading-relaxed">
      <p>Account passwords are stored as a hash. Booking records keep the seats, the fare and the PNR.</p>
      <p>Contact, partnership, career and waitlist forms are visible to an admin so they can be answered.</p>
      <p>This copy is for the lab app running on your machine. It is not a public production policy.</p>
    </div>
  </div>
);

export const Terms = () => (
  <div className="pb-16">
    <PageHeader kicker="Legal" title="Terms" text="The booking rules used by the site." />
    <ul className="max-w-3xl mx-auto px-4 mt-8 space-y-3 text-gray-300 text-sm list-disc pl-5">
      <li>Cinema: maximum 6 seats. Silver Rs. 500, gold Rs. 800, platinum Rs. 1,200.</li>
      <li>Members receive 5% off cinema. Students receive 15%. These do not stack with each other.</li>
      <li>Coupon SAVE10 takes another 10% when the cinema subtotal is at least Rs. 2,000.</li>
      <li>Bus: maximum 4 seats. AC is the base fare plus 20%. Age over 60 receives 15% off.</li>
      <li>A cancelled ticket returns its seats to the map.</li>
    </ul>
  </div>
);

export const Careers = () => {
  const [form, setForm] = useState({ name: '', email: '', city: 'Lahore', message: '' });
  const [note, setNote] = useState('');
  const [error, setError] = useState('');

  const submit = async (event) => {
    event.preventDefault();
    setNote('');
    setError('');
    try {
      await api.post('/messages', { type: 'career', subject: 'Career note', ...form });
      setNote('Received. An admin can read this in the inbox.');
      setForm({ name: '', email: '', city: 'Lahore', message: '' });
    } catch (err) {
      setError(err.response?.data?.message || 'The form could not be sent.');
    }
  };

  return (
    <div className="pb-16">
      <PageHeader kicker="Company" title="Careers" text="Tell us the city you can work in and what you want to do. The note goes to the admin inbox." />
      <form onSubmit={submit} className="max-w-xl mx-auto px-4 mt-8 space-y-3">
        <input required placeholder="Name" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} className="w-full bg-dark-card border border-white/10 rounded-xl px-4 py-3" />
        <input required type="email" placeholder="Email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} className="w-full bg-dark-card border border-white/10 rounded-xl px-4 py-3" />
        <input required placeholder="City" value={form.city} onChange={(event) => setForm({ ...form, city: event.target.value })} className="w-full bg-dark-card border border-white/10 rounded-xl px-4 py-3" />
        <textarea required minLength={10} rows="5" placeholder="What do you want to work on?" value={form.message} onChange={(event) => setForm({ ...form, message: event.target.value })} className="w-full bg-dark-card border border-white/10 rounded-xl px-4 py-3" />
        <button className="bg-primary rounded-xl px-5 py-3 font-bold">Send</button>
        {note && <p className="text-sm text-secondary">{note}</p>}
        {error && <p className="text-sm text-red-300">{error}</p>}
      </form>
    </div>
  );
};

export const NotFound = () => (
  <div className="max-w-xl mx-auto px-4 py-24 text-center">
    <h1 className="text-5xl font-black">That page is not on the map</h1>
    <Link to="/" className="inline-block mt-6 text-secondary font-bold">Back home</Link>
  </div>
);
