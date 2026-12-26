const request = require('supertest');
const app = require('../index');

describe('Basic Server Tests', () => {
  it('should return a success message from the root path', async () => {
    const res = await request(app).get('/');
    expect(res.statusCode).toEqual(200);
    expect(res.text).toBe('CineSeat API is running...');
  });

  it('serves bookable movies, cinemas, and buses', async () => {
    const movies = await request(app).get('/api/movies');
    const buses = await request(app).get('/api/buses');
    const cities = await request(app).get('/api/cities');

    expect(movies.statusCode).toBe(200);
    expect(movies.body.data.movies.length).toBeGreaterThan(0);
    expect(buses.statusCode).toBe(200);
    expect(buses.body.data.buses.every((bus) => bus.availableSeats > 0)).toBe(true);
    expect(cities.body.data.cities.some((city) => city.name === 'Lahore')).toBe(true);
  });

  it('books a senior bus seat and returns it on cancel', async () => {
    const login = await request(app).post('/api/auth/login').send({
      email: 'admin@cineseat.com',
      password: 'admin123',
    });
    expect(login.statusCode).toBe(200);
    const token = login.body.token;
    const buses = await request(app).get('/api/buses');
    const bus = buses.body.data.buses[0];
    const detail = await request(app).get(`/api/buses/${bus.id}`);
    const seat = detail.body.data.bus.seats.find((item) => !item.booked);
    const before = detail.body.data.bus.availableSeats;

    const booked = await request(app)
      .post('/api/bookings')
      .set('Authorization', `Bearer ${token}`)
      .send({ type: 'Bus', referenceId: bus.id, seats: [seat.id], age: 70 });

    expect(booked.statusCode).toBe(201);
    expect(booked.body.data.booking.discountAmount).toBeGreaterThan(0);

    const cancelled = await request(app)
      .patch(`/api/bookings/${booked.body.data.booking.id}/cancel`)
      .set('Authorization', `Bearer ${token}`);
    expect(cancelled.statusCode).toBe(200);

    const after = await request(app).get(`/api/buses/${bus.id}`);
    expect(after.body.data.bus.availableSeats).toBe(before);
  });
});
