import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const isRegister = useLocation().pathname === '/register';
  const navigate = useNavigate();
  const location = useLocation();
  const { login, register } = useAuth();
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'user' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    setBusy(true);
    setError('');
    try {
      const user = isRegister
        ? await register(form)
        : await login(form.email, form.password);
      const next = location.state?.from || (user.role === 'admin' ? '/admin' : '/bookings');
      navigate(next);
    } catch (err) {
      setError(err.response?.data?.message || 'That did not work. Check the details and try again.');
    } finally {
      setBusy(false);
    }
  };

  const set = (key) => (event) => setForm({ ...form, [key]: event.target.value });

  return (
    <div className="max-w-md mx-auto px-4 py-16">
      <div className="rounded-3xl border border-white/10 bg-dark-card p-8">
        <h1 className="text-3xl font-black">{isRegister ? 'Create an account' : 'Log in'}</h1>
        <p className="text-sm text-gray-400 mt-2">{isRegister ? 'Members get 5% off cinema. Students get 15%.' : 'Use a demo account or your own.'}</p>
        <form onSubmit={submit} className="mt-6 space-y-4">
          {isRegister && (
            <>
              <input required placeholder="Name" value={form.name} onChange={set('name')} className="w-full bg-dark border border-white/10 rounded-xl px-4 py-3" />
              <label className="block text-xs text-gray-400">Account type
                <select value={form.role} onChange={set('role')} className="mt-1 w-full bg-dark border border-white/10 rounded-xl px-4 py-3 text-sm text-white">
                  <option value="user">Regular</option>
                  <option value="member">Member · 5% cinema</option>
                  <option value="student">Student · 15% cinema</option>
                </select>
              </label>
            </>
          )}
          <input required type="email" placeholder="Email" value={form.email} onChange={set('email')} className="w-full bg-dark border border-white/10 rounded-xl px-4 py-3" />
          <input required type="password" minLength={6} placeholder="Password" value={form.password} onChange={set('password')} className="w-full bg-dark border border-white/10 rounded-xl px-4 py-3" />
          {error && <p className="text-sm text-red-300">{error}</p>}
          <button disabled={busy} className="w-full bg-primary rounded-xl py-3 font-bold disabled:opacity-50">{isRegister ? 'Create account' : 'Sign in'}</button>
        </form>
        <p className="text-sm text-gray-400 mt-4">
          {isRegister ? <Link to="/login" className="text-secondary font-bold">I already have an account</Link> : <Link to="/register" className="text-secondary font-bold">Create an account</Link>}
        </p>
      </div>
      {!isRegister && (
        <div className="mt-4 rounded-2xl border border-white/10 p-4 text-sm text-gray-400 space-y-1">
          <p><span className="text-white">Admin</span> · admin@cineseat.com · admin123</p>
          <p><span className="text-white">Member</span> · sara@cineseat.com · member123</p>
          <p><span className="text-white">Student</span> · ali@cineseat.com · student123</p>
        </div>
      )}
    </div>
  );
};

export default Login;
