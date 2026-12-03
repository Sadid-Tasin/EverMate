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
          padding: 30px 6vw 38px;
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
              rgba(251, 244, 232, 0.88) 57%,
              rgba(251, 244, 232, 0.25) 76%,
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
          min-height: calc(100vh - 68px);
        }

        /* Header (Left brand only) */
        .em-landing-header {
          display: flex;
          align-items: center;
          justify-content: flex-start;
        }

        .em-brand-lockup {
          display: inline-flex;
          align-items: center;
          gap: 14px;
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
          padding: 22px 0;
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
          margin-bottom: 20px;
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
          margin: 0 0 16px;
        }

        .em-hero-desc {
          font-size: 1.12rem;
          line-height: 1.6;
          color: #4a3321;
          margin: 0 0 28px;
          max-width: 500px;
        }

        /* Main Action Buttons */
        .em-hero-actions {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 18px;
        }

        /* Wrapper with dedicated golden backlight aura behind Start Your Day */
        .em-start-day-wrapper {
          position: relative;
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }

        @keyframes backGoldenPulse {
          0%, 100% {
            opacity: 0.72;
            transform: scale(0.96);
          }
          50% {
            opacity: 1;
            transform: scale(1.1);
          }
        }

        .em-start-day-wrapper::before {
          content: '';
          position: absolute;
          inset: -12px -18px;
          border-radius: 28px;
          background: radial-gradient(
            circle,
            rgba(242, 180, 72, 0.75) 0%,
            rgba(224, 152, 42, 0.38) 52%,
            rgba(224, 152, 42, 0) 78%
          );
          filter: blur(12px);
          z-index: 0;
          pointer-events: none;
          animation: backGoldenPulse 2.8s ease-in-out infinite;
        }

        @keyframes startDayVerticalBob {
          0%, 100% {
            transform: translateY(0px);
            box-shadow:
              0 0 20px rgba(235, 172, 66, 0.65),
              0 8px 22px rgba(166, 102, 18, 0.32);
          }
          50% {
            transform: translateY(-6px);
            box-shadow:
              0 0 30px rgba(245, 184, 76, 0.9),
              0 14px 28px rgba(166, 102, 18, 0.38);
          }
        }

        .em-btn-start-day {
          position: relative;
          z-index: 1;
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 16px 32px;
          border-radius: 18px;
          border: 1.5px solid #ffe6a3;
          background: linear-gradient(135deg, #fae094 0%, #eeb549 50%, #dc9b28 100%);
          color: #291507;
          font-size: 1.08rem;
          font-weight: 800;
          letter-spacing: 0.01em;
          cursor: pointer;
          box-shadow:
            inset 0 2px 2px rgba(255, 252, 235, 0.85),
            0 0 26px rgba(246, 188, 74, 0.78),
            0 10px 24px rgba(186, 122, 24, 0.32);
          animation: startDayVerticalBob 2.8s ease-in-out infinite;
          transition: filter 0.2s ease, transform 0.2s ease;
        }

        .em-btn-start-day:hover {
          filter: brightness(1.05);
        }

        .em-btn-talk-ai {
          position: relative;
          z-index: 1;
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
            0 0 18px rgba(224, 163, 72, 0.28),
            0 6px 16px rgba(120, 76, 22, 0.08);
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }

        .em-btn-talk-ai:hover {
          transform: translateY(-2px);
          box-shadow:
            0 0 24px rgba(224, 163, 72, 0.46),
            0 8px 20px rgba(120, 76, 22, 0.12);
        }

        /* Bottom 3 Circular Nodes with Connecting Golden Line & Flowing Light */
        .em-nodes-track {
          position: relative;
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          width: 100%;
          max-width: 660px;
          margin-top: 12px;
        }

        /* Horizontal Golden Track Line aligned with circle centers */
        .em-nodes-line {
          position: absolute;
          top: 41px;
          left: 84px;
          right: 84px;
          height: 2.5px;
          background: rgba(212, 152, 56, 0.45);
          box-shadow: 0 0 10px rgba(228, 168, 68, 0.45);
          border-radius: 999px;
          overflow: hidden;
          z-index: 0;
          pointer-events: none;
        }

        @keyframes goldenLightFlow {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(350%);
          }
        }

        /* Glowing light beam flowing continuously along the line */
        .em-nodes-line::after {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 34%;
          height: 100%;
          background: linear-gradient(
            90deg,
            rgba(255, 226, 150, 0) 0%,
            #ffd479 50%,
            #fff7dc 80%,
            rgba(255, 226, 150, 0) 100%
          );
          box-shadow:
            0 0 12px #ffcf6e,
            0 0 22px #e59e2c;
          border-radius: 999px;
          animation: goldenLightFlow 2.9s linear infinite;
        }

        /* Midpoint glowing dots on the connecting line */
        .em-line-dot {
          position: absolute;
          top: 41px;
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background: #e5a132;
          border: 2px solid #fff6e0;
          transform: translate(-50%, -50%);
          box-shadow:
            0 0 10px rgba(235, 172, 64, 0.95),
            0 0 18px rgba(218, 152, 46, 0.65);
          z-index: 1;
          pointer-events: none;
        }

        .em-line-dot.dot-1 {
          left: 33.33%;
        }

        .em-line-dot.dot-2 {
          left: 66.66%;
        }

        /* Individual Circular Step Node */
        .em-node-btn {
          position: relative;
          z-index: 2;
          display: flex;
          flex-direction: column;
          align-items: center;
          width: 168px;
          background: transparent;
          border: none;
          padding: 0;
          cursor: pointer;
          text-align: center;
        }

        .em-node-circle-wrap {
          position: relative;
          width: 82px;
          height: 82px;
          margin-bottom: 16px;
        }

        .em-node-circle {
          width: 82px;
          height: 82px;
          border-radius: 50%;
          background: rgba(255, 251, 243, 0.92);
          backdrop-filter: blur(6px);
          border: 2px solid rgba(214, 156, 62, 0.68);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #5c3b1c;
          box-shadow:
            0 0 20px rgba(226, 166, 68, 0.34),
            inset 0 0 14px rgba(235, 184, 96, 0.22);
          transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
        }

        .em-node-btn:hover .em-node-circle {
          transform: translateY(-3px) scale(1.04);
          border-color: #d4922a;
          box-shadow:
            0 0 28px rgba(238, 176, 72, 0.65),
            inset 0 0 18px rgba(235, 184, 96, 0.32);
        }

        /* Number badge overlapping bottom of each circle */
        .em-node-badge {
          position: absolute;
          bottom: -10px;
          left: 50%;
          transform: translateX(-50%);
          width: 26px;
          height: 26px;
          border-radius: 50%;
          background: linear-gradient(135deg, #f3be63 0%, #cf8922 100%);
          color: #2b180c;
          font-size: 0.82rem;
          font-weight: 800;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 2px solid #fff9ee;
          box-shadow: 0 3px 10px rgba(176, 112, 20, 0.35);
        }

        .em-node-label {
          font-size: 0.96rem;
          font-weight: 800;
          color: #2d1b0e;
          line-height: 1.25;
        }

        @media (max-width: 768px) {
          .em-landing-bg {
            background-image:
              linear-gradient(
                180deg,
                rgba(251, 244, 232, 0.95) 0%,
                rgba(251, 244, 232, 0.92) 65%,
                rgba(251, 244, 232, 0.8) 100%
              ),
              url('/images/senior-woman.jpg');
            background-position: center bottom;
          }
          .em-nodes-track {
            max-width: 100%;
          }
          .em-node-btn {
            width: 106px;
          }
          .em-node-circle-wrap,
          .em-node-circle {
            width: 68px;
            height: 68px;
          }
          .em-nodes-line,
          .em-line-dot {
            top: 34px;
          }
          .em-nodes-line {
            left: 53px;
            right: 53px;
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
                        <div className="em-start-day-wrapper">
                            <button
                                type="button"
                                className="em-btn-start-day"
                                onClick={() => navigate('/dashboard')}
                            >
                                <span>Start Your Day</span>
                                <ArrowRight size={20} />
                            </button>
                        </div>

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

                {/* Bottom 3 Circular Nodes Connected by Flowing Golden Line */}
                <footer className="em-nodes-track" aria-label="Core Features">
                    <div className="em-nodes-line" aria-hidden="true" />
                    <span className="em-line-dot dot-1" aria-hidden="true" />
                    <span className="em-line-dot dot-2" aria-hidden="true" />

                    <button
                        type="button"
                        className="em-node-btn"
                        onClick={() => navigate('/voice')}
                    >
                        <div className="em-node-circle-wrap">
                            <div className="em-node-circle">
                                <HeartHandshake size={30} strokeWidth={1.9} />
                            </div>
                            <span className="em-node-badge">1</span>
                        </div>
                        <span className="em-node-label">Friendly AI Voice</span>
                    </button>

                    <button
                        type="button"
                        className="em-node-btn"
                        onClick={() => navigate('/health')}
                    >
                        <div className="em-node-circle-wrap">
                            <div className="em-node-circle">
                                <ShieldCheck size={30} strokeWidth={1.9} />
                            </div>
                            <span className="em-node-badge">2</span>
                        </div>
                        <span className="em-node-label">Daily Health Care</span>
                    </button>

                    <button
                        type="button"
                        className="em-node-btn"
                        onClick={() => navigate('/emergency')}
                    >
                        <div className="em-node-circle-wrap">
                            <div className="em-node-circle">
                                <PhoneCall size={29} strokeWidth={1.9} />
                            </div>
                            <span className="em-node-badge">3</span>
                        </div>
                        <span className="em-node-label">1-Tap Family SOS</span>
                    </button>
                </footer>
            </div>
        </div>
    );
}