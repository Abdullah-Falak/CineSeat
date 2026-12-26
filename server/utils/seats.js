const { CINEMA_PRICES, busUnitFare } = require('./pricing');

function makeCinemaSeats() {
  const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
  const seats = [];
  rows.forEach((row, rowIndex) => {
    const tier = rowIndex < 4 ? 'silver' : rowIndex < 6 ? 'gold' : 'platinum';
    for (let number = 1; number <= 10; number += 1) {
      seats.push({
        id: `${row}${number}`,
        row,
        number,
        tier,
        price: CINEMA_PRICES[tier],
        booked: false,
      });
    }
  });
  return seats;
}

function makeBusSeats(type, basePrice) {
  const price = busUnitFare(type, basePrice);
  const seats = [];
  'ABCDEFGHIJ'.split('').forEach((row) => {
    [1, 2, 3, 4].forEach((number) => {
      seats.push({ id: `${row}${number}`, row, number, price, booked: false });
    });
  });
  return seats;
}

function syncAvailability(record) {
  record.totalSeats = record.seats.length;
  record.availableSeats = record.seats.filter((seat) => !seat.booked).length;
  return record;
}

module.exports = { makeCinemaSeats, makeBusSeats, syncAvailability };
