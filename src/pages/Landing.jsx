import { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import useAuthStore from '../store/useAuthStore';

const SAMPLE_REGIMES = [
  {
    id: '2008',
    label: '2008–09 Drawdown',
    window: 'Jan 2008 – Mar 2009',
    note: 'Tests drawdown tolerance, cash reserves, and stop-loss discipline during sharp index sell-offs.',
    rows: [
      { symbol: 'RELIANCE', sector: 'Energy', posture: 'Core weight', stopLoss: '12%' },
      { symbol: 'HDFC_BANK', sector: 'Banking', posture: 'Staggered entry', stopLoss: '10%' },
      { symbol: 'ITC', sector: 'Consumer', posture: 'Defensive anchor', stopLoss: '8%' },
      { symbol: 'INFOSYS', sector: 'IT Services', posture: 'Export hedge', stopLoss: '12%' },
    ],
  },
  {
    id: '2017',
    label: '2017–19 Consolidation',
    window: 'Apr 2017 – Dec 2019',
    note: 'Rewards sector rotation and position sizing when benchmark returns narrow to quality compounders.',
    rows: [
      { symbol: 'TCS', sector: 'IT Services', posture: 'Core weight', stopLoss: '10%' },
      { symbol: 'HDFC_BANK', sector: 'Banking', posture: 'Overweight', stopLoss: '10%' },
      { symbol: 'TITAN', sector: 'Consumer', posture: 'Growth sleeve', stopLoss: '15%' },
      { symbol: 'SUN_PHARMA', sector: 'Pharma', posture: 'Underweight', stopLoss: '12%' },
    ],
  },
  {
    id: '2020',
    label: '2020–21 Recovery',
    window: 'Mar 2020 – Oct 2021',
    note: 'Illustrates how monthly surplus accrual and rebalancing capture post-crash recoveries.',
    rows: [
      { symbol: 'INFOSYS', sector: 'IT Services', posture: 'Overweight', stopLoss: '12%' },
      { symbol: 'RELIANCE', sector: 'Energy', posture: 'Core weight', stopLoss: '12%' },
      { symbol: 'CIPLA', sector: 'Pharma', posture: 'Defensive growth', stopLoss: '10%' },
      { symbol: 'ICICI_BANK', sector: 'Banking', posture: 'Cyclical add', stopLoss: '14%' },
    ],
  },
];

const WORKFLOW_STEPS = [
  {
    num: '01',
    title: 'Define your actual cashflow and risk limits',
    body: 'Enter monthly income, fixed expenses, and starting capital. The simulator calculates your monthly investable surplus and credits it automatically as simulated months advance.',
  },
  {
    num: '02',
    title: 'Step through 18 years of Nifty 50 history',
    body: 'Set the Time Machine to any date between 2005 and 2023. Charts, prices, and portfolio valuations update to reflect that exact historical session.',
  },
  {
    num: '03',
    title: 'Size positions with AI-assisted allocation',
    body: 'Run the monthly Portfolio Architect to cross-reference your drawdown tolerance against market conditions, then execute individual trades or full allocations.',
  },
  {
    num: '04',
    title: 'Inspect every position with a Trade Post-Mortem',
    body: 'Click any holding to review holding duration, benchmark comparison, risk score, profile suitability, and concrete adjustments for your next trade.',
  },
];

export default function Landing() {
  const navigate = useNavigate();
  const { user, loading } = useAuthStore();
  const [selectedRegime, setSelectedRegime] = useState(SAMPLE_REGIMES[0].id);

  if (!loading && user) {
    return <Navigate to="/dashboard" replace />;
  }

  const activeRegime = SAMPLE_REGIMES.find((r) => r.id === selectedRegime) || SAMPLE_REGIMES[0];

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: 'var(--bg-dark)', color: 'var(--text-main)' }}>
      {/* Top Bar */}
      <header
        style={{
          borderBottom: '1px solid var(--border-color)',
          background: 'var(--bg-nav)',
          backdropFilter: 'blur(10px)',
          position: 'sticky',
          top: 0,
          zIndex: 50,
        }}
      >
        <div
          style={{
            maxWidth: '1200px',
            margin: '0 auto',
            padding: '14px clamp(16px, 4vw, 32px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '16px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div
              style={{
                width: '28px',
                height: '28px',
                borderRadius: '6px',
                background: 'var(--accent-primary)',
                color: 'var(--text-on-accent)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 700,
                fontSize: '0.75rem',
                letterSpacing: '-0.02em',
              }}
            >
              TW
            </div>
            <span style={{ fontSize: '1.1rem', fontWeight: 700, letterSpacing: '-0.02em' }}>
              TradeWise
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <button
              onClick={() => navigate('/auth', { state: { isLogin: true } })}
              style={{
                padding: '8px 14px',
                background: 'transparent',
                color: 'var(--text-muted)',
                border: 'none',
                cursor: 'pointer',
                fontWeight: 500,
                fontSize: '0.9rem',
              }}
              onMouseOver={(e) => (e.currentTarget.style.color = 'var(--text-main)')}
              onMouseOut={(e) => (e.currentTarget.style.color = 'var(--text-muted)')}
            >
              Sign in
            </button>
            <button
              onClick={() => navigate('/auth', { state: { isLogin: false } })}
              style={{
                padding: '8px 16px',
                background: 'var(--accent-primary)',
                color: 'var(--text-on-accent)',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer',
                fontWeight: 600,
                fontSize: '0.875rem',
              }}
            >
              Open simulator
            </button>
          </div>
        </div>
      </header>

      <main style={{ flex: 1 }}>
        {/* Asymmetric Split Hero */}
        <section
          style={{
            maxWidth: '1200px',
            margin: '0 auto',
            padding: 'clamp(40px, 7vw, 84px) clamp(16px, 4vw, 32px) clamp(48px, 6vw, 72px)',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: 'clamp(32px, 5vw, 64px)',
            alignItems: 'start',
          }}
        >
          <div>
            <div
              className="tabular-nums"
              style={{
                fontSize: '0.75rem',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: 'var(--text-muted)',
                marginBottom: '18px',
              }}
            >
              Nifty 50 Historical Simulator · 2005–2023
            </div>

            <h1
              style={{
                fontFamily: 'var(--font-serif)',
                fontWeight: 500,
                fontSize: 'clamp(2.1rem, 4.2vw, 3.25rem)',
                lineHeight: 1.12,
                letterSpacing: '-0.025em',
                color: 'var(--text-main)',
                marginBottom: '20px',
                maxWidth: '580px',
              }}
            >
              Practice Indian equity investing across eighteen years of real market cycles.
            </h1>

            <p
              style={{
                fontSize: '1.02rem',
                lineHeight: 1.65,
                color: 'var(--text-muted)',
                maxWidth: '520px',
                marginBottom: '30px',
              }}
            >
              TradeWise pairs a day-by-day historical market replay with your personal cashflow,
              automated stop-loss rules, and post-trade diagnostics—so you can test decisions
              before committing real capital.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center' }}>
              <button
                onClick={() => navigate('/auth', { state: { isLogin: false } })}
                style={{
                  padding: '12px 22px',
                  background: 'var(--accent-primary)',
                  color: 'var(--text-on-accent)',
                  border: 'none',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  fontWeight: 600,
                  fontSize: '0.95rem',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                }}
              >
                Create free account <ArrowRight size={16} />
              </button>
              <button
                onClick={() => navigate('/auth', { state: { isLogin: true } })}
                style={{
                  padding: '12px 20px',
                  background: 'transparent',
                  color: 'var(--text-main)',
                  border: '1px solid var(--border-color)',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  fontWeight: 500,
                  fontSize: '0.95rem',
                }}
              >
                Sign in
              </button>
            </div>
          </div>

          {/* Interactive Historical Regime Ledger Preview */}
          <div
            style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border-color)',
              borderRadius: '10px',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                padding: '14px 18px',
                borderBottom: '1px solid var(--border-color)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '12px',
                flexWrap: 'wrap',
              }}
            >
              <span style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                Simulation Regime Preview
              </span>
              <span className="tabular-nums" style={{ fontSize: '0.78rem', color: 'var(--text-subtle)' }}>
                {activeRegime.window}
              </span>
            </div>

            {/* Regime selector tabs */}
            <div
              style={{
                display: 'flex',
                borderBottom: '1px solid var(--border-color)',
                background: 'var(--bg-surface)',
              }}
            >
              {SAMPLE_REGIMES.map((regime) => {
                const isSelected = regime.id === activeRegime.id;
                return (
                  <button
                    key={regime.id}
                    type="button"
                    onClick={() => setSelectedRegime(regime.id)}
                    style={{
                      flex: 1,
                      padding: '10px 8px',
                      border: 'none',
                      borderBottom: isSelected ? '2px solid var(--accent-primary)' : '2px solid transparent',
                      background: isSelected ? 'var(--bg-card)' : 'transparent',
                      color: isSelected ? 'var(--text-main)' : 'var(--text-muted)',
                      fontSize: '0.8rem',
                      fontWeight: isSelected ? 600 : 500,
                      cursor: 'pointer',
                    }}
                  >
                    {regime.label}
                  </button>
                );
              })}
            </div>

            <div style={{ padding: '16px 18px' }}>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.5, marginBottom: '14px' }}>
                {activeRegime.note}
              </p>

              {/* Table */}
              <div style={{ borderTop: '1px solid var(--border-color)' }}>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1.3fr 1fr 1fr 0.7fr',
                    padding: '8px 0',
                    fontSize: '0.72rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    color: 'var(--text-subtle)',
                    borderBottom: '1px solid var(--border-color)',
                  }}
                >
                  <span>Symbol</span>
                  <span>Sector</span>
                  <span>Posture</span>
                  <span style={{ textAlign: 'right' }}>Stop</span>
                </div>
                {activeRegime.rows.map((row) => (
                  <div
                    key={row.symbol}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '1.3fr 1fr 1fr 0.7fr',
                      padding: '10px 0',
                      fontSize: '0.84rem',
                      borderBottom: '1px solid var(--border-color)',
                      alignItems: 'center',
                    }}
                  >
                    <span className="tabular-nums" style={{ fontWeight: 600, color: 'var(--text-main)' }}>
                      {row.symbol}
                    </span>
                    <span style={{ color: 'var(--text-muted)' }}>{row.sector}</span>
                    <span style={{ color: 'var(--text-muted)' }}>{row.posture}</span>
                    <span className="tabular-nums" style={{ textAlign: 'right', color: 'var(--danger)', fontWeight: 500 }}>
                      -{row.stopLoss}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Workflow Ledger Section */}
        <section
          style={{
            borderTop: '1px solid var(--border-color)',
            maxWidth: '1200px',
            margin: '0 auto',
            padding: 'clamp(48px, 6vw, 72px) clamp(16px, 4vw, 32px)',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: 'clamp(28px, 5vw, 64px)',
            alignItems: 'start',
          }}
        >
          <div>
            <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text-subtle)', marginBottom: '12px' }}>
              Workflow
            </div>
            <h2
              style={{
                fontFamily: 'var(--font-serif)',
                fontWeight: 500,
                fontSize: 'clamp(1.6rem, 3vw, 2.2rem)',
                lineHeight: 1.2,
                letterSpacing: '-0.02em',
                marginBottom: '14px',
              }}
            >
              Structured like a real portfolio desk, without capital at risk.
            </h2>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.6, fontSize: '0.95rem', maxWidth: '400px' }}>
              Every action in TradeWise ties back to your household surplus, drawdown limits, and historical market conditions.
            </p>
          </div>

          <div>
            {WORKFLOW_STEPS.map((step, idx) => (
              <div
                key={step.num}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '44px 1fr',
                  gap: '16px',
                  padding: '20px 0',
                  borderTop: idx === 0 ? '1px solid var(--border-color)' : 'none',
                  borderBottom: '1px solid var(--border-color)',
                }}
              >
                <span className="tabular-nums" style={{ fontSize: '0.85rem', color: 'var(--accent-primary)', fontWeight: 600, paddingTop: '2px' }}>
                  {step.num}
                </span>
                <div>
                  <h3 style={{ fontSize: '1.02rem', fontWeight: 600, marginBottom: '6px', color: 'var(--text-main)' }}>
                    {step.title}
                  </h3>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: 1.6, margin: 0 }}>
                    {step.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Two-Column Capabilities */}
        <section
          style={{
            borderTop: '1px solid var(--border-color)',
            maxWidth: '1200px',
            margin: '0 auto',
            padding: 'clamp(48px, 6vw, 72px) clamp(16px, 4vw, 32px)',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '32px',
          }}
        >
          <div style={{ padding: '24px', background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '10px' }}>
            <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--accent-primary)', marginBottom: '10px', fontWeight: 600 }}>
              Simulation Engine
            </div>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 600, marginBottom: '10px' }}>
              Time Machine &amp; Automated Stop-Loss
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', lineHeight: 1.6, margin: 0 }}>
              Advance time at slow, fast, or hyper speeds, or jump directly to specific historical dates. Active stop-loss thresholds monitor holdings automatically as prices move.
            </p>
          </div>

          <div style={{ padding: '24px', background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '10px' }}>
            <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--success)', marginBottom: '10px', fontWeight: 600 }}>
              Education &amp; Review
            </div>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 600, marginBottom: '10px' }}>
              Stock Market Academy &amp; Post-Mortems
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', lineHeight: 1.6, margin: 0 }}>
              Work through guided modules on compounding, valuation, and market cycles, then evaluate every holding with deterministic risk and suitability scoring.
            </p>
          </div>
        </section>

        {/* Closing Band */}
        <section
          style={{
            borderTop: '1px solid var(--border-color)',
            maxWidth: '1200px',
            margin: '0 auto',
            padding: 'clamp(44px, 5vw, 64px) clamp(16px, 4vw, 32px)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '24px',
          }}
        >
          <div>
            <h2 style={{ fontFamily: 'var(--font-serif)', fontWeight: 500, fontSize: 'clamp(1.5rem, 3vw, 2rem)', marginBottom: '6px' }}>
              Ready to run your first historical portfolio?
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', margin: 0 }}>
              Set up your financial profile in two minutes and start trading on Nifty 50 history.
            </p>
          </div>
          <button
            onClick={() => navigate('/auth', { state: { isLogin: false } })}
            style={{
              padding: '12px 24px',
              background: 'var(--accent-primary)',
              color: 'var(--text-on-accent)',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer',
              fontWeight: 600,
              fontSize: '0.95rem',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            Create account <ArrowRight size={16} />
          </button>
        </section>
      </main>

      <footer style={{ borderTop: '1px solid var(--border-color)', padding: '20px clamp(16px, 4vw, 32px)', color: 'var(--text-subtle)', fontSize: '0.82rem' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
          <span>TradeWise · Historical Equity Simulation Platform</span>
          <span>Built for Fidelity Hackathon 2025</span>
        </div>
      </footer>
    </div>
  );
}
