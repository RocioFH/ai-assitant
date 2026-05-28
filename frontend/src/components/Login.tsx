import { useState } from 'react';
import { login, verifyOtp } from '../api/client';

interface LoginProps {
  onLogin: (token: string, name: string) => void;
}

export default function Login({ onLogin }: LoginProps) {
  const [employeeId, setEmployeeId] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState<'id' | 'otp'>('id');
  const [hint, setHint] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [employeeName, setEmployeeName] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await login(employeeId);
      setHint(res.hint);
      setEmployeeName(res.employee_name);
      setStep('otp');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await verifyOtp(employeeId, otp);
      localStorage.setItem('token', res.access_token);
      onLogin(res.access_token, res.employee_name);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Verification failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <h1>🏢 Tata 4 Campus</h1>
          <p>Employee Assistant</p>
        </div>

        {step === 'id' ? (
          <form onSubmit={handleLogin}>
            <label htmlFor="employeeId">Employee ID</label>
            <input
              id="employeeId"
              type="text"
              placeholder="e.g. EMP001"
              value={employeeId}
              onChange={(e) => setEmployeeId(e.target.value)}
              required
            />
            <p className="hint-text">Demo IDs: EMP001 – EMP005</p>
            {error && <p className="error-text">{error}</p>}
            <button type="submit" disabled={loading}>
              {loading ? 'Sending OTP...' : 'Send OTP'}
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerify}>
            <p className="welcome-text">Welcome, {employeeName}!</p>
            <label htmlFor="otp">Enter OTP</label>
            <input
              id="otp"
              type="text"
              placeholder="6-digit OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              maxLength={6}
              required
            />
            {hint && <p className="hint-text">{hint}</p>}
            {error && <p className="error-text">{error}</p>}
            <button type="submit" disabled={loading}>
              {loading ? 'Verifying...' : 'Verify & Login'}
            </button>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => {
                setStep('id');
                setOtp('');
                setHint('');
              }}
            >
              Back
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
