export function prettyDate(value) {
  if (!value) return '';
  return new Date(`${value}T12:00:00`).toLocaleDateString('en-PK', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  });
}

export function money(value) {
  return `Rs. ${Number(value || 0).toLocaleString('en-PK')}`;
}

export function estimateCinema(seats, role, coupon) {
  const subtotal = seats.reduce((sum, seat) => sum + Number(seat.price), 0);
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
  if (code === 'SAVE10' && subtotal >= 2000) {
    discount += subtotal * 0.1;
    notes.push('Coupon SAVE10');
  }
  return {
    subtotal: Math.round(subtotal),
    discount: Math.round(discount),
    finalAmount: Math.round(subtotal - discount),
    notes,
    couponHint: code === 'SAVE10' && subtotal < 2000,
  };
}

export function estimateBus(fare, count, age) {
  const subtotal = Number(fare) * count;
  const senior = Number(age) > 60;
  const discount = senior ? Math.round(subtotal * 0.15) : 0;
  return { subtotal, discount, finalAmount: subtotal - discount, senior };
}
