'use client';

import React, { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { X } from 'lucide-react';

interface SignupModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSwitchToSignin: () => void;
}

const GoogleIcon: React.FC = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
    <path
      fill="#4285F4"
      d="M23.52 12.27c0-.79-.07-1.55-.2-2.27H12v4.31h6.46a5.52 5.52 0 0 1-2.4 3.62v3h3.87c2.26-2.09 3.59-5.16 3.59-8.66z"
    />
    <path
      fill="#34A853"
      d="M12 24c3.24 0 5.96-1.08 7.94-2.91l-3.87-3c-1.08.72-2.45 1.14-4.07 1.14-3.12 0-5.76-2.11-6.7-4.94H1.34v3.09A11.99 11.99 0 0 0 12 24z"
    />
    <path
      fill="#FBBC05"
      d="M5.3 14.29a7.2 7.2 0 0 1 0-4.58V6.62H1.34a12 12 0 0 1 0 10.76l3.96-3.09z"
    />
    <path
      fill="#EA4335"
      d="M12 4.77c1.76 0 3.35.6 4.6 1.8l3.43-3.43C16.95 1.25 14.24 0 12 0 7.19 0 2.99 3.12 1.34 7.62l3.96 3.09c.94-2.83 3.58-4.94 6.7-4.94z"
    />
  </svg>
);

const inputClass =
  'w-full rounded-none border border-stone-300 bg-[#f7f7f7] px-3.5 py-3 text-sm text-stone-900 placeholder:text-stone-400 focus:border-[#fba500] focus:outline-none transition-colors';

export const SignupModal: React.FC<SignupModalProps> = ({
  isOpen,
  onClose,
  onSwitchToSignin,
}) => {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');

    if (name.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!email.trim()) {
      setError('Please enter your email address.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          password,
        }),
      });

      const data = (await response.json().catch(() => null)) as { error?: string } | null;

      if (!response.ok) {
        setError(data?.error ?? 'We could not create your account. Please try again.');
        setLoading(false);
        return;
      }

      const res = await signIn('credentials', {
        email: email.trim(),
        password,
        redirect: false,
      });

      if (res?.error) {
        setError('Account created, but sign in failed. Please sign in.');
        setLoading(false);
        return;
      }

      setLoading(false);
      onClose();
      router.refresh();
    } catch {
      setError('Something went wrong. Please try again.');
      setLoading(false);
    }
  };

  const handleGoogleSignup = async () => {
    setError('');
    setGoogleLoading(true);
    try {
      await signIn('google', { redirectTo: window.location.href });
    } catch {
      setGoogleLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-md bg-white rounded-none shadow-2xl border border-stone-200 overflow-hidden font-sans"
        role="dialog"
        aria-modal="true"
        aria-label="Create your account"
      >
        <div className="px-6 py-5 bg-[#3f3f3f] text-white flex items-center justify-between border-b border-white/10">
          <div>
            <span className="text-[10px] tracking-[0.25em] text-[#fba500] uppercase font-semibold block mb-0.5">
              MEMBERS
            </span>
            <h3 className="font-serif text-xl font-normal text-white">Create Your Account</h3>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-none bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Close dialog"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          <p className="text-xs text-stone-600 leading-relaxed mb-6">
            Save your itineraries, track enquiry status, and unlock member-only journeys.
          </p>

          {error && (
            <p
              role="alert"
              className="mb-4 rounded-none border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-600"
            >
              {error}
            </p>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="signup-name"
                className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.2em] text-stone-500"
              >
                Full Name
              </label>
              <input
                id="signup-name"
                type="text"
                autoComplete="name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Your name"
                className={inputClass}
              />
            </div>

            <div>
              <label
                htmlFor="signup-email"
                className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.2em] text-stone-500"
              >
                Email
              </label>
              <input
                id="signup-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@example.com"
                className={inputClass}
              />
            </div>

            <div>
              <label
                htmlFor="signup-password"
                className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.2em] text-stone-500"
              >
                Password
              </label>
              <input
                id="signup-password"
                type="password"
                autoComplete="new-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="At least 6 characters"
                className={inputClass}
              />
            </div>

            <button
              type="submit"
              disabled={loading || googleLoading}
              className="w-full rounded-none bg-[#fba500] px-4 py-3 text-xs font-bold uppercase tracking-[0.18em] text-[#081726] transition-colors hover:bg-[#e69500] cursor-pointer disabled:opacity-60 disabled:cursor-wait"
            >
              {loading ? 'Creating Account...' : 'Create Account'}
            </button>
          </form>

          <div className="my-5 flex items-center gap-3" aria-hidden="true">
            <span className="h-px flex-1 bg-stone-200" />
            <span className="text-[10px] uppercase tracking-[0.2em] text-stone-400">or</span>
            <span className="h-px flex-1 bg-stone-200" />
          </div>

          <button
            onClick={handleGoogleSignup}
            disabled={loading || googleLoading}
            className="w-full flex items-center justify-center gap-3 rounded-none border border-stone-300 px-4 py-3 text-xs font-semibold uppercase tracking-wider text-stone-900 transition-all shadow-sm hover:border-[#fba500] hover:bg-stone-50 cursor-pointer disabled:opacity-60 disabled:cursor-wait"
          >
            <GoogleIcon />
            <span>{googleLoading ? 'Redirecting...' : 'Continue with Google'}</span>
          </button>

          <p className="mt-6 text-center text-xs text-stone-500">
            Already have an account?{' '}
            <button
              type="button"
              onClick={onSwitchToSignin}
              className="font-semibold text-[#e69500] underline-offset-4 transition-colors hover:text-[#081726] hover:underline cursor-pointer"
            >
              Sign in
            </button>
          </p>

          <p className="mt-4 text-[10px] text-stone-400 text-center leading-relaxed">
            By continuing you agree to our privacy policy and terms.
          </p>
        </div>
      </div>
    </div>
  );
};