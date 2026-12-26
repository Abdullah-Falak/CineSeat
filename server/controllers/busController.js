const store = require('../data/store');
const { busUnitFare } = require('../utils/pricing');

function busCard(bus) {
  return {
    id: bus.id,
    busNumber: bus.busNumber,
    operator: bus.operator,
    type: bus.type,
    from: bus.from,
    to: bus.to,
    departureTime: bus.departureTime,
    arrivalTime: bus.arrivalTime,
    date: bus.date,
    basePrice: bus.basePrice,
    fare: busUnitFare(bus.type, bus.basePrice),
    amenities: bus.amenities || [],
    availableSeats: bus.availableSeats,
    totalSeats: bus.totalSeats,
  };
}

exports.getAllBuses = (req, res) => {
  const { from, to, date, operator, type } = req.query;
  let buses = store.get().buses;
  if (from) buses = buses.filter((bus) => bus.from.toLowerCase() === String(from).toLowerCase());
  if (to) buses = buses.filter((bus) => bus.to.toLowerCase() === String(to).toLowerCase());
  if (date) buses = buses.filter((bus) => bus.date === date);
  if (operator) buses = buses.filter((bus) => bus.operator.toLowerCase() === String(operator).toLowerCase());
  if (type) buses = buses.filter((bus) => bus.type === type);

  const cards = buses.map(busCard);
  res.status(200).json({ status: 'success', results: cards.length, data: { buses: cards } });
};

exports.getBus = (req, res) => {
  const bus = store.get().buses.find((item) => item.id === req.params.id);
  if (!bus) return res.status(404).json({ status: 'fail', message: 'Bus not found' });
  return res.status(200).json({
    status: 'success',
    data: { bus: { ...busCard(bus), seats: bus.seats } },
  });
};
