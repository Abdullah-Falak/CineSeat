const store = require('../data/store');

function validEmail(email) {
  return typeof email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

exports.createMessage = (req, res) => {
  const { type, name, email, subject, message, city, service, company, phone } = req.body;
  const allowed = ['contact', 'partner', 'waitlist', 'career'];
  if (!allowed.includes(type)) {
    return res.status(400).json({ status: 'fail', message: 'Unknown form type' });
  }
  if (!name || String(name).trim().length < 2) {
    return res.status(400).json({ status: 'fail', message: 'Please enter your name' });
  }
  if (!validEmail(email)) {
    return res.status(400).json({ status: 'fail', message: 'Please provide a valid email' });
  }
  if (['contact', 'partner', 'career'].includes(type) && (!message || String(message).trim().length < 10)) {
    return res.status(400).json({ status: 'fail', message: 'Please write at least 10 characters' });
  }
  if (type === 'waitlist' && !['Train', 'Plane'].includes(service)) {
    return res.status(400).json({ status: 'fail', message: 'Choose train or air ticketing' });
  }

  const item = {
    id: store.uid('msg'),
    type,
    name: String(name).trim(),
    email: String(email).toLowerCase(),
    subject: subject ? String(subject).trim() : '',
    message: message ? String(message).trim() : '',
    city: city ? String(city).trim() : '',
    service: service || '',
    company: company ? String(company).trim() : '',
    phone: phone ? String(phone).trim() : '',
    status: 'New',
    createdAt: new Date().toISOString(),
  };

  store.get().messages.unshift(item);
  store.save();
  return res.status(201).json({ status: 'success', data: { message: 'Received. We will reply on this email.' } });
};
