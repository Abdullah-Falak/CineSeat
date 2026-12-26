const CINEMA_PRICES = { silver: 500, gold: 800, platinum: 1200 };

function fail(message) {
  const err = new Error(message);
  err.status = 400;
  throw err;
}

function roundMoney(value) {
  return Math.round(Number(value) || 0);
}

function busUnitFare(type, basePrice) {
  const base = Number(basePrice);
  if (!Number.isFinite(base) || base <= 0) fail('Fare must be greater than 0');
  return type === 'AC' ? roundMoney(base * 1.2) : roundMoney(base);
}

function priceCinema({ role, seatList, coupon }) {
  if (!seatList.length) fail('Select at least one seat');
  if (seatList.length > 6) fail('You can book at most 6 cinema seats at a time');

  const subtotal = seatList.reduce((sum, seat) => sum + Number(seat.price), 0);
  let discount = 0;
  const notes = [];

  if (role === 'student') {
    discount += subtotal * 0.15;
    notes.push('Student discount 15%');
  } else if (role === 'member') {
    discount += subtotal * 0.05;
    notes.push('Member discount 5%');
  }

  const code = String(coupon || '').trim().toUpperCase();
  if (code) {
    if (code !== 'SAVE10') fail('That coupon is not valid');
    if (subtotal < 2000) fail('SAVE10 applies when the total is at least Rs. 2,000');
    discount += subtotal * 0.1;
    notes.push('Coupon SAVE10 · 10%');
  }

  return {
    subtotal: roundMoney(subtotal),
    discount: roundMoney(discount),
    finalAmount: Math.max(0, roundMoney(subtotal - discount)),
    notes,
  };
}

function priceBus({ type, basePrice, seatCount, age }) {
  if (seatCount < 1) fail('Select at least one seat');
  if (seatCount > 4) fail('You can book at most 4 bus seats at a time');

  const years = Number(age);
  if (!Number.isFinite(years) || years < 1 || years > 120) {
    fail('Enter a valid age between 1 and 120');
  }

  const unit = busUnitFare(type, basePrice);
  const subtotal = unit * seatCount;
  let discount = 0;
  const notes = [];
  if (type === 'AC') notes.push('AC fare includes 20% on the base fare');
  if (years > 60) {
    discount = subtotal * 0.15;
    notes.push('Senior citizen discount 15%');
  }

  return {
    unit,
    subtotal: roundMoney(subtotal),
    discount: roundMoney(discount),
    finalAmount: Math.max(0, roundMoney(subtotal - discount)),
    notes,
  };
}

module.exports = { CINEMA_PRICES, busUnitFare, priceCinema, priceBus };
