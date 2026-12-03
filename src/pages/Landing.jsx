import { useNavigate } from 'react-router-dom';
import {
    ArrowRight,
    Mic,
    Sparkles,
    HeartHandshake,
    ShieldCheck,
    PhoneCall,
} from 'lucide-react';

export default function Landing() {
    const navigate = useNavigate();

    return (
        <div className="em-landing-wrap">
            <style>{`
        .em-landing-wrap {
          position: relative;
          min-height: 100vh;
          width: 100%;
          overflow: hidden;
          background: #fbf4e8;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 32px 6vw 42px;
        }

        /* Background senior woman photo with warm almond-latte fade on left */
        .em-landing-bg {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(
              90deg,
              #fbf4e8 0%,
              #fbf4e8 42%,
              rgba(251, 244, 232, 0.86) 56%,
              rgba(251, 244, 232, 0.25) 75%,
              rgba(251, 244, 232, 0.05) 100%
            ),
            url('/images/senior-woman.jpg');
          background-size: cover;
          background-position: right center;
          background-repeat: no-repeat;
          z-index: 0;
        }

        .em-landing-inner {
          position: relative;
          z-index: 1;
          max-width: 1240px;
          width: 100%;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          min-height: calc(100vh - 74px);
        }

        /* Header (Left brand only, right button removed) */
        .em-landing-header {
          display: flex;
          align-items: center;
          justify-content: flex-start;
        }

        .em-brand-lockup {
          display: inline-flex;
          align-items: center;
          gap: 14px;
          text-decoration: none;
        }

        .em-brand-logo {
          width: 52px;
          height: 52px;
          border-radius: 16px;
          object-fit: cover;
          border: 2px solid rgba(201, 146, 58, 0.55);
          box-shadow: 0 6px 18px rgba(196, 138, 44, 0.22);
        }

        .em-brand-title {
          font-family: Georgia, 'Times New Roman', serif;
          font-size: 1.55rem;
          font-weight: 800;
          color: #2c1a0e;
          line-height: 1.1;
        }

        .em-brand-sub {
          font-size: 0.85rem;
          color: #7c5c3e;
          font-weight: 500;
          margin-top: 2px;
        }

        /* Hero Content */
        .em-hero-content {
          max-width: 570px;
          margin: auto 0;
          padding: 28px 0;
        }

        .em-hero-pill {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(255, 252, 245, 0.94);
          border: 1.5px solid rgba(212, 155, 62, 0.45);
          color: #6c4619;
          padding: 8px 18px;
          border-radius: 999px;
          font-size: 0.9rem;
          font-weight: 700;
          margin-bottom: 22px;
          box-shadow:
            0 0 18px rgba(224, 163, 72, 0.24),
            0 4px 12px rgba(168, 104, 20, 0.08);
        }

        .em-hero-h1 {
          font-family: Georgia, 'Times New Roman', serif;
          font-size: clamp(2.8rem, 4.6vw, 4.1rem);
          font-weight: 800;
          color: #2b180c;
          line-height: 1.06;
          margin: 0 0 8px;
          letter-spacing: -0.02em;
        }

        .em-hero-h2 {
          font-family: Georgia, 'Times New Roman', serif;
          font-size: clamp(1.85rem, 3vw, 2.55rem);
          font-weight: 800;
          color: #b87b1e;
          line-height: 1.15;
          margin: 0 0 18px;
        }

        .em-hero-desc {
          font-size: 1.12rem;
          line-height: 1.6;
          color: #4a3321;
          margin: 0 0 30px;
          max-width: 500px;
        }

        /* Main Action Buttons */
        .em-hero-actions {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 16px;
        }

        @keyframes startDayFloatAndGlow {
          0%, 100% {
            transform: translateY(0px) scale(1);
            box-shadow:
              0 0 22px rgba(226, 164, 64, 0.58),
              0 0 42px rgba(214, 146, 42, 0.28),
              0 10px 24px rgba(166, 102, 18, 0.32);
          }
          50% {
            transform: translateY(-4px) scale(1.018);
            box-shadow:
              0 0 30px rgba(235, 174, 72, 0.82),
              0 0 54px rgba(214, 146, 42, 0.42),
              0 14px 28px rgba(166, 102, 18, 0.38);
          }
        }

        .em-btn-start-day {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 16px 30px;
          border-radius: 18px;
          border: 1.5px solid #f0be6b;
          background: linear-gradient(135deg, #d89b3c 0%, #b37218 100%);
          color: #fffdf9;
          font-size: 1.08rem;
          font-weight: 700;
          cursor: pointer;
          animation: startDayFloatAndGlow 3.2s ease-in-out infinite;
          transition: filter 0.2s ease;
        }

        .em-btn-start-day:hover {
          filter: brightness(1.06);
        }

        .em-btn-talk-ai {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 16px 26px;
          border-radius: 18px;
          border: 1.5px solid rgba(212, 155, 62, 0.48);
          background: rgba(255, 253, 249, 0.96);
          color: #2e1b0f;
          font-size: 1.05rem;
          font-weight: 700;
          cursor: pointer;
          box-shadow:
            0 0 18px rgba(224, 163, 72, 0.26),
            0 6px 16px rgba(120, 76, 22, 0.08);
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }

        .em-btn-talk-ai:hover {
          transform: translateY(-2px);
          box-shadow:
            0 0 24px rgba(224, 163, 72, 0.42),
            0 8px 20px rgba(120, 76, 22, 0.12);
        }

        /* Bottom 3 Connected Feature Pills with Glowing Golden Line */
        .em-connected-bar {
          position: relative;
          display: inline-flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 28px;
          width: fit-content;
          padding: 6px 0;
        }

        .em-golden-connector-line {
          position: absolute;
          left: 24px;
          right: 24px;
          top: 50%;
          height: 2.5px;
          transform: translateY(-50%);
          background: linear-gradient(
            90deg,
            rgba(218, 158, 60, 0.35) 0%,
            rgba(232, 172, 70, 0.95) 50%,
            rgba(218, 158, 60, 0.35) 100%
          );
          box-shadow:
            0 0 10px rgba(232, 172, 70, 0.85),
            0 0 20px rgba(218, 158, 60, 0.5);
          border-radius: 999px;
          z-index: 0;
          pointer-events: none;
        }

        .em-feature-pill {
          position: relative;
          z-index: 1;
          display: inline-flex;
          align-items: center;
          gap: 9px;
          padding: 12px 20px;
          border-radius: 16px;
          border: 1.5px solid rgba(214, 156, 62, 0.52);
          background: #fffdf8;
          color: #2d1b0e;
          font-size: 0.95rem;
          font-weight: 700;
          cursor: pointer;
          box-shadow:
            0 0 16px rgba(224, 163, 72, 0.28),
            0 5px 14px rgba(120, 76, 22, 0.08);
          transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
        }

        .em-feature-pill:hover {
          transform: translateY(-2px);
          border-color: #d69836;
          box-shadow:
            0 0 24px rgba(232, 172, 70, 0.48),
            0 8px 18px rgba(120, 76, 22, 0.14);
        }

        @media (max-width: 768px) {
          .em-landing-bg {
            background-image:
              linear-gradient(
                180deg,
                rgba(251, 244, 232, 0.94) 0%,
                rgba(251, 244, 232, 0.92) 65%,
                rgba(251, 244, 232, 0.78) 100%
              ),
              url('/images/senior-woman.jpg');
            background-position: center bottom;
          }
          .em-connected-bar {
            gap: 14px;
          }
          .em-golden-connector-line {
            display: none;
          }
        }
      `}</style>

            <div className="em-landing-bg" aria-hidden="true" />

            <div className="em-landing-inner">
                {/* Top Left Brand Only */}
                <header className="em-landing-header">
                    <div className="em-brand-lockup">
                        <img
                            src="/images/logo.jpeg"
                            alt="EverMate Logo"
                            className="em-brand-logo"
                        />
                        <div>
                            <div className="em-brand-title">EverMate</div>
                            <div className="em-brand-sub">Making Every Day Easier.</div>
                        </div>
                    </div>
                </header>

                {/* Left Hero Section */}
                <main className="em-hero-content">
                    <div className="em-hero-pill">
                        <Sparkles size={16} color="#c48322" />
                        <span>Warm, Safe &amp; Senior-Friendly AI</span>
                    </div>

                    <h1 className="em-hero-h1">EverMate</h1>
                    <h2 className="em-hero-h2">Making Every Day Easier.</h2>

                    <p className="em-hero-desc">
                        An AI-powered companion helping senior citizens live easier, safer, and more
                        independent lives.
                    </p>

                    <div className="em-hero-actions">
                        <button
                            type="button"
                            className="em-btn-start-day"
                            onClick={() => navigate('/dashboard')}
                        >
                            <span>Start Your Day</span>
                            <ArrowRight size={20} />
                        </button>

                        <button
                            type="button"
                            className="em-btn-talk-ai"
                            onClick={() => navigate('/voice')}
                        >
                            <Mic size={19} color="#b87b1e" />
                            <span>Talk to AI</span>
                        </button>
                    </div>
                </main>

                {/* Bottom 3 Pills Connected by Glowing Golden Line */}
                <footer className="em-connected-bar" aria-label="Core Features">
                    <div className="em-golden-connector-line" aria-hidden="true" />

                    <button
                        type="button"
                        className="em-feature-pill"
                        onClick={() => navigate('/voice')}
                    >
                        <HeartHandshake size={18} color="#b87b1e" />
                        <span>Friendly AI Voice</span>
                    </button>

                    <button
                        type="button"
                        className="em-feature-pill"
                        onClick={() => navigate('/health')}
                    >
                        <ShieldCheck size={18} color="#b87b1e" />
                        <span>Daily Health Care</span>
                    </button>

                    <button
                        type="button"
                        className="em-feature-pill"
                        onClick={() => navigate('/emergency')}
                    >
                        <PhoneCall size={18} color="#b87b1e" />
                        <span>1-Tap Family SOS</span>
                    </button>
                </footer>
            </div>
        </div>
    );
}