const store = require('../data/store');

function screeningCard(screening, data) {
  const cinema = data.cinemas.find((item) => item.id === screening.cinemaId);
  return {
    id: screening.id,
    cinemaId: screening.cinemaId,
    cinemaName: cinema?.name || 'Cinema',
    city: cinema?.city || '',
    area: cinema?.area || '',
    date: screening.date,
    time: screening.time,
    format: screening.format,
    availableSeats: screening.availableSeats,
    totalSeats: screening.totalSeats,
  };
}

exports.getAllMovies = (req, res) => {
  const data = store.get();
  const { city, status } = req.query;
  let movies = data.movies;

  if (status) movies = movies.filter((movie) => movie.status === status);

  const result = movies.map((movie) => {
    let screenings = data.screenings.filter((item) => item.movieId === movie.id);
    if (city) {
      screenings = screenings.filter((item) => {
        const cinema = data.cinemas.find((cinemaItem) => cinemaItem.id === item.cinemaId);
        return cinema?.city.toLowerCase() === String(city).toLowerCase();
      });
    }
    return {
      ...movie,
      screenings: screenings.map((item) => screeningCard(item, data)),
    };
  }).filter((movie) => !city || movie.screenings.length || movie.status === 'Coming Soon');

  res.status(200).json({ status: 'success', results: result.length, data: { movies: result } });
};

exports.getMovie = (req, res) => {
  const data = store.get();
  const movie = data.movies.find((item) => item.id === req.params.id);
  if (!movie) return res.status(404).json({ status: 'fail', message: 'Movie not found' });

  const screenings = data.screenings
    .filter((item) => item.movieId === movie.id)
    .map((item) => screeningCard(item, data));

  return res.status(200).json({ status: 'success', data: { movie: { ...movie, screenings } } });
};

exports.getScreening = (req, res) => {
  const data = store.get();
  const screening = data.screenings.find((item) => item.id === req.params.id);
  if (!screening) return res.status(404).json({ status: 'fail', message: 'Showtime not found' });

  const movie = data.movies.find((item) => item.id === screening.movieId);
  const cinema = data.cinemas.find((item) => item.id === screening.cinemaId);
  return res.status(200).json({
    status: 'success',
    data: {
      screening: {
        ...screeningCard(screening, data),
        seats: screening.seats,
        movie: movie ? { id: movie.id, title: movie.title, duration: movie.duration, language: movie.language, rating: movie.rating } : null,
        cinema: cinema || null,
      },
    },
  });
};

exports.getCinemas = (req, res) => {
  const data = store.get();
  const { city } = req.query;
  let cinemas = data.cinemas;
  if (city) cinemas = cinemas.filter((item) => item.city.toLowerCase() === String(city).toLowerCase());
  res.status(200).json({ status: 'success', results: cinemas.length, data: { cinemas } });
};

exports.getCities = (req, res) => {
  const data = store.get();
  const names = new Set([
    ...data.cinemas.map((item) => item.city),
    ...data.buses.map((item) => item.from),
    ...data.buses.map((item) => item.to),
  ]);

  const cities = [...names].sort().map((name) => ({
    name,
    cinemas: data.cinemas.filter((item) => item.city === name),
    departures: data.buses.filter((item) => item.from === name).length,
  }));

  res.status(200).json({ status: 'success', data: { cities } });
};
