import { useState, useEffect } from 'react';
import { useNavigate, useLocation, useSearchParams, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import InputField from '../components/ui/InputField.jsx';
import Button from '../components/ui/Button.jsx';

const AUTH_BG =
  'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80';

export default function Auth() {
  const [searchParams] = useSearchParams();
  const [mode, setMode] = useState(searchParams.get('mode') === 'signup' ? 'signup' : 'login');
  const [form, setForm] = useState({ username: '', email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [showPass, setShowPass] = useState(false);

  const { login, register, isAuthenticated } = useAuth();
  const { notify } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from?.pathname || '/dashboard';

  // If already authenticated, skip the auth screen.
  useEffect(() => {
    if (isAuthenticated) navigate(redirectTo, { replace: true });
  }, [isAuthenticated, navigate, redirectTo]);

  const isSignup = mode === 'signup';

  const update = (key) => (e) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  // Client-side validation before hitting the network.
  const validate = () => {
    const next = {};
    if (isSignup && form.username.trim().length < 2) next.username = 'Name must be at least 2 characters';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Enter a valid email address';
    if (form.password.length < 6) next.password = 'Password must be at least 6 characters';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    try {
      if (isSignup) {
        await register(form);
        notify('Welcome to PropSpace!');
      } else {
        await login({ email: form.email, password: form.password });
        notify('Signed in successfully.');
      }
      navigate(redirectTo, { replace: true });
    } catch (err) {
      if (err.details?.length) {
        const fieldErrors = {};
        err.details.forEach((d) => (fieldErrors[d.field] = d.message));
        setErrors(fieldErrors);
      }
      notify(err.message || 'Authentication failed', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="flex min-h-screen">
      {/* Lifestyle panel */}
      <section className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-primary">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-80"
          style={{ backgroundImage: `url('${AUTH_BG}')` }}
        />
        <div className="relative z-10 w-full flex flex-col justify-between p-xl text-on-primary">
          <Link to="/" className="flex items-center gap-sm">
            <span className="material-symbols-outlined text-4xl text-secondary-fixed" style={{ fontVariationSettings: "'FILL' 1" }}>home_work</span>
            <h1 className="font-heading text-headline-md font-bold tracking-tight">PropSpace</h1>
          </Link>
          <div className="max-w-md">
            <h2 className="font-heading text-display-lg mb-md leading-tight">Unlock Your Premium Property Portfolio</h2>
            <p className="font-body text-body-lg opacity-80">
              Experience the next generation of real estate management. Our trusted advisor platform
              connects discerning buyers with exclusive listings.
            </p>
          </div>
          <p className="font-body text-label-md">
            Joined by over <span className="text-secondary-fixed font-bold">12,000+</span> top-tier agents worldwide.
          </p>
        </div>
      </section>

      {/* Form panel */}
      <section className="w-full lg:w-1/2 flex flex-col items-center justify-center p-gutter lg:p-xl bg-background">
        <div className="w-full max-w-[420px]">
          <Link to="/" className="lg:hidden flex justify-center mb-xl items-center gap-sm text-primary">
            <span className="material-symbols-outlined text-4xl text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>home_work</span>
            <h1 className="font-heading text-headline-md font-bold tracking-tight">PropSpace</h1>
          </Link>

          <div className="text-center mb-xl">
            <h2 className="font-heading text-headline-lg text-primary mb-xs">
              {isSignup ? 'Create an Account' : 'Welcome Back'}
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              {isSignup
                ? 'Join our network of elite real estate professionals.'
                : 'Please enter your details to access your dashboard.'}
            </p>
          </div>

          {/* Toggle */}
          <div className="flex p-xs bg-surface-container rounded-xl mb-xl border border-outline-variant/30">
            <button
              type="button"
              onClick={() => setMode('login')}
              className={`flex-1 py-md font-body text-label-md rounded-lg transition-all duration-300 ${
                !isSignup ? 'bg-white shadow-sm text-primary' : 'text-on-surface-variant hover:text-primary'
              }`}
            >
              Login
            </button>
            <button
              type="button"
              onClick={() => setMode('signup')}
              className={`flex-1 py-md font-body text-label-md rounded-lg transition-all duration-300 ${
                isSignup ? 'bg-white shadow-sm text-primary' : 'text-on-surface-variant hover:text-primary'
              }`}
            >
              Sign Up
            </button>
          </div>

          <form className="space-y-lg" onSubmit={submit} noValidate>
            {isSignup && (
              <InputField
                label="Full Name"
                icon="person"
                name="username"
                placeholder="John Doe"
                value={form.username}
                onChange={update('username')}
                error={errors.username}
              />
            )}
            <InputField
              label="Email Address"
              icon="mail"
              type="email"
              name="email"
              placeholder="name@company.com"
              value={form.email}
              onChange={update('email')}
              error={errors.email}
            />
            <div>
              <InputField
                label="Password"
                icon="lock"
                type={showPass ? 'text' : 'password'}
                name="password"
                placeholder="••••••••"
                value={form.password}
                onChange={update('password')}
                error={errors.password}
              />
              <div className="flex justify-end mt-xs">
                <button
                  type="button"
                  onClick={() => setShowPass((s) => !s)}
                  className="font-body text-caption text-secondary hover:underline"
                >
                  {showPass ? 'Hide password' : 'Show password'}
                </button>
              </div>
            </div>

            <Button type="submit" loading={submitting} className="w-full py-4">
              {isSignup ? 'Get Started' : 'Sign In'}
            </Button>
          </form>

          <p className="mt-xl text-center font-body text-caption text-on-tertiary-container">
            By accessing PropSpace, you agree to our{' '}
            <a className="text-primary font-semibold hover:underline" href="#">Terms of Service</a> and{' '}
            <a className="text-primary font-semibold hover:underline" href="#">Privacy Policy</a>.
          </p>
        </div>
      </section>
    </main>
  );
}
