import React from 'react';
import FloatingVoiceOrb from './FloatingVoiceOrb';

export default function PageShell({ title, subtitle, icon: Icon, accent = '#b5792b', rightAction, children }) {
    return (
        <div className="em-animate-up">
            {/* Unified Senior-Friendly Page Header */}
            <div
                className="em-card"
                style={{
                    marginBottom: '24px',
                    background: 'linear-gradient(135deg, #fffdf9 0%, #f7ebd7 100%)',
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '16px',
                }}
            >
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    {Icon && (
                        <div
                            style={{
                                width: '56px',
                                height: '56px',
                                borderRadius: '18px',
                                background: '#fff6e6',
                                border: '1px solid rgba(201, 148, 62, 0.35)',
                                color: accent,
                                display: 'grid',
                                placeItems: 'center',
                            }}
                        >
                            <Icon size={28} />
                        </div>
                    )}
                    <div>
                        <h1 className="em-serif" style={{ margin: 0, fontSize: '1.85rem', color: '#2e1d12' }}>
                            {title}
                        </h1>
                        {subtitle && (
                            <p style={{ margin: '4px 0 0', color: '#6b5849', fontSize: '1rem' }}>
                                {subtitle}
                            </p>
                        )}
                    </div>
                </div>
                {rightAction && <div>{rightAction}</div>}
            </div>

            {/* Page Body */}
            <div style={{ display: 'grid', gap: '18px' }}>{children}</div>

            {/* Corner Voice Orb stays accessible on inner pages too */}
            <FloatingVoiceOrb />
        </div>
    );
}