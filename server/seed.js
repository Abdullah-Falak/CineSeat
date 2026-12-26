const store = require('./data/store');

store.reset();
const data = store.get();
console.log(`Seeded ${data.movies.length} movies, ${data.cinemas.length} cinemas, ${data.buses.length} buses.`);
console.log('Admin login: admin@cineseat.com / admin123');
