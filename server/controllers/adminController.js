const store = require('../data/store');
const { makeCinemaSeats, makeBusSeats, syncAvailability } = require('../utils/seats');
const { dateOffset } = require('../data/catalog');
const { presentBooking } = require('../utils/present');

const TIMES = ['01:00 PM', '04:30 PM', '07:45 PM', '10:30 PM'];
const FORMATS = ['2D', '3D', 'IMAX'];

function fail(res, code, message) {
  return res.status(code).json({ status: 'fail', message });
}

exports.overview = (req, res) => {
  const data = store.get();
  const confirmed = data.bookings.filter((item) => item.status === 'Confirmed');
  res.status(200).json({
    status: 'success',
    data: {
      movies: data.movies.length,
      nowShowing: data.movies.filter((item) => item.status === 'Now Showing').length,
      cinemas: data.cinemas.length,
      buses: data.buses.length,
      bookings: data.bookings.length,
      revenue: confirmed.reduce((sum, item) => sum + item.finalAmount, 0),
      newMessages: data.messages.filter((item) => item.status === 'New').length,
      users: data.users.length,
      openBusSeats: data.buses.reduce((sum, item) => sum + item.availableSeats, 0),
      recentBookings: data.bookings.slice(0, 6).map((item) => presentBooking(item, data)),
    },
  });
};

exports.listCollection = (name) => (req, res) => {
  const data = store.get();
  if (name === 'bookings') {
    return res.json({ status: 'success', data: { bookings: data.bookings.map((item) => presentBooking(item, data)) } });
  }
  if (name === 'users') {
    return res.json({ status: 'success', data: { users: data.users.map(store.publicUser) } });
  }
  if (name === 'buses') {
    const buses = data.buses.map(({ seats, ...bus }) => bus);
    return res.json({ status: 'success', data: { buses } });
  }
  if (name === 'movies') {
    const movies = data.movies.map((movie) => ({
      ...movie,
      screenings: data.screenings.filter((item) => item.movieId === movie.id).length,
    }));
    return res.json({ status: 'success', data: { movies } });
  }
  return res.json({ status: 'success', data: { [name]: data[name] } });
};

function addScreenings(data, movie) {
  data.cinemas.slice(0, 4).forEach((cinema, index) => {
    const seats = makeCinemaSeats();
    const screening = {
      id: store.uid('sc'),
      movieId: movie.id,
      cinemaId: cinema.id,
      date: dateOffset(index % 2),
      time: TIMES[index % TIMES.length],
      format: FORMATS[index % FORMATS.length],
      seats,
    };
    data.screenings.push(syncAvailability(screening));
  });
}

exports.createMovie = (req, res) => {
  const { title, description, genre, duration, rating, status, language } = req.body;
  if (!title || !String(title).trim()) return fail(res, 400, 'Title is required');

  const data = store.get();
  const movie = {
    id: store.uid('mv'),
    title: String(title).trim(),
    description: description ? String(description).trim() : '',
    genre: Array.isArray(genre) ? genre : String(genre || 'Drama').split(',').map((item) => item.trim()).filter(Boolean),
    duration: Number(duration) || 120,
    rating: Number(rating) || 0,
    status: status === 'Coming Soon' ? 'Coming Soon' : 'Now Showing',
    language: language || 'Urdu',
    prices: { silver: 500, gold: 800, platinum: 1200 },
  };
  data.movies.unshift(movie);
  if (movie.status === 'Now Showing') addScreenings(data, movie);
  store.save();
  return res.status(201).json({ status: 'success', data: { movie } });
};

exports.updateMovie = (req, res) => {
  const data = store.get();
  const movie = data.movies.find((item) => item.id === req.params.id);
  if (!movie) return fail(res, 404, 'Movie not found');

  ['title', 'description', 'language'].forEach((key) => {
    if (req.body[key] !== undefined) movie[key] = String(req.body[key]).trim();
  });
  if (req.body.genre !== undefined) {
    movie.genre = Array.isArray(req.body.genre)
      ? req.body.genre
      : String(req.body.genre).split(',').map((item) => item.trim()).filter(Boolean);
  }
  if (req.body.duration !== undefined) movie.duration = Number(req.body.duration) || movie.duration;
  if (req.body.rating !== undefined) movie.rating = Number(req.body.rating) || 0;
  if (req.body.status === 'Coming Soon' || req.body.status === 'Now Showing') {
    const wasShowing = movie.status === 'Now Showing';
    movie.status = req.body.status;
    if (!wasShowing && movie.status === 'Now Showing') addScreenings(data, movie);
  }
  store.save();
  return res.json({ status: 'success', data: { movie } });
};

exports.deleteMovie = (req, res) => {
  const data = store.get();
  const index = data.movies.findIndex((item) => item.id === req.params.id);
  if (index === -1) return fail(res, 404, 'Movie not found');
  data.movies.splice(index, 1);
  data.screenings = data.screenings.filter((item) => item.movieId !== req.params.id);
  store.save();
  return res.json({ status: 'success', data: null });
};

exports.createCinema = (req, res) => {
  const { name, city, area, screens } = req.body;
  if (!name || !city) return fail(res, 400, 'Cinema name and city are required');
  const cinema = {
    id: store.uid('cin'),
    name: String(name).trim(),
    city: String(city).trim(),
    area: area ? String(area).trim() : '',
    screens: Number(screens) || 1,
  };
  store.get().cinemas.push(cinema);
  store.save();
  return res.status(201).json({ status: 'success', data: { cinema } });
};

exports.updateCinema = (req, res) => {
  const cinema = store.get().cinemas.find((item) => item.id === req.params.id);
  if (!cinema) return fail(res, 404, 'Cinema not found');
  ['name', 'city', 'area'].forEach((key) => {
    if (req.body[key] !== undefined) cinema[key] = String(req.body[key]).trim();
  });
  if (req.body.screens !== undefined) cinema.screens = Number(req.body.screens) || cinema.screens;
  store.save();
  return res.json({ status: 'success', data: { cinema } });
};

exports.deleteCinema = (req, res) => {
  const data = store.get();
  const index = data.cinemas.findIndex((item) => item.id === req.params.id);
  if (index === -1) return fail(res, 404, 'Cinema not found');
  data.cinemas.splice(index, 1);
  data.screenings = data.screenings.filter((item) => item.cinemaId !== req.params.id);
  store.save();
  return res.json({ status: 'success', data: null });
};

exports.createBus = (req, res) => {
  const { operator, type, from, to, basePrice, departureTime, arrivalTime, date } = req.body;
  if (!operator || !from || !to || !basePrice || !departureTime) {
    return fail(res, 400, 'Operator, cities, fare, and departure time are required');
  }
  if (String(from).trim().toLowerCase() === String(to).trim().toLowerCase()) {
    return fail(res, 400, 'Departure and arrival cities must be different');
  }
  const busType = type === 'Non-AC' ? 'Non-AC' : 'AC';
  const seats = makeBusSeats(busType, basePrice);
  const bus = syncAvailability({
    id: store.uid('bus'),
    busNumber: `PK-${String(from).slice(0, 3).toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`,
    operator: String(operator).trim(),
    type: busType,
    from: String(from).trim(),
    to: String(to).trim(),
    departureTime: String(departureTime).trim(),
    arrivalTime: arrivalTime ? String(arrivalTime).trim() : '',
    date: date || dateOffset(0),
    basePrice: Number(basePrice),
    amenities: busType === 'AC' ? ['Wi-Fi', 'Charging', 'Recliner'] : ['Charging'],
    seats,
  });
  store.get().buses.unshift(bus);
  store.save();
  return res.status(201).json({ status: 'success', data: { bus: { ...bus, seats: undefined } } });
};

exports.deleteBus = (req, res) => {
  const data = store.get();
  const index = data.buses.findIndex((item) => item.id === req.params.id);
  if (index === -1) return fail(res, 404, 'Bus not found');
  data.buses.splice(index, 1);
  store.save();
  return res.json({ status: 'success', data: null });
};

exports.updateMessage = (req, res) => {
  const message = store.get().messages.find((item) => item.id === req.params.id);
  if (!message) return fail(res, 404, 'Message not found');
  if (['New', 'Read', 'Closed'].includes(req.body.status)) message.status = req.body.status;
  store.save();
  return res.json({ status: 'success', data: { message } });
};

exports.updateUser = (req, res) => {
  const user = store.get().users.find((item) => item.id === req.params.id);
  if (!user) return fail(res, 404, 'User not found');
  if (user.id === req.user.id && req.body.role && req.body.role !== 'admin') {
    return fail(res, 400, 'You cannot remove your own admin access');
  }
  if (['user', 'member', 'student', 'admin'].includes(req.body.role)) {
    user.role = req.body.role;
    user.isStudentVerified = user.role === 'student';
  }
  store.save();
  return res.json({ status: 'success', data: { user: store.publicUser(user) } });
};
