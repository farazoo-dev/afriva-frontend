import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { loginRequest } from '../../api/auth'; // <-- THIS WAS MISSING

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setLoading(true);

    try {
      const data = await loginRequest(email, password);

      // token ka naam backend response pe depend karta hai
      const token = data.token || data.access_token || data.data?.token || data.data?.access_token;
      if (token) localStorage.setItem('token', token);

      navigate('/home');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#eeeeee] px-4 py-5 sm:px-7 sm:py-8">
      <p className="fixed left-1 top-0 z-10 text-[12px] text-[#666]">Login</p>

      <section className="mx-auto grid min-h-[calc(100vh-40px)] w-full max-w-[1280px] grid-cols-1 overflow-hidden rounded-[20px] bg-white p-3 shadow-card sm:min-h-[calc(100vh-64px)] sm:p-4 lg:grid-cols-[0.88fr_1.12fr]">
        {/* Login form */}
        <div className="flex items-center justify-center px-5 py-10 sm:px-10 lg:px-[7%] lg:py-12">
          <div className="w-full max-w-[430px]">
            <img
              src="/images/afriva-logo.webp"
              alt="Afriva"
              className="mb-6 h-auto w-[125px] object-contain"
            />

            <h1 className="text-[28px] font-semibold leading-tight tracking-[-0.6px] text-ink">
              Login
            </h1>
            <p className="mt-1 text-[14px] text-muted">
              Welcome to Afriva - Login to your account
            </p>

            <form onSubmit={handleSubmit} className="mt-7">
              <div className="mb-4">
                <label htmlFor="email" className="mb-2 block text-[12px] font-medium text-[#222]">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="Enter email"
                  className="h-[42px] w-full rounded-[4px] border border-[#e7e7e7] bg-white px-3 text-[12px] text-ink outline-none transition placeholder:text-[#aaa] focus:border-afriva focus:ring-2 focus:ring-afriva/15"
                />
              </div>

              <div>
                <label htmlFor="password" className="mb-2 block text-[12px] font-medium text-[#222]">
                  Password
                </label>
                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    required
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    placeholder="Enter password"
                    className="h-[42px] w-full rounded-[4px] border border-[#e7e7e7] bg-white px-3 pr-11 text-[12px] text-ink outline-none transition placeholder:text-[#aaa] focus:border-afriva focus:ring-2 focus:ring-afriva/15"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((visible) => !visible)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute inset-y-0 right-0 flex w-10 items-center justify-center text-[#999] hover:text-[#333]"
                  >
                    {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
              </div>

              <div className="mt-2 flex justify-end">
                <Link to="/forgot-password" className="text-[11px] text-[#333] hover:text-afriva">
                  Forgot Password?
                </Link>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="mt-6 h-[44px] w-full rounded-[5px] bg-afriva text-[13px] font-medium text-white shadow-button transition hover:bg-[#7db536] focus:outline-none focus:ring-2 focus:ring-afriva focus:ring-offset-2 disabled:opacity-60"
              >
                {loading ? 'Logging in...' : 'Log In'}
              </button>

              {error && (
                <p role="alert" className="mt-3 rounded-md bg-red-50 p-3 text-xs text-red-600">
                  {error}
                </p>
              )}
            </form>

            <p className="mt-8 text-center text-[12px] text-[#777]">
              Don’t have an account?{' '}
              <Link to="/signup" className="font-medium text-[#333] hover:text-afriva">
                Sign up
              </Link>
            </p>
          </div>
        </div>

        {/* Image panel */}
        <div className="relative hidden min-h-[420px] overflow-hidden rounded-[17px] lg:block">
          <img
            src="/images/clothing-rack.webp"
            alt="Clothes displayed on wooden hangers in a clothing store"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-black/[0.03]" />
          <div className="absolute bottom-5 left-0 right-0 flex justify-center gap-[7px]" aria-label="Image position">
            <span className="h-[9px] w-[9px] rounded-full bg-white shadow" />
            <span className="h-[9px] w-[9px] rounded-full bg-white/65 shadow" />
            <span className="h-[9px] w-[9px] rounded-full bg-white/65 shadow" />
            <span className="h-[9px] w-[9px] rounded-full bg-white/65 shadow" />
          </div>
        </div>
      </section>
    </main>
  );
}