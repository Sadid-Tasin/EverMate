import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mic, MicOff, X, Sparkles, ArrowUpRight } from 'lucide-react';

export default function FloatingVoiceOrb({ onVoiceTrigger }) {
    const navigate = useNavigate();
    const [open, setOpen] = useState(false);
    const [listening, setListening] = useState(false);

    const toggleListen = () => {
        setListening((prev) => !prev);
        if (onVoiceTrigger) onVoiceTrigger(!listening);
    };

    return (
        <div className="em-voice-orb-wrap">
            {open && (
                <div className="em-voice-popup">
                    <div
                        style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            marginBottom: '10px',
                        }}
                    >
                        <div
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '8px',
                                fontWeight: 800,
                                color: '#4a3222',
                            }}
                        >
                            <Sparkles size={18} color="#c9943e" /> EverMate Voice
                        </div>
                        <button
                            type="button"
                            onClick={() => setOpen(false)}
                            style={{
                                border: 'none',
                                background: '#f4eadb',
                                borderRadius: '50%',
                                width: '30px',
                                height: '30px',
                                cursor: 'pointer',
                                display: 'grid',
                                placeItems: 'center',
                            }}
                        >
                            <X size={16} color="#4a3222" />
                        </button>
                    </div>

                    <p style={{ fontSize: '0.94rem', color: '#6b5849', margin: '0 0 14px', lineHeight: 1.5 }}>
                        {listening
                            ? 'Listening carefully... Ask about reminders, health, or call family.'
                            : 'Tap below to talk anytime, or open the full Voice Companion screen.'}
                    </p>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <button
                            type="button"
                            className="em-btn-primary"
                            onClick={toggleListen}
                            style={{ width: '100%', justifyContent: 'center' }}
                        >
                            {listening ? <MicOff size={18} /> : <Mic size={18} />}
                            {listening ? 'Stop Listening' : 'Quick Talk'}
                        </button>

                        <button
                            type="button"
                            onClick={() => {
                                setOpen(false);
                                navigate('/voice');
                            }}
                            style={{
                                width: '100%',
                                padding: '10px 14px',
                                borderRadius: '14px',
                                border: '1.5px solid rgba(181, 121, 43, 0.35)',
                                background: '#fffdf9',
                                color: '#4a3222',
                                fontWeight: 700,
                                fontSize: '0.92rem',
                                cursor: 'pointer',
                                display: 'inline-flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '6px',
                            }}
                        >
                            Open Full Voice Page <ArrowUpRight size={16} />
                        </button>
                    </div>
                </div>
            )}

            <button
                type="button"
                className="em-voice-orb-btn"
                onClick={() => setOpen((prev) => !prev)}
                title="Talk to EverMate"
                aria-label="Talk to EverMate AI Companion"
            >
                <span className="em-voice-orb-halo" />
                <Mic size={30} strokeWidth={2.3} />
            </button>
        </div>
    );
}