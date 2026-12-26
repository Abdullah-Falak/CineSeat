import { useState } from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import api from '../utils/api';
import PageHeader from '../components/PageHeader';

const empty = { name: '', email: '', subject: '', message: '', company: '', city: 'Lahore', phone: '' };

const Contact = () => {
  const [support, setSupport] = useState(empty);
  const [partner, setPartner] = useState(empty);
  const [supportNote, setSupportNote] = useState('');
  const [partnerNote, setPartnerNote] = useState('');
  const [supportError, setSupportError] = useState('');
  const [partnerError, setPartnerError] = useState('');

  const send = async (event, type, form, setNote, setError, reset) => {
    event.preventDefault();
    setNote('');
    setError('');
    try {
      await api.post('/messages', { type, ...form });
      setNote('Sent. The message is in the admin inbox.');
      reset(empty);
    } catch (err) {
      setError(err.response?.data?.message || 'The form could not be sent.');
    }
  };

  return (
    <div className="pb-16">
      <PageHeader kicker="Contact" title="Talk to CineSeat" text="Support questions and cinema or coach partnerships both land in the admin inbox." />
      <div className="max-w-7xl mx-auto px-4 mt-8 grid lg:grid-cols-3 gap-4">
        {[
          [Mail, 'Email', 'support@cineseat.com'],
          [Phone, 'Phone', '+92 42 111 246 373'],
          [MapPin, 'Office', 'Gulberg III, Lahore'],
        ].map(([Icon, label, value]) => (
          <div key={label} className="rounded-3xl border border-white/10 p-5 flex gap-4 items-center">
            <Icon className="w-5 h-5 text-secondary" />
            <div>
              <p className="text-xs uppercase tracking-widest text-gray-500">{label}</p>
              <p className="font-bold">{value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 mt-8 grid lg:grid-cols-2 gap-6">
        <form onSubmit={(event) => send(event, 'contact', support, setSupportNote, setSupportError, setSupport)} className="rounded-3xl border border-white/10 bg-dark-card p-6 space-y-3">
          <h2 className="text-2xl font-black">Support</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            <input required placeholder="Name" value={support.name} onChange={(event) => setSupport({ ...support, name: event.target.value })} className="bg-dark border border-white/10 rounded-xl px-4 py-3" />
            <input required type="email" placeholder="Email" value={support.email} onChange={(event) => setSupport({ ...support, email: event.target.value })} className="bg-dark border border-white/10 rounded-xl px-4 py-3" />
          </div>
          <input required placeholder="Subject" value={support.subject} onChange={(event) => setSupport({ ...support, subject: event.target.value })} className="w-full bg-dark border border-white/10 rounded-xl px-4 py-3" />
          <textarea required minLength={10} rows="5" placeholder="How can we help?" value={support.message} onChange={(event) => setSupport({ ...support, message: event.target.value })} className="w-full bg-dark border border-white/10 rounded-xl px-4 py-3" />
          <button className="bg-primary rounded-xl px-5 py-3 font-bold">Send message</button>
          {supportNote && <p className="text-sm text-secondary">{supportNote}</p>}
          {supportError && <p className="text-sm text-red-300">{supportError}</p>}
        </form>

        <form onSubmit={(event) => send(event, 'partner', partner, setPartnerNote, setPartnerError, setPartner)} className="rounded-3xl border border-white/10 bg-dark-card p-6 space-y-3">
          <h2 className="text-2xl font-black">List a cinema or coach</h2>
          <input required placeholder="Your name" value={partner.name} onChange={(event) => setPartner({ ...partner, name: event.target.value })} className="w-full bg-dark border border-white/10 rounded-xl px-4 py-3" />
          <input required placeholder="Company" value={partner.company} onChange={(event) => setPartner({ ...partner, company: event.target.value })} className="w-full bg-dark border border-white/10 rounded-xl px-4 py-3" />
          <input required type="email" placeholder="Work email" value={partner.email} onChange={(event) => setPartner({ ...partner, email: event.target.value })} className="w-full bg-dark border border-white/10 rounded-xl px-4 py-3" />
          <input required placeholder="City" value={partner.city} onChange={(event) => setPartner({ ...partner, city: event.target.value })} className="w-full bg-dark border border-white/10 rounded-xl px-4 py-3" />
          <textarea required minLength={10} rows="5" placeholder="What do you want to list?" value={partner.message} onChange={(event) => setPartner({ ...partner, message: event.target.value })} className="w-full bg-dark border border-white/10 rounded-xl px-4 py-3" />
          <button className="bg-secondary text-dark rounded-xl px-5 py-3 font-bold">Send partnership form</button>
          {partnerNote && <p className="text-sm text-secondary">{partnerNote}</p>}
          {partnerError && <p className="text-sm text-red-300">{partnerError}</p>}
        </form>
      </div>
    </div>
  );
};

export default Contact;
