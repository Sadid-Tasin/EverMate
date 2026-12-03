import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, HeartHandshake, ShieldCheck, Sparkles, PhoneCall, Mic } from 'lucide-react';

export default function Landing() {
  const navigate = useNavigate();

  return (
      <div
          style={{
            minHeight: '100vh',
            position: 'relative',
            overflow: 'hidden',
            background: 'linear-gradient(135deg, #fdf8ef 0%, #f7ead6 55%, #f3dfc1 100%)',
            color: '#2e1d12',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
      >
        {/* Right-Side Image Only (Not Full Page) with Smooth Left Dissolve into Text Area */}
        <div
            style={{
              position: 'absolute',
              top: 0,
              right: 0,
              bottom: 0,
              width: '56%',
              zIndex: 0,
              pointerEvents: 'none',
              WebkitMaskImage:
                  'linear-gradient(to right, transparent 0%, rgba(0, 0, 0, 0.25) 14%, rgba(0, 0, 0, 0.85) 34%, #000 55%)',
              maskImage:
                  'linear-gradient(to right, transparent 0%, rgba(0, 0, 0, 0.25) 14%, rgba(0, 0, 0, 0.85) 34%, #000 55%)',
            }}
        >
          <img
              src="/images/senior-woman.jpg"
              alt="Senior smiling on phone"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: '62% 20%',
                filter: 'sepia(10%) saturate(108%) brightness(1.01)',
              }}
          />
          {/* Extra Warm Golden-Cream Feather Overlay on Left Edge */}
          <div
              style={{
                position: 'absolute',
                inset: 0,
                background:
                    'linear-gradient(90deg, #f9eedc 0%, rgba(249, 238, 220, 0.72) 22%, rgba(249, 238, 220, 0.12) 52%, rgba(46, 29, 18, 0.14) 100%)',
              }}
          />
        </div>

        {/* Top Navbar */}
        <header
            style={{
              position: 'relative',
              zIndex: 10,
              maxWidth: '1320px',
              width: '100%',
              margin: '0 auto',
              padding: '22px 32px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <img
                src="/images/logo.jpeg"
                alt="EverMate Logo"
                style={{
                  width: '54px',
                  height: '54px',
                  borderRadius: '15px',
                  objectFit: 'cover',
                  border: '2px solid #d4a359',
                  boxShadow: '0 6px 18px rgba(139, 98, 57, 0.18)',
                }}
            />
            <div>
              <div className="em-serif" style={{ fontSize: '1.6rem', fontWeight: 700, color: '#3b2618' }}>
                EverMate
              </div>
              <div style={{ fontSize: '0.82rem', color: '#7a5c43', fontWeight: 600 }}>
                Making Every Day Easier.
              </div>
            </div>
          </div>

          <button type="button" className="em-btn-primary" onClick={() => navigate('/dashboard')}>
            Enter EverMate <ArrowRight size={19} />
          </button>
        </header>

        {/* Center Hero Content (Left Aligned, Smoothly Merging into Right Image) */}
        <main
            className="em-animate-up"
            style={{
              position: 'relative',
              zIndex: 10,
              maxWidth: '1320px',
              width: '100%',
              margin: '0 auto',
              padding: '32px 32px',
            }}
        >
          <div style={{ maxWidth: '580px' }}>
            <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  background: 'rgba(255, 253, 249, 0.92)',
                  border: '1px solid rgba(201, 148, 62, 0.35)',
                  padding: '8px 16px',
                  borderRadius: '999px',
                  color: '#8c5d22',
                  fontWeight: 700,
                  fontSize: '0.88rem',
                  marginBottom: '18px',
                  boxShadow: '0 4px 14px rgba(139, 98, 57, 0.08)',
                }}
            >
              <Sparkles size={15} color="#c9943e" /> Warm, Safe &amp; Senior-Friendly AI
            </div>

            <h1
                className="em-serif"
                style={{
                  fontSize: 'clamp(2.8rem, 5vw, 4.3rem)',
                  lineHeight: 1.07,
                  margin: '0 0 16px',
                  color: '#2e1d12',
                }}
            >
              EverMate
              <span style={{ display: 'block', color: '#b87d28', fontSize: '0.68em', marginTop: '8px' }}>
              Making Every Day Easier.
            </span>
            </h1>

            <p
                style={{
                  fontSize: '1.18rem',
                  lineHeight: 1.65,
                  color: '#4e3b2c',
                  margin: '0 0 30px',
                  maxWidth: '510px',
                }}
            >
              An AI-powered companion helping senior citizens live easier, safer, and more
              independent lives.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', alignItems: 'center' }}>
              <button type="button" className="em-btn-primary" onClick={() => navigate('/dashboard')}>
                Start Your Day <ArrowRight size={20} />
              </button>

              <button
                  type="button"
                  onClick={() => navigate('/voice')}
                  style={{
                    background: 'rgba(255, 253, 249, 0.9)',
                    color: '#3b2618',
                    border: '1.5px solid rgba(184, 125, 40, 0.45)',
                    borderRadius: '16px',
                    padding: '15px 24px',
                    fontSize: '1.02rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '9px',
                  }}
              >
                <Mic size={19} color="#b87d28" /> Talk to AI
              </button>
            </div>
          </div>
        </main>

        {/* Bottom Trust & Feature Strip */}
        <footer
            style={{
              position: 'relative',
              zIndex: 10,
              maxWidth: '1320px',
              width: '100%',
              margin: '0 auto',
              padding: '16px 32px 30px',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '20px',
            }}
        >
          <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
            {[
              { icon: HeartHandshake, label: 'Friendly AI Voice' },
              { icon: ShieldCheck, label: 'Daily Health Care' },
              { icon: PhoneCall, label: '1-Tap Family SOS' },
            ].map((item) => {
              const Icon = item.icon;
              return (
                  <div
                      key={item.label}
                      onClick={() => navigate('/dashboard')}
                      style={{
                        background: 'rgba(255, 253, 249, 0.88)',
                        backdropFilter: 'blur(8px)',
                        border: '1px solid rgba(201, 148, 62, 0.3)',
                        borderRadius: '14px',
                        padding: '11px 16px',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '10px',
                        cursor: 'pointer',
                        boxShadow: '0 6px 16px rgba(110, 79, 58, 0.08)',
                      }}
                  >
                    <Icon size={19} color="#b87d28" />
                    <span style={{ fontWeight: 700, fontSize: '0.92rem', color: '#3b2618' }}>
                  {item.label}
                </span>
                  </div>
              );
            })}
          </div>
        </footer>
      </div>
  );
}