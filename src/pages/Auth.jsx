import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import useAuthStore from '../store/useAuthStore';

export default function Auth() {
  const { state } = useLocation();
  const [isLogin, setIsLogin] = useState(state?.isLogin ?? true);
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [country, setCountry] = useState('IN');
  const [documentNumber, setDocumentNumber] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  
  const { signIn, signUp, loading } = useAuthStore();
  const navigate = useNavigate();

  useEffect(() => {
    if (state?.isLogin !== undefined) {
      setIsLogin(state.isLogin);
      setErrorMsg('');
    }
  }, [state]);

  const isPasswordValid = (pw) => {
    const minLength = pw.length >= 8;
    const hasUpper = /[A-Z]/.test(pw);
    const hasLower = /[a-z]/.test(pw);
    const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(pw);
    return minLength && hasUpper && hasLower && hasSpecial;
  };

  const isDocumentValid = () => {
    if (isLogin) return true;
    if (country === 'IN') return /^\d{12}$/.test(documentNumber);
    if (country === 'US') return /^(?!(000|666|9))\d{3}-(?!00)\d{2}-(?!0000)\d{4}$/.test(documentNumber);
    if (country === 'UK') return /^[A-CEGHJ-PR-TW-Z]{1}[A-CEGHJ-NPR-TW-Z]{1}[0-9]{6}[A-D\s]$/i.test(documentNumber);
    return documentNumber.length >= 4;
  };

  const getDocPlaceholder = () => {
    if (country === 'IN') return '12-digit Aadhaar Number';
    if (country === 'US') return 'XXX-XX-XXXX (SSN)';
    if (country === 'UK') return 'National Insurance Number';
    return 'Document ID';
  };

  const getDocLabel = () => {
    if (country === 'IN') return 'AADHAAR NUMBER';
    if (country === 'US') return 'SOCIAL SECURITY NUMBER';
    if (country === 'UK') return 'NATIONAL INSURANCE NUMBER';
    return 'DOCUMENT NUMBER';
  };

  const getDocRequirement = () => {
    if (country === 'IN') return 'Must be exactly 12 digits';
    if (country === 'US') return 'Format: XXX-XX-XXXX';
    if (country === 'UK') return 'Format: AB123456C';
    return 'Must be at least 4 characters';
  };

  const labelStyle = { display: 'block', fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '6px', fontWeight: '500', letterSpacing: '0.02em', textTransform: 'uppercase' };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    
    try {
      if (isLogin) {
        await signIn(email, password);
        navigate('/dashboard');
      } else {
        if (password !== confirmPassword) {
          setErrorMsg("Passwords do not match");
          return;
        }
        if (!isPasswordValid(password)) {
          setErrorMsg("Password does not meet the security requirements.");
          return;
        }
        if (!isDocumentValid()) {
          setErrorMsg(`Invalid document format for ${country}. Please check and try again.`);
          return;
        }
        await signUp(email, password, username, country, documentNumber);
        navigate('/onboarding');
      }
    } catch (err) {
      setErrorMsg(err.message);
    }
  };

  return (
    <div style={{
      minHeight: '100vh', display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
      background: 'var(--bg-dark)', color: 'var(--text-main)'
    }}>
      {/* Left Context Panel */}
      <div style={{
        padding: 'clamp(32px, 6vw, 64px)',
        borderRight: '1px solid var(--border-color)',
        display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
        background: 'var(--bg-card)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            width: '30px', height: '30px',
            background: 'var(--accent-primary)',
            borderRadius: '6px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontWeight: '700', fontSize: '0.78rem', color: 'var(--text-on-accent)'
          }}>TW</div>
          <span style={{ fontSize: '1.15rem', fontWeight: '700', letterSpacing: '-0.02em' }}>
            TradeWise
          </span>
        </div>

        <div style={{ maxWidth: '440px', margin: '48px 0' }}>
          <div className="tabular-nums" style={{ fontSize: '0.75rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-subtle)', marginBottom: '14px' }}>
            Historical Equity Simulator
          </div>
          <h1 style={{ fontFamily: 'var(--font-serif)', fontWeight: 500, fontSize: 'clamp(1.8rem, 3vw, 2.4rem)', lineHeight: 1.18, marginBottom: '18px' }}>
            Test your portfolio discipline across real market regimes.
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: 1.6, marginBottom: '24px' }}>
            Sign in or create an account to configure your cashflow profile, run historical simulations from 2005 to 2023, and review trade post-mortems.
          </p>
          <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '16px', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.88rem', color: 'var(--text-muted)' }}>
            <div>47 Nifty 50 equities with daily OHLCV history</div>
            <div>Automated monthly surplus accrual &amp; stop-loss execution</div>
            <div>5 switchable interface themes including light editorial mode</div>
          </div>
        </div>

        <div style={{ fontSize: '0.8rem', color: 'var(--text-subtle)' }}>
          TradeWise · Simulated market environment
        </div>
      </div>

      {/* Right Form Panel */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: 'clamp(28px, 5vw, 56px)'
      }}>
      <div style={{
        width: '100%', maxWidth: '400px',
        animation: 'fadeInScale 0.3s cubic-bezier(0.16,1,0.3,1) forwards'
      }}>
        {/* Title + subtitle */}
        <div style={{ marginBottom: '24px' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: '700', margin: '0 0 6px', letterSpacing: '-0.02em' }}>
            {isLogin ? 'Sign in to TradeWise' : 'Create your account'}
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', margin: 0 }}>
            {isLogin ? 'Enter your credentials to open your portfolio' : 'Set up your simulator credentials below'}
          </p>
        </div>

        {/* Mode toggle tabs */}
        <div style={{
          display: 'flex', marginBottom: '24px',
          background: 'var(--bg-surface)', borderRadius: '8px', padding: '4px',
          border: '1px solid var(--border-color)'
        }}>
          {['Sign In', 'Register'].map((label, i) => {
            const active = isLogin === (i === 0);
            return (
              <button key={label} type="button"
                onClick={() => { setIsLogin(i === 0); setErrorMsg(''); }}
                style={{
                  flex: 1, padding: '8px', border: 'none', borderRadius: '6px',
                  fontWeight: '600', fontSize: '0.875rem', cursor: 'pointer',
                  transition: 'all 0.15s',
                  background: active ? 'var(--bg-card)' : 'transparent',
                  color: active ? 'var(--text-main)' : 'var(--text-muted)',
                  boxShadow: active ? 'var(--shadow-sm)' : 'none'
                }}
              >{label}</button>
            );
          })}
        </div>

        {errorMsg && (
          <div style={{
            background: 'rgba(248,113,113,0.08)', color: '#f87171',
            padding: '12px 16px', borderRadius: '10px', marginBottom: '20px',
            fontSize: '0.875rem', textAlign: 'center',
            border: '1px solid rgba(248,113,113,0.2)'
          }}>
            {errorMsg}
          </div>
        )}



        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {!isLogin && (
            <>
              <div>
                <label style={labelStyle}>USERNAME</label>
                <input
                  type="text"
                  placeholder="e.g. investor_pro"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                  style={inputStyle}
                />
              </div>

              <div style={{ display: 'flex', gap: '12px' }}>
                <div style={{ flex: '1' }}>
                  <label style={labelStyle}>COUNTRY</label>
                  <select 
                    value={country} 
                    onChange={(e) => { setCountry(e.target.value); setDocumentNumber(''); }}
                    style={{ ...inputStyle, colorScheme: 'inherit' }}
                  >
                    <option value="IN" style={{ background: 'var(--bg-modal)', color: 'var(--text-main)' }}>IN - India</option>
                    <option value="US" style={{ background: 'var(--bg-modal)', color: 'var(--text-main)' }}>US - USA</option>
                    <option value="UK" style={{ background: 'var(--bg-modal)', color: 'var(--text-main)' }}>UK - United Kingdom</option>
                    <option value="CA" style={{ background: 'var(--bg-modal)', color: 'var(--text-main)' }}>CA - Canada</option>
                    <option value="AU" style={{ background: 'var(--bg-modal)', color: 'var(--text-main)' }}>AU - Australia</option>
                  </select>
                </div>
                <div style={{ flex: '2' }}>
                  <label style={labelStyle}>{getDocLabel()}</label>
                  <input
                    type="text"
                    placeholder={getDocPlaceholder()}
                    value={documentNumber}
                    onChange={(e) => setDocumentNumber(e.target.value)}
                    required
                    style={inputStyle}
                  />
                  {!isLogin && documentNumber && (
                    <div style={{ marginTop: '6px', fontSize: '0.75rem' }}>
                      {isDocumentValid() ? (
                        <span style={{ color: 'var(--success)' }}>✓ Valid format</span>
                      ) : (
                        <span style={{ color: 'var(--danger)' }}>✗ {getDocRequirement()}</span>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </>
          )}
          <div>
            <label style={labelStyle}>EMAIL</label>
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={inputStyle}
            />
          </div>
          <div>
            <label style={labelStyle}>PASSWORD</label>
            <div style={{ position: 'relative' }}>
              <input
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                style={{ ...inputStyle, paddingRight: '40px' }}
              />
              <button 
                type="button" 
                onClick={() => setShowPassword(!showPassword)}
                style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: 0, display: 'flex' }}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            
            {!isLogin && password && (
              <div style={{ marginTop: '8px', fontSize: '0.75rem', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                <span style={{ color: password.length >= 8 ? 'var(--success)' : 'var(--text-muted)' }}>✓ 8+ chars</span>
                <span style={{ color: /[A-Z]/.test(password) ? 'var(--success)' : 'var(--text-muted)' }}>✓ Uppercase</span>
                <span style={{ color: /[a-z]/.test(password) ? 'var(--success)' : 'var(--text-muted)' }}>✓ Lowercase</span>
                <span style={{ color: /[!@#$%^&*(),.?":{}|<>]/.test(password) ? 'var(--success)' : 'var(--text-muted)' }}>✓ Special</span>
              </div>
            )}
          </div>

          {!isLogin && (
            <div>
              <label style={labelStyle}>CONFIRM PASSWORD</label>
              <div style={{ position: 'relative' }}>
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  style={{ ...inputStyle, paddingRight: '40px' }}
                />
                <button 
                  type="button" 
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: 0, display: 'flex' }}
                >
                  {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>
          )}
          <button type="submit" disabled={loading} style={{
            marginTop: '8px',
            padding: '12px',
            background: 'var(--accent-primary)',
            opacity: loading ? 0.6 : 1,
            color: 'var(--text-on-accent)', border: 'none', borderRadius: '6px',
            fontWeight: '600', fontSize: '0.95rem',
            cursor: loading ? 'not-allowed' : 'pointer',
            transition: 'opacity 0.2s',
            letterSpacing: '-0.01em'
          }}>
            {loading ? 'Processing...' : isLogin ? 'Sign In' : 'Create Account'}
          </button>
        </form>
      </div>
      </div>
    </div>
  );
}

const inputStyle = {
  width: '100%',
  padding: '12px 16px',
  background: 'var(--bg-surface)',
  border: '1px solid var(--border-color)',
  borderRadius: '10px',
  color: 'var(--text-main)',
  outline: 'none',
  fontSize: '0.95rem',
  transition: 'border-color 0.2s',
  boxSizing: 'border-box'
};
