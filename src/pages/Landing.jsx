import { Navigate, Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import useAuthStore from '../store/useAuthStore';
import './Landing.css';

export default function Landing() {
  const { user, loading } = useAuthStore();
  if (!loading && user) return <Navigate to="/dashboard" replace />;
  return <div className="landing">
    <header className="landing-nav"><Link to="/" className="landing-brand">TradeWise<span> / Practice investing</span></Link><Link to="/auth" state={{ isLogin: true }}>Log in <ArrowRight size={16}/></Link></header>
    <main>
      <section className="landing-hero">
        <div><p className="landing-eyebrow">INDIAN MARKETS · 2005—2023</p><h1>Learn to invest.<br/><span>Without risking<br/>a rupee.</span></h1><p className="landing-intro">Make your first trade. Hold through a difficult year. See what you would do differently. Practice with virtual money and real historical stock prices.</p><Link className="landing-cta" to="/auth" state={{ isLogin: false }}>Start practicing <ArrowRight size={18}/></Link><p className="landing-note">Virtual capital. Real market history.</p></div>
        <div className="history-preview" aria-label="An introduction to the historical trading simulator">
          <div className="preview-top"><span>THE PRACTICE DESK</span><span>Historical simulation</span></div>
          <p className="preview-year">2008<span>A difficult year to hold.</span></p>
          <div className="market-story"><span>01 / THE DECISION</span><h2>When prices fall,<br/>what do you do?</h2><p>Buy, sell, or wait. Move through the market one day at a time and watch your decisions play out.</p></div>
          <div className="history-timeline"><span>2005</span><strong>2008</strong><span>2020</span><span>2023</span></div>
          <p className="preview-caption">Explore past market cycles in the simulator.</p>
        </div>
      </section>
      <section className="landing-method"><div><p className="landing-eyebrow">A PLACE TO MAKE MISTAKES</p><h2>Your first portfolio.<br/>Your next lesson.</h2></div><ol>
        <li><span>01</span><div><h3>Set your starting point</h3><p>Build a profile around your income, savings, and comfort with risk.</p></div></li>
        <li><span>02</span><div><h3>Put a decision to the test</h3><p>Explore 47 stocks, place a virtual trade, and advance the simulation to see what follows.</p></div></li>
        <li><span>03</span><div><h3>Understand the result</h3><p>Review your returns and sector exposure. Use portfolio feedback and Academy lessons to plan your next move.</p></div></li>
      </ol></section>
      <section className="landing-close"><h2>You don’t need to get<br/>your first trade right.</h2><Link className="landing-cta" to="/auth" state={{ isLogin: false }}>Build a practice portfolio <ArrowRight size={18}/></Link></section>
    </main><footer className="landing-footer"><strong>TradeWise</strong><span>A learning space for the Indian stock market.</span></footer>
  </div>;
}
