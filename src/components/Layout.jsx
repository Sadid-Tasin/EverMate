import { useEffect, useRef, useState } from 'react';
import { NavLink, Link, Outlet, useLocation } from 'react-router-dom';
import {
  Home,
  Bell,
  Mic,
  Users,
  ShieldAlert,
  Settings,
  MessageCircle,
  BookOpen,
  LayoutGrid,
  Menu,
  X,
  Heart,
  Activity,
  Lightbulb,
  Search,
  Sparkles,
} from 'lucide-react';

const NAV = [
  { to: '/dashboard', label: 'Overview', sub: 'Your home dashboard', Icon: Home, group: 'MAIN' },
  { to: '/ask', label: 'Ask EverMate AI', sub: 'Screen & chat helper', Icon: MessageCircle, group: 'MAIN' },
  { to: '/voice', label: 'Voice assistant', sub: 'Speak naturally', Icon: Mic, group: 'MAIN' },
  { to: '/reminders', label: 'My reminders', sub: 'Medicines & tasks', Icon: Bell, group: 'MAIN' },

  { to: '/health', label: 'Health & vitals', sub: 'Checkup & wellness', Icon: Activity, group: 'CARE' },
  { to: '/findmate', label: 'FindMate AI', sub: 'Meet nearby friends', Icon: Search, group: 'CARE' },
  { to: '/family', label: 'Family connect', sub: '1-tap call & WhatsApp', Icon: Users, group: 'CARE' },
  { to: '/emergency', label: 'Emergency help', sub: 'Instant SOS alert', Icon: ShieldAlert, group: 'CARE', danger: true },

  { to: '/learning', label: 'Learning center', sub: 'Step-by-step practice', Icon: BookOpen, group: 'SUPPORT' },
  { to: '/smart-home', label: 'Smart Home', sub: 'Lights, AC & comfort', Icon: Lightbulb, group: 'SUPPORT' },
  { to: '/tools', label: 'Daily tools', sub: 'Magnifier & notes', Icon: LayoutGrid, group: 'SUPPORT' },
  { to: '/settings', label: 'Accessibility', sub: 'Text size & preferences', Icon: Settings, group: 'SUPPORT' },
];

const GROUPS = [
  { key: 'MAIN', title: 'DAILY ESSENTIALS', hint: 'Start here every day' },
  { key: 'CARE', title: 'CARE & COMMUNITY', hint: 'Health & social circle' },
  { key: 'SUPPORT', title: 'HOME & GUIDES', hint: 'Comfort & easy learning' },
];

const TITLES = Object.fromEntries(NAV.map((n) => [n.to, n.label]));

export default function Layout() {
  const [alert, setAlert] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const fired = useRef(new Set());
  const location = useLocation();

  useEffect(() => setMobileOpen(false), [location.pathname]);

  useEffect(() => {
    const t = setInterval(() => {
      let list = [];
      try {
        list = JSON.parse(localStorage.getItem('EverMate.reminders')) || [];
      } catch {
        /* ignore */
      }
      const now = Date.now();
      list.forEach((r) => {
        const key = r.id + r.date;
        const at = new Date(r.date + 'T' + r.time).getTime();
        if (r.done || fired.current.has(key) || at > now || now - at > 3600000) return;
        fired.current.add(key);
        setAlert(r);
        if ('Notification' in window && Notification.permission === 'granted') {
          new Notification('EverMate reminder', { body: r.title });
        }
      });
    }, 15000);
    return () => clearInterval(t);
  }, []);

  return (
      <div className="app-shell em-warm-shell">
        {mobileOpen && (
            <button
                className="mobile-scrim"
                aria-label="Close menu"
                onClick={() => setMobileOpen(false)}
            />
        )}

        {/* COMPLETELY NEW WALNUT-BRONZE & GOLDEN SAND SIDEBAR */}
        <aside className={'sidebar em-sidebar-v2' + (mobileOpen ? ' mobile-open' : '')}>
          <div className="em-sb-glow" aria-hidden="true" />

          {/* Top Brand Row with Real Logo */}
          <div className="brand-row em-sb-header">
            <Link to="/" className="brand em-sb-brand-link">
            <span className="em-sb-logo-ring">
              <img src="/images/logo.jpeg" alt="EverMate Logo" className="em-sb-logo-img" />
            </span>
              <span className="em-sb-brand-text">
              <strong className="em-sb-title">EverMate</strong>
              <small className="em-sb-tagline">Making Every Day Easier.</small>
            </span>
            </Link>
            <button
                className="icon-button close-menu"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                style={{ color: '#fce3b4' }}
            >
              <X />
            </button>
          </div>

          {/* Guided Space Card */}
          <div className="em-sb-welcome-box">
            <div className="em-sb-welcome-icon">
              <Sparkles size={16} />
            </div>
            <div>
              <div className="em-sb-welcome-title">Welcome back</div>
              <div className="em-sb-welcome-sub">Guided &amp; safe daily space</div>
            </div>
          </div>

          {/* Grouped Navigation with Visual Guide Tracks & Selection Animations */}
          <nav className="side-nav em-sb-scroll" aria-label="Main navigation">
            {GROUPS.map((grp) => (
                <div key={grp.key} className="em-sb-group">
                  <div className="em-sb-group-head">
                    <span className="em-sb-group-label">{grp.title}</span>
                    <span className="em-sb-group-hint">{grp.hint}</span>
                  </div>

                  <div className="em-sb-track">
                    {NAV.filter((n) => n.group === grp.key).map(({ to, label, sub, Icon, danger }) => (
                        <NavLink
                            key={to}
                            to={to}
                            className={({ isActive }) =>
                                `em-sb-link ${isActive ? 'is-active' : ''} ${danger ? 'is-danger' : ''}`
                            }
                        >
                          <span className="em-sb-active-bar" aria-hidden="true" />
                          <span className="em-sb-guide-dot" aria-hidden="true" />

                          <span className="em-sb-ico-wrap">
                      <Icon size={18} strokeWidth={2.2} aria-hidden />
                    </span>

                          <span className="em-sb-link-copy">
                      <span className="em-sb-link-title">{label}</span>
                      <span className="em-sb-link-sub">{sub}</span>
                    </span>
                        </NavLink>
                    ))}
                  </div>
                </div>
            ))}
          </nav>

          {/* Bottom Help Card */}
          <div className="em-sb-help-box">
            <div className="em-sb-help-top">
            <span className="em-sb-help-ico">
              <Heart size={16} />
            </span>
              <strong>Need gentle guidance?</strong>
            </div>
            <p>Tap below anytime if you feel unsure on any screen.</p>
            <Link to="/ask" className="em-sb-help-btn">
              Open Screen Guide <span>→</span>
            </Link>
          </div>
        </aside>

        {/* Main Workspace */}
        <main className="workspace em-workspace">
          <header className="topbar em-topbar">
            <button
                className="icon-button mobile-menu"
                onClick={() => setMobileOpen(true)}
                aria-label="Open menu"
            >
              <Menu />
            </button>
            <div className="breadcrumb">
              <span>EverMate</span>
              <span className="crumb-slash">/</span>
              <strong>{TITLES[location.pathname] || 'Your space'}</strong>
            </div>
            <div className="topbar-actions">
            <span className="calm-status em-calm-pill">
              <span /> Your space is ready
            </span>
              <Link to="/settings" className="top-avatar em-top-logo-btn" aria-label="Accessibility settings">
                <img src="/images/logo.jpeg" alt="EverMate" />
              </Link>
            </div>
          </header>

          <div className="page-content em-main" id="main">
            {alert && (
                <div className="reminder-alert" role="alert">
                  <Bell size={20} />
                  <span>
                <strong>Reminder:</strong> {alert.time} — {alert.title}
              </span>
                  <button className="alert-dismiss" onClick={() => setAlert(null)}>
                    Got it
                  </button>
                </div>
            )}
            <Outlet />
          </div>

          <footer className="workspace-footer em-footer">
            EverMate — Making Every Day Easier. <span>© 2026 EverMate</span>
          </footer>
        </main>

        {/* Mobile Bottom Nav */}
        <nav className="mobile-nav" aria-label="Mobile navigation">
          {NAV.filter((n) =>
              ['/dashboard', '/health', '/reminders', '/voice', '/family'].includes(n.to)
          ).map(({ to, label, Icon }) => (
              <NavLink key={to} to={to} className={({ isActive }) => (isActive ? 'active' : '')}>
                <Icon size={21} />
                <span>
              {label === 'Overview'
                  ? 'Home'
                  : label === 'Health & vitals'
                      ? 'Health'
                      : label.replace('My ', '')}
            </span>
              </NavLink>
          ))}
        </nav>
      </div>
  );
}