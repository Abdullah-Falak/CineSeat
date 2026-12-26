const { makeCinemaSeats, makeBusSeats, syncAvailability } = require('../utils/seats');

const SEED_VERSION = 1;

function dateOffset(days) {
  const date = new Date();
  date.setHours(12, 0, 0, 0);
  date.setDate(date.getDate() + days);
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

const cinemaCatalog = [
  ['Nueplex Askari IV', 'Karachi', 'Gulshan-e-Iqbal', 6],
  ['Nueplex DHA', 'Lahore', 'DHA Phase 6', 5],
  ['Cinepax Packages Mall', 'Lahore', 'Packages Mall', 8],
  ['Cinepax Ocean Mall', 'Karachi', 'Clifton', 6],
  ['Cinepax Centaurus', 'Islamabad', 'F-8 Centaurus', 7],
  ['Universal Cinemas Emporium', 'Lahore', 'Johar Town', 6],
  ['The Arena', 'Lahore', 'Gulberg III', 3],
  ['Atrium Cinemas', 'Karachi', 'Saddar', 2],
  ['Capri Cinema', 'Karachi', 'Saddar', 1],
  ['Sozo World', 'Lahore', 'Fortress Stadium', 4],
  ['The Pavilion', 'Karachi', 'Dolmen Mall Clifton', 5],
  ['Bambino Cinema', 'Karachi', 'Garden East', 1],
  ['Cinepax Lyallpur', 'Faisalabad', 'Lyallpur Galleria', 4],
  ['Cinepax Multan', 'Multan', 'Abdali Road', 4],
  ['Cinegold Plex', 'Peshawar', 'University Road', 3],
  ['Super Cinema', 'Rawalpindi', 'Saddar', 2],
  ['Cinepax Sialkot', 'Sialkot', 'City Centre', 3],
  ['Mehran Cinema', 'Hyderabad', 'Latifabad', 2],
  ['Jinnah Cineplex', 'Quetta', 'Jinnah Road', 3],
  ['Bahawal Cineplex', 'Bahawalpur', 'Model Town', 3],
  ['Gujranwala Cineplex', 'Gujranwala', 'GT Road', 3],
];

const movieCatalog = [
  ['The Legend of Maula Jatt', 'A Punjabi action epic of rival clans, shot for a big screen and a loud hall.', ['Action', 'Drama'], 153, 8.6, 'Now Showing', 'Punjabi'],
  ['The Glassworker', 'An animated story of a glassblower and a violinist in a country sliding toward war.', ['Animation', 'Drama'], 98, 8.4, 'Now Showing', 'Urdu'],
  ['Joyland', 'A Lahore family drama about desire, duty, and a dancer who changes one household.', ['Drama'], 126, 8.1, 'Now Showing', 'Urdu'],
  ['Kamli', 'A rural love story told through folklore, longing, and a woman left waiting.', ['Drama', 'Romance'], 129, 7.6, 'Now Showing', 'Punjabi'],
  ['Waar', 'A counter-terror thriller that moves between Pakistani cities and a covert unit.', ['Action', 'Thriller'], 130, 7.4, 'Now Showing', 'Urdu'],
  ['Dune: Part Two', 'Paul Atreides joins the Fremen and walks into a war that will remake an empire.', ['Sci-Fi', 'Action'], 166, 8.8, 'Now Showing', 'English'],
  ['Avatar: The Way of Water', 'The Sully family fights to stay together on a moon of reefs and open water.', ['Sci-Fi', 'Adventure'], 192, 7.6, 'Now Showing', 'English'],
  ['Oppenheimer', 'The race to build the atomic bomb, and the man who could not put it back.', ['Drama', 'History'], 180, 8.5, 'Now Showing', 'English'],
  ['Gladiator II', 'Rome calls another fighter into the arena. Tickets open when the print arrives.', ['Action', 'Drama'], 148, 0, 'Coming Soon', 'English'],
  ['The Glassworker: Encore', 'A return engagement of the animated feature, with a new dubbed screening.', ['Animation'], 98, 0, 'Coming Soon', 'Urdu'],
];

const trips = [
  ['Daewoo Express', 'AC', 'Lahore', 'Islamabad', 1800, '08:00 AM', '12:30 PM'],
  ['Faisal Movers', 'AC', 'Lahore', 'Islamabad', 1700, '03:00 PM', '07:45 PM'],
  ['Skyways', 'AC', 'Islamabad', 'Lahore', 1800, '07:30 AM', '12:00 PM'],
  ['Daewoo Express', 'AC', 'Lahore', 'Rawalpindi', 1700, '09:00 AM', '01:30 PM'],
  ['Road Master', 'AC', 'Rawalpindi', 'Lahore', 1700, '06:00 PM', '10:30 PM'],
  ['Niazi Express', 'Non-AC', 'Lahore', 'Multan', 1200, '10:00 AM', '02:30 PM'],
  ['Faisal Movers', 'AC', 'Multan', 'Lahore', 1400, '05:00 PM', '09:30 PM'],
  ['Daewoo Express', 'AC', 'Lahore', 'Faisalabad', 900, '07:00 AM', '09:30 AM'],
  ['Bilal Travels', 'Non-AC', 'Faisalabad', 'Lahore', 700, '04:00 PM', '06:45 PM'],
  ['Daewoo Express', 'AC', 'Lahore', 'Peshawar', 2500, '09:00 PM', '03:30 AM'],
  ['Bilal Travels', 'Non-AC', 'Peshawar', 'Lahore', 2000, '08:00 PM', '03:00 AM'],
  ['Skyways', 'AC', 'Peshawar', 'Islamabad', 900, '06:30 AM', '08:30 AM'],
  ['Faisal Movers', 'AC', 'Islamabad', 'Peshawar', 900, '05:00 PM', '07:15 PM'],
  ['Road Master', 'AC', 'Karachi', 'Hyderabad', 900, '08:00 AM', '10:15 AM'],
  ['Bilal Travels', 'Non-AC', 'Hyderabad', 'Karachi', 700, '02:00 PM', '04:20 PM'],
  ['Daewoo Express', 'AC', 'Karachi', 'Lahore', 4500, '04:00 PM', '10:00 AM'],
  ['Faisal Movers', 'AC', 'Lahore', 'Karachi', 4500, '03:00 PM', '09:00 AM'],
  ['Skyways', 'AC', 'Karachi', 'Quetta', 2800, '06:00 PM', '06:00 AM'],
  ['Niazi Express', 'Non-AC', 'Quetta', 'Karachi', 2400, '05:00 PM', '05:00 AM'],
  ['Daewoo Express', 'AC', 'Lahore', 'Sialkot', 800, '11:00 AM', '01:00 PM'],
  ['Road Master', 'AC', 'Sialkot', 'Lahore', 800, '03:30 PM', '05:30 PM'],
  ['Bilal Travels', 'Non-AC', 'Lahore', 'Gujranwala', 500, '08:30 AM', '10:00 AM'],
  ['Faisal Movers', 'AC', 'Gujranwala', 'Lahore', 600, '06:00 PM', '07:40 PM'],
  ['Daewoo Express', 'AC', 'Multan', 'Bahawalpur', 700, '09:00 AM', '11:00 AM'],
  ['Niazi Express', 'Non-AC', 'Bahawalpur', 'Multan', 600, '01:00 PM', '03:10 PM'],
  ['Skyways', 'AC', 'Faisalabad', 'Islamabad', 1600, '07:00 AM', '11:15 AM'],
  ['Faisal Movers', 'AC', 'Islamabad', 'Faisalabad', 1600, '02:00 PM', '06:20 PM'],
  ['Road Master', 'AC', 'Karachi', 'Islamabad', 5000, '05:00 PM', '01:00 PM'],
  ['Skyways', 'AC', 'Islamabad', 'Karachi', 5000, '04:00 PM', '12:00 PM'],
  ['Faisal Movers', 'AC', 'Lahore', 'Multan', 1400, '11:30 PM', '04:00 AM'],
];

function buildSeed() {
  const cinemas = cinemaCatalog.map(([name, city, area, screens], index) => ({
    id: `cin_${index + 1}`,
    name,
    city,
    area,
    screens,
  }));

  const movies = movieCatalog.map(([title, description, genre, duration, rating, status, language], index) => ({
    id: `mv_${index + 1}`,
    title,
    description,
    genre,
    duration,
    rating,
    status,
    language,
    prices: { silver: 500, gold: 800, platinum: 1200 },
  }));

  const screenings = [];
  const formats = ['2D', '3D', 'IMAX'];
  const times = ['01:00 PM', '04:30 PM', '07:45 PM', '10:30 PM'];
  let screeningCount = 0;

  movies.forEach((movie, movieIndex) => {
    if (movie.status !== 'Now Showing') return;
    for (let slot = 0; slot < 4; slot += 1) {
      const cinema = cinemas[(movieIndex * 3 + slot) % cinemas.length];
      [0, 1].forEach((day) => {
        screeningCount += 1;
        const seats = makeCinemaSeats();
        if (day === 0 && slot === 0) {
          seats[0].booked = true;
          seats[1].booked = true;
        }
        const screening = {
          id: `sc_${screeningCount}`,
          movieId: movie.id,
          cinemaId: cinema.id,
          date: dateOffset(day),
          time: times[(movieIndex + slot + day) % times.length],
          format: formats[(movieIndex + slot) % formats.length],
          seats,
        };
        screenings.push(syncAvailability(screening));
      });
    }
  });

  const buses = [];
  let busCount = 0;
  trips.forEach((trip, tripIndex) => {
    [0, 1].forEach((day) => {
      busCount += 1;
      const [operator, type, from, to, basePrice, departureTime, arrivalTime] = trip;
      const seats = makeBusSeats(type, basePrice);
      if (tripIndex % 4 === 0) {
        seats[0].booked = true;
        seats[1].booked = true;
      }
      const bus = {
        id: `bus_${busCount}`,
        busNumber: `PK-${from.slice(0, 3).toUpperCase()}-${1000 + busCount}`,
        operator,
        type,
        from,
        to,
        departureTime,
        arrivalTime,
        date: dateOffset(day),
        basePrice,
        amenities: type === 'AC' ? ['Wi-Fi', 'Charging', 'Recliner'] : ['Charging', 'Open windows'],
        seats,
      };
      buses.push(syncAvailability(bus));
    });
  });

  return {
    version: SEED_VERSION,
    users: [
      { id: 'usr_admin', name: 'Ayesha Malik', email: 'admin@cineseat.com', password: 'admin123', role: 'admin', isStudentVerified: false },
      { id: 'usr_member', name: 'Sara Khan', email: 'sara@cineseat.com', password: 'member123', role: 'member', isStudentVerified: false },
      { id: 'usr_student', name: 'Ali Raza', email: 'ali@cineseat.com', password: 'student123', role: 'student', isStudentVerified: true },
    ],
    cinemas,
    movies,
    screenings,
    buses,
    bookings: [],
    messages: [],
  };
}

module.exports = { SEED_VERSION, buildSeed, dateOffset };
