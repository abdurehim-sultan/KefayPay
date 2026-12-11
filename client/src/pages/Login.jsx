
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';

const DEMO_MODE = import.meta.env.VITE_DEMO_AUTH === 'true';
const DEMO_CODE = import.meta.env.VITE_DEMO_OTP || '123456';

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  async function sendCode(e) {
    e.preventDefault();
    setLoading(true);
    setError('');
    setMessage('');

    if (DEMO_MODE) {
      setStep(2);
      setMessage(`Development mode: Email service is not connected yet. Your code is ${DEMO_CODE}.`);
      setLoading(false);
      return;
    }

    const { error } = await supabase.auth.signInWithOtp({
      email: email.trim(),
      options: { shouldCreateUser: true }
    });

    setLoading(false);

    if (error) {
      setError(error.message);
      return;
    }

    setStep(2);
    setMessage('We sent a verification code to your email.');
  }

  async function verifyCode(e) {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (DEMO_MODE) {
      if (code.trim() !== DEMO_CODE) {
        setError('Incorrect code. Please try again.');
        setLoading(false);
        return;
      }

      sessionStorage.setItem('kefaypay_demo_login', 'true');
      setLoading(false);
      navigate('/dashboard', { replace: true });
      return;
    }

    const { data, error } = await supabase.auth.verifyOtp({
      email: email.trim(),
      token: code.trim(),
      type: 'email'
    });

    setLoading(false);

    if (error) {
      setError(error.message);
      return;
    }

    if (data.session) {
      navigate('/dashboard', { replace: true });
    }
  }

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-icon">💳</div>

        <p className="login-label">KEFAYPAY JU</p>

        <h1>
          {step === 1 ? 'Sign in with your email' : 'Verify your email'}
        </h1>

        <p>
          One secure account for students and campus merchants.
        </p>

        {step === 1 ? (
          <form onSubmit={sendCode}>
            <label>Email address</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
            />

            <button disabled={loading}>
              {loading ? 'Please wait...' : 'Continue →'}
            </button>
          </form>
        ) : (
          <form onSubmit={verifyCode}>
            <p>Enter the 6-digit code for {email}</p>

            <label>Verification code</label>
            <input
              type="text"
              inputMode="numeric"
              maxLength={6}
              placeholder="123456"
              value={code}
              onChange={e => setCode(e.target.value)}
              required
            />

            <button disabled={loading}>
              {loading ? 'Verifying...' : 'Verify and continue →'}
            </button>

            <button
              type="button"
              className="back-button"
              onClick={() => {
                setStep(1);
                setCode('');
                setMessage('');
                setError('');
              }}
            >
              Change email
            </button>
          </form>
        )}

        {message && <div className="success">{message}</div>}
        {error && <div className="error">{error}</div>}

        <small>
          Secure authentication powered by Supabase.
        </small>
      </div>
    </div>
  );
}