import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Cinema from './pages/Cinema';
import CinemaBook from './pages/CinemaBook';
import Bus from './pages/Bus';
import BusBook from './pages/BusBook';
import ComingSoon from './pages/ComingSoon';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Bookings from './pages/Bookings';
import Cities from './pages/Cities';
import Admin from './pages/Admin';
import { About, Careers, Help, NotFound, Privacy, Terms } from './pages/Pages';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/admin" element={<Admin />} />
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/cinema" element={<Cinema />} />
          <Route path="/cinema/:movieId" element={<CinemaBook />} />
          <Route path="/bus" element={<Bus />} />
          <Route path="/bus/:busId" element={<BusBook />} />
          <Route path="/train" element={<ComingSoon />} />
          <Route path="/plane" element={<ComingSoon />} />
          <Route path="/cities" element={<Cities />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Login />} />
          <Route path="/bookings" element={<Bookings />} />
          <Route path="/about" element={<About />} />
          <Route path="/help" element={<Help />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/home" element={<Navigate to="/" replace />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
