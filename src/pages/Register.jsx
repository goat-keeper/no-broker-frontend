import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const inputCls = "w-full border border-[#E5E5E5] rounded-xl px-4 py-3 text-sm text-[#222222] placeholder-[#717171] focus:outline-none focus:ring-2 focus:ring-[#E85D4A]/20 focus:border-[#E85D4A] transition-all";

export default function Signup() {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [username, setUsername] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    if (password !== confirm) {
      setError('Passwords do not match.');
      return;
    }
    setError('');
    setLoading(true);

    try {
      await register({ username, fullname: name, email, password });
      navigate('/complete-profile', { replace: true });
    } catch (signupError) {
      const responseMessage = signupError.response?.data?.message;
      const validationMessages = signupError.issues?.map(issue => issue.message);
      setError(
        Array.isArray(responseMessage)
          ? responseMessage.join(', ')
          : responseMessage || validationMessages?.join(', ') || signupError.message || 'Unable to create your account.'
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      {/* Image side */}
      <div className="hidden lg:block relative">
        <img
          src="https://images.unsplash.com/photo-1600210491369-e753d80a41f3?w=900&h=1200&fit=crop&auto=format"
          alt="Modern home interior"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent" />
        <div className="absolute bottom-12 left-10 right-10 text-white">
          <div className="flex items-center gap-2 mb-8">
            <div className="w-8 h-8 bg-[#E85D4A] rounded-lg flex items-center justify-center">
              <svg viewBox="0 0 24 24" fill="white" className="w-5 h-5"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" /></svg>
            </div>
            <span className="text-lg font-bold">NoBroker</span>
          </div>
          <h2 className="text-3xl font-bold leading-tight mb-3">Find your perfect home<br />without the hassle.</h2>
          <p className="text-white/70 text-sm">Zero brokerage. Direct owner contact.</p>
        </div>
      </div>

      {/* Form side */}
      <div className="flex flex-col items-center justify-center px-6 py-12 bg-white">
        <div className="w-full max-w-sm">
          <div className="lg:hidden flex items-center gap-2 mb-8">
            <div className="w-8 h-8 bg-[#E85D4A] rounded-lg flex items-center justify-center">
              <svg viewBox="0 0 24 24" fill="white" className="w-5 h-5"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" /></svg>
            </div>
            <span className="text-lg font-bold text-[#222222]">NoBroker</span>
          </div>

          <h1 className="text-2xl font-bold text-[#222222] mb-1">Create your account</h1>
          <p className="text-sm text-[#717171] mb-8">Search, save, and connect with owners.</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-sm font-medium text-[#222222] block mb-1.5">Full Name</label>
              <input
                required
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="Aisha Patel"
                className={inputCls}
              />
            </div>
            <div>
              <label className="text-sm font-medium text-[#222222] block mb-1.5">Username</label>
              <input
                required
                minLength={3}
                maxLength={30}
                autoComplete="username"
                value={username}
                onChange={e => setUsername(e.target.value)}
                placeholder="aishapatel"
                className={inputCls}
              />
            </div>
            <div>
              <label className="text-sm font-medium text-[#222222] block mb-1.5">Email</label>
              <input
                required
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="aisha@example.com"
                className={inputCls}
              />
            </div>
            <div>
              <label className="text-sm font-medium text-[#222222] block mb-1.5">Password</label>
              <input
                required
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="••••••••"
                className={inputCls}
              />
            </div>
            <div>
              <label className="text-sm font-medium text-[#222222] block mb-1.5">Confirm Password</label>
              <input
                required
                type="password"
                value={confirm}
                onChange={e => setConfirm(e.target.value)}
                placeholder="••••••••"
                className={inputCls}
              />
            </div>

            {error && <p className="text-sm text-[#E85D4A] bg-[#E85D4A]/5 px-3 py-2 rounded-xl">{error}</p>}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#E85D4A] text-white font-semibold py-3.5 rounded-xl hover:bg-[#cf4a38] transition-colors disabled:opacity-60 flex items-center justify-center"
            >
              {loading ? (
                <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
              ) : 'Continue'}
            </button>
          </form>

          <p className="text-sm text-center text-[#717171] mt-6">
            Already have an account?{' '}
            <Link to="/login" className="text-[#E85D4A] font-semibold hover:underline">Login</Link>
          </p>
        </div>
      </div>
    </div>
  );
}