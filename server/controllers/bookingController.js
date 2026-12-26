const store = require('../data/store');
const { priceCinema, priceBus } = require('../utils/pricing');
const { syncAvailability } = require('../utils/seats');
const { presentBooking } = require('../utils/present');

function takeSeats(record, seatIds) {
  const chosen = [];
  seatIds.forEach((id) => {
    const seat = record.seats.find((item) => item.id === id);
    if (!seat) {
      const err = new Error(`Seat ${id} does not exist`);
      err.status = 400;
      throw err;
    }
    if (seat.booked) {
      const err = new Error(`Seat ${id} was just taken. Pick another.`);
      err.status = 400;
      throw err;
    }
    chosen.push(seat);
  });
  chosen.forEach((seat) => {
    seat.booked = true;
  });
  syncAvailability(record);
  return chosen;
}

function releaseSeats(record, seatIds) {
  if (!record) return;
  record.seats.forEach((seat) => {
    if (seatIds.includes(seat.id)) seat.booked = false;
  });
  syncAvailability(record);
}

function buildRecord(user, body, quote) {
  return {
    id: store.uid('bk'),
    pnr: `CS${Math.random().toString(36).slice(2, 8).toUpperCase()}`,
    userId: user.id,
    type: body.type,
    referenceId: body.referenceId,
    seats: body.seats,
    totalAmount: quote.subtotal,
    discountAmount: quote.discount,
    finalAmount: quote.finalAmount,
    status: 'Confirmed',
    notes: quote.notes,
    createdAt: new Date().toISOString(),
  };
}

function quoteFor(user, body) {
  const data = store.get();
  const seats = Array.isArray(body.seats) ? [...new Set(body.seats)] : [];
  if (!['Cinema', 'Bus'].includes(body.type)) {
    const err = new Error('Choose cinema or bus ticketing');
    err.status = 400;
    throw err;
  }

  if (body.type === 'Cinema') {
    const screening = data.screenings.find((item) => item.id === body.referenceId);
    if (!screening) {
      const err = new Error('That showtime is no longer listed');
      err.status = 404;
      throw err;
    }
    const chosen = seats.map((id) => {
      const seat = screening.seats.find((item) => item.id === id);
      if (!seat) {
        const err = new Error(`Seat ${id} does not exist`);
        err.status = 400;
        throw err;
      }
      if (seat.booked) {
        const err = new Error(`Seat ${id} is already booked`);
        err.status = 400;
        throw err;
      }
      return seat;
    });
    return { quote: priceCinema({ role: user.role, seatList: chosen, coupon: body.coupon }), record: screening };
  }

  const bus = data.buses.find((item) => item.id === body.referenceId);
  if (!bus) {
    const err = new Error('That bus is no longer listed');
    err.status = 404;
    throw err;
  }
  seats.forEach((id) => {
    const seat = bus.seats.find((item) => item.id === id);
    if (!seat) {
      const err = new Error(`Seat ${id} does not exist`);
      err.status = 400;
      throw err;
    }
    if (seat.booked) {
      const err = new Error(`Seat ${id} is already booked`);
      err.status = 400;
      throw err;
    }
  });
  return { quote: priceBus({ type: bus.type, basePrice: bus.basePrice, seatCount: seats.length, age: body.age }), record: bus };
}

exports.quote = (req, res) => {
  try {
    const { quote } = quoteFor(req.user, req.body);
    return res.status(200).json({ status: 'success', data: { quote } });
  } catch (err) {
    return res.status(err.status || 400).json({ status: 'fail', message: err.message });
  }
};

exports.createBooking = (req, res) => {
  try {
    const seats = Array.isArray(req.body.seats) ? [...new Set(req.body.seats)] : [];
    const { quote, record } = quoteFor(req.user, { ...req.body, seats });
    takeSeats(record, seats);
    const booking = buildRecord(req.user, { ...req.body, seats }, quote);
    store.get().bookings.unshift(booking);
    store.save();
    return res.status(201).json({
      status: 'success',
      data: { booking: presentBooking(booking, store.get()) },
    });
  } catch (err) {
    return res.status(err.status || 400).json({ status: 'fail', message: err.message });
  }
};

exports.getMine = (req, res) => {
  const data = store.get();
  const bookings = data.bookings
    .filter((item) => item.userId === req.user.id)
    .map((item) => presentBooking(item, data));
  res.status(200).json({ status: 'success', results: bookings.length, data: { bookings } });
};

exports.cancel = (req, res) => {
  const data = store.get();
  const booking = data.bookings.find((item) => item.id === req.params.id);
  if (!booking) return res.status(404).json({ status: 'fail', message: 'Booking not found' });
  if (booking.userId !== req.user.id && req.user.role !== 'admin') {
    return res.status(403).json({ status: 'fail', message: 'You can only cancel your own booking' });
  }
  if (booking.status === 'Cancelled') {
    return res.status(400).json({ status: 'fail', message: 'This booking is already cancelled' });
  }

  const collection = booking.type === 'Cinema' ? data.screenings : data.buses;
  releaseSeats(collection.find((item) => item.id === booking.referenceId), booking.seats);
  booking.status = 'Cancelled';
  store.save();
  return res.status(200).json({ status: 'success', data: { booking: presentBooking(booking, data) } });
};
