function presentBooking(booking, data) {
  let title = 'Booking';
  let detail = '';

  if (booking.type === 'Cinema') {
    const screening = data.screenings.find((item) => item.id === booking.referenceId);
    const movie = data.movies.find((item) => item.id === screening?.movieId);
    const cinema = data.cinemas.find((item) => item.id === screening?.cinemaId);
    title = movie?.title || 'Cinema ticket';
    detail = [cinema?.name, cinema?.city, screening?.date, screening?.time, screening?.format]
      .filter(Boolean)
      .join(' · ');
  } else {
    const bus = data.buses.find((item) => item.id === booking.referenceId);
    title = bus ? `${bus.operator} · ${bus.from} to ${bus.to}` : 'Bus ticket';
    detail = bus ? `${bus.date} · departs ${bus.departureTime} · ${bus.type}` : '';
  }

  return {
    id: booking.id,
    pnr: booking.pnr,
    userId: booking.userId,
    type: booking.type,
    referenceId: booking.referenceId,
    seats: booking.seats,
    totalAmount: booking.totalAmount,
    discountAmount: booking.discountAmount,
    finalAmount: booking.finalAmount,
    status: booking.status,
    notes: booking.notes || [],
    createdAt: booking.createdAt,
    title,
    detail,
  };
}

module.exports = { presentBooking };
