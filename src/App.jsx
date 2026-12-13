
import React, { useState } from 'react';

const features = [
  { icon: '🛡️', title: 'Smart Verification', desc: 'Protect your community with customizable verification challenges.' },
  { icon: '🔐', title: 'CAPTCHA Protection', desc: 'Challenge suspicious accounts before they gain access.' },
  { icon: '⚡', title: 'Anti-Raid Security', desc: 'Detect unusual joining activity and respond automatically.' },
  { icon: '📊', title: 'Live Analytics', desc: 'Monitor verification activity and community security.' }
];

export default function App() {
  const [page, setPage] = useState('home');

  return (
    <div className="app">
      <nav className="navbar">
        <button className="brand" onClick={() => setPage('home')}>
          <span className="brand-icon">✦</span> AUTHIFY
        </button>
        <div className="nav-links">
          <button onClick={() => setPage('home')}>Home</button>
          <button onClick={() => setPage('features')}>Features</button>
          <button onClick={() => setPage('dashboard')}>Dashboard</button>
          <a href="#support">Support</a>
        </div>
        <button className="login" onClick={() => alert('Discord login will be connected next!')}>
          Login with Discord
        </button>
      </nav>

      <main>
        {page === 'home' && (
          <>
            <section className="hero">
              <div className="pill"><span /> ADVANCED DISCORD PROTECTION</div>
              <h1>SECURITY STARTS<br />WITH <span>AUTHIFY.</span></h1>
              <p>Advanced verification and intelligent community protection. Keep bots, raids and suspicious accounts out of your Discord server.</p>
              <div className="hero-buttons">
                <button className="primary" onClick={() => setPage('features')}>Explore features ↗</button>
                <button className="secondary" onClick={() => setPage('dashboard')}>Open dashboard</button>
              </div>
              <div className="stats">
                <div><strong>24/7</strong><small>Protection concept</small></div>
                <div><strong>CAPTCHA</strong><small>Verification system</small></div>
                <div><strong>∞</strong><small>Server-ready design</small></div>
              </div>
            </section>
            <section className="features">
              <div className="section-heading">
                <span>BUILT FOR COMMUNITIES</span>
                <h2>Protection without compromise.</h2>
              </div>
              <div className="feature-grid">
                {features.map((feature) => (
                  <article className="feature-card" key={feature.title}>
                    <div className="feature-icon">{feature.icon}</div>
                    <h3>{feature.title}</h3>
                    <p>{feature.desc}</p>
                  </article>
                ))}
              </div>
            </section>
          </>
        )}

        {page === 'features' && (
          <section className="dashboard-page">
            <span className="eyebrow">AUTHIFY SECURITY</span>
            <h1>Powerful protection.<br /><span>One platform.</span></h1>
            <div className="feature-grid">
              {features.map(f => <article className="feature-card" key={f.title}>
                <div className="feature-icon">{f.icon}</div><h3>{f.title}</h3><p>{f.desc}</p>
              </article>)}
            </div>
          </section>
        )}

        {page === 'dashboard' && (
          <section className="dashboard-page">
            <span className="eyebrow">CONTROL CENTER</span>
            <h1>Your community.<br /><span>Your protection.</span></h1>
            <div className="dashboard-card">
              <div className="dashboard-top"><div className="server-icon">A</div>
                <div><h3>AUTHIFY Dashboard</h3><p>Demo dashboard preview</p></div>
                <span className="status">● READY</span>
              </div>
              <div className="dashboard-stats">
                <div><small>Verification status</small><strong>Not configured</strong></div>
                <div><small>CAPTCHA</small><strong>Not configured</strong></div>
                <div><small>Anti-raid</small><strong>Not configured</strong></div>
              </div>
              <p className="notice">Connect Discord authentication to manage your own servers. This is currently a visual preview, not a live control panel.</p>
              <button className="primary" onClick={() => alert('Discord OAuth2 integration is our next development step.')}>Connect Discord</button>
            </div>
          </section>
        )}
      </main>

      <footer id="support">
        <strong>✦ AUTHIFY</strong>
        <span>Advanced Discord verification.</span>
        <small>© 2026 AUTHIFY. All rights reserved.</small>
      </footer>
    </div>
  );
}
