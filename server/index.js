const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const store = require('./data/store');
const authRoutes = require('./routes/authRoutes');
const movieRoutes = require('./routes/movieRoutes');
const busRoutes = require('./routes/busRoutes');
const bookingRoutes = require('./routes/bookingRoutes');
const messageRoutes = require('./routes/messageRoutes');
const catalogRoutes = require('./routes/catalogRoutes');
const adminRoutes = require('./routes/adminRoutes');

store.load();

const app = express();
const PORT = process.env.PORT || 5001;

app.use(cors());
app.use(express.json({ limit: '1mb' }));

app.get('/', (req, res) => {
  res.send('CineSeat API is running...');
});

app.get('/api/health', (req, res) => {
  const data = store.get();
  res.json({
    status: 'success',
    data: {
      movies: data.movies.length,
      cinemas: data.cinemas.length,
      buses: data.buses.length,
      openBusSeats: data.buses.reduce((sum, bus) => sum + bus.availableSeats, 0),
    },
  });
});

app.use('/api/auth', authRoutes);
app.use('/api/movies', movieRoutes);
app.use('/api/buses', busRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/messages', messageRoutes);
app.use('/api', catalogRoutes);
app.use('/api/admin', adminRoutes);

app.use((req, res) => {
  res.status(404).json({ status: 'fail', message: 'Not found' });
});

if (process.env.NODE_ENV !== 'test') {
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
}

module.exports = app;
