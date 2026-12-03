import { useState, useEffect } from 'react';
import {
    Type,
    Eye,
    Volume2,
    Sparkles,
    RotateCcw,
    CheckCircle2,
    SunMedium,
    MousePointerClick,
    Wand2,
} from 'lucide-react';

const TEXT_SIZES = [
    { id: 'normal', label: 'Standard', scale: '100%', desc: 'Balanced everyday reading' },
    { id: 'large', label: 'Large', scale: '112%', desc: 'Easier on the eyes' },
    { id: 'xlarge', label: 'Extra Large', scale: '122%', desc: 'Maximum clarity & comfort' },
];

const COMFORT_PRESETS = [
    {
        id: 'everyday',
        emoji: '☀️',
        title: 'Everyday Warm Comfort',
        desc: 'Balanced size, gentle animations, natural voice speed.',
        values: { textSize: 'normal', highContrast: false, reduceMotion: false, voiceRate: 0.95, largeButtons: true },
    },
    {
        id: 'clarity',
        emoji: '👓',
        title: 'Maximum Reading Clarity',
        desc: 'Extra-large letters, high-contrast borders, calm still screen.',
        values: { textSize: 'xlarge', highContrast: true, reduceMotion: true, voiceRate: 0.85, largeButtons: true },
    },
    {
        id: 'evening',
        emoji: '🌙',
        title: 'Evening Relaxed Mode',
        desc: 'Large text, slower soothing voice, reduced screen motion.',
        values: { textSize: 'large', highContrast: false, reduceMotion: true, voiceRate: 0.8, largeButtons: true },
    },
];

export default function Settings() {
    const [prefs, setPrefs] = useState(() => {
        try {
            return (
                JSON.parse(localStorage.getItem('EverMate.accessibility')) || {
                    textSize: 'normal',
                    highContrast: false,
                    reduceMotion: false,
                    voiceRate: 0.95,
                    largeButtons: true,
                }
            );
        } catch {
            return {
                textSize: 'normal',
                highContrast: false,
                reduceMotion: false,
                voiceRate: 0.95,
                largeButtons: true,
            };
        }
    });

    const [savedToast, setSavedToast] = useState(false);

    useEffect(() => {
        try {
            localStorage.setItem('EverMate.accessibility', JSON.stringify(prefs));
        } catch {
            /* ignore */
        }

        const root = document.documentElement;
        if (prefs.textSize === 'large') root.style.fontSize = '112%';
        else if (prefs.textSize === 'xlarge') root.style.fontSize = '122%';
        else root.style.fontSize = '100%';

        root.classList.toggle('em-high-contrast', Boolean(prefs.highContrast));
        root.classList.toggle('em-reduce-motion', Boolean(prefs.reduceMotion));
    }, [prefs]);

    const updatePref = (key, value) => {
        setPrefs((prev) => ({ ...prev, [key]: value }));
        setSavedToast(true);
        setTimeout(() => setSavedToast(false), 1800);
    };

    const applyPreset = (presetValues) => {
        setPrefs(presetValues);
        setSavedToast(true);
        setTimeout(() => setSavedToast(false), 1800);
    };

    const testVoiceSpeed = () => {
        if (!('speechSynthesis' in window)) return;
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(
            'Hello! This is how EverMate will read your reminders and screen guides.'
        );
        utter.rate = prefs.voiceRate;
        window.speechSynthesis.speak(utter);
    };

    const resetDefaults = () => {
        applyPreset({
            textSize: 'normal',
            highContrast: false,
            reduceMotion: false,
            voiceRate: 0.95,
            largeButtons: true,
        });
    };

    return (
        <div className="em-full-page em-animate-up">
            {/* Header */}
            <div className="page-heading">
                <div>
                    <div className="eyebrow">VISUAL &amp; VOICE COMFORT</div>
                    <h1>Accessibility &amp; Display</h1>
                    <p>Customize text size, screen contrast, and voice speed for effortless daily comfort.</p>
                </div>

                <div className="row">
                    {savedToast && (
                        <span className="signal-chip signal-good">
              <CheckCircle2 size={15} /> Saved Automatically
            </span>
                    )}
                    <button type="button" className="btn sm btn-outline" onClick={resetDefaults}>
                        <RotateCcw size={15} /> Reset Default
                    </button>
                </div>
            </div>

            {/* Full-Width Live Preview Banner */}
            <div className="em-a11y-preview">
                <div className="em-a11y-sticker" aria-hidden="true">👓</div>
                <span className="em-tool-tag" style={{ background: '#f7dfb2', color: '#7c4b0e' }}>
          LIVE READING PREVIEW
        </span>
                <h3 style={{ margin: '8px 0 4px', color: '#2e1d12' }}>
                    “Making Every Day Easier, Safer, and Clearer.”
                </h3>
                <p style={{ margin: 0, color: '#5c432e' }}>
                    Adjust any setting below—every page in EverMate updates immediately to match your comfort.
                </p>
            </div>

            {/* Symmetrical 2x2 Grid (Fills Left & Right Completely) */}
            <div className="em-2col-grid">
                {/* CARD 1: TEXT SIZE */}
                <section
                    className="em-tool-card"
                    style={{
                        background: 'linear-gradient(145deg, #fffdf8 0%, #fdf2dc 100%)',
                        borderColor: 'rgba(217, 155, 66, 0.36)',
                        animationDelay: '0.04s',
                    }}
                >
                    <div className="em-tool-sticker" aria-hidden="true">🔤</div>
                    <div className="em-tool-head">
                        <div className="em-tool-icon" style={{ background: '#fbe8c4', color: '#a86814' }}>
                            <Type size={24} />
                        </div>
                        <div>
              <span className="em-tool-tag" style={{ background: '#f7dfb2', color: '#7c4b0e' }}>
                READING COMFORT
              </span>
                            <h2>Text &amp; Letter Size</h2>
                        </div>
                    </div>

                    <div className="em-size-options">
                        {TEXT_SIZES.map((sz) => {
                            const active = prefs.textSize === sz.id;
                            return (
                                <button
                                    key={sz.id}
                                    type="button"
                                    onClick={() => updatePref('textSize', sz.id)}
                                    className={`em-size-card ${active ? 'is-active' : ''}`}
                                >
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <strong>{sz.label}</strong>
                                        <span className="em-size-badge">{sz.scale}</span>
                                    </div>
                                    <small>{sz.desc}</small>
                                </button>
                            );
                        })}
                    </div>
                </section>

                {/* CARD 2: DISPLAY CONTRAST & MOTION */}
                <section
                    className="em-tool-card"
                    style={{
                        background: 'linear-gradient(145deg, #fcfefb 0%, #ebf4e6 100%)',
                        borderColor: 'rgba(108, 150, 92, 0.34)',
                        animationDelay: '0.1s',
                    }}
                >
                    <div className="em-tool-sticker" aria-hidden="true">🎨</div>
                    <div className="em-tool-head">
                        <div className="em-tool-icon" style={{ background: '#d7e9ce', color: '#3f6b30' }}>
                            <Eye size={24} />
                        </div>
                        <div>
              <span className="em-tool-tag" style={{ background: '#cbe2c0', color: '#2e5222' }}>
                SCREEN CLARITY
              </span>
                            <h2>Contrast &amp; Visual Comfort</h2>
                        </div>
                    </div>

                    <div className="em-toggle-stack">
                        <label className="em-switch-row">
                            <div>
                                <strong>
                                    <SunMedium size={16} style={{ verticalAlign: 'middle' }} /> High-Contrast Borders
                                </strong>
                                <small>Makes card edges and text sharper for easier focus</small>
                            </div>
                            <input
                                type="checkbox"
                                checked={prefs.highContrast}
                                onChange={(e) => updatePref('highContrast', e.target.checked)}
                            />
                        </label>

                        <label className="em-switch-row">
                            <div>
                                <strong>
                                    <MousePointerClick size={16} style={{ verticalAlign: 'middle' }} /> Extra-Clear Tap Targets
                                </strong>
                                <small>Keeps buttons spacious and easy to tap without misclicks</small>
                            </div>
                            <input
                                type="checkbox"
                                checked={prefs.largeButtons}
                                onChange={(e) => updatePref('largeButtons', e.target.checked)}
                            />
                        </label>

                        <label className="em-switch-row">
                            <div>
                                <strong>
                                    <Sparkles size={16} style={{ verticalAlign: 'middle' }} /> Calm Motion Mode
                                </strong>
                                <small>Reduces floating animations if you prefer a still screen</small>
                            </div>
                            <input
                                type="checkbox"
                                checked={prefs.reduceMotion}
                                onChange={(e) => updatePref('reduceMotion', e.target.checked)}
                            />
                        </label>
                    </div>
                </section>

                {/* CARD 3: VOICE SPEAKING SPEED */}
                <section
                    className="em-tool-card"
                    style={{
                        background: 'linear-gradient(145deg, #fbfefe 0%, #e6f3f5 100%)',
                        borderColor: 'rgba(78, 148, 160, 0.34)',
                        animationDelay: '0.15s',
                    }}
                >
                    <div className="em-tool-sticker" aria-hidden="true">🔊</div>
                    <div className="em-tool-head">
                        <div className="em-tool-icon" style={{ background: '#cfe8ec', color: '#286c78' }}>
                            <Volume2 size={24} />
                        </div>
                        <div>
              <span className="em-tool-tag" style={{ background: '#bfe0e6', color: '#1d525c' }}>
                VOICE ASSISTANT SPEED
              </span>
                            <h2>Speaking Pace &amp; Test</h2>
                        </div>
                    </div>

                    <p className="soft" style={{ margin: '0 0 12px', fontSize: '0.9rem' }}>
                        Choose how fast EverMate reads your reminders, dates, and screen guides aloud.
                    </p>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '9px', marginBottom: '12px' }}>
                        {[
                            { label: 'Gentle & Slow (0.80x)', val: 0.8 },
                            { label: 'Natural Pace (Recommended)', val: 0.95 },
                            { label: 'Slightly Faster (1.12x)', val: 1.12 },
                        ].map((sp) => (
                            <button
                                key={sp.label}
                                type="button"
                                className={`btn ${prefs.voiceRate === sp.val ? 'btn-primary' : 'btn-outline'}`}
                                style={{ justifyContent: 'space-between' }}
                                onClick={() => updatePref('voiceRate', sp.val)}
                            >
                                <span>{sp.label}</span>
                                {prefs.voiceRate === sp.val && <CheckCircle2 size={16} />}
                            </button>
                        ))}
                    </div>

                    <button type="button" className="btn btn-outline" style={{ width: '100%' }} onClick={testVoiceSpeed}>
                        <Volume2 size={16} /> Listen to Sample Voice
                    </button>
                </section>

                {/* CARD 4: ONE-TAP COMFORT PRESETS */}
                <section
                    className="em-tool-card"
                    style={{
                        background: 'linear-gradient(145deg, #fffcfd 0%, #f9ebf0 100%)',
                        borderColor: 'rgba(186, 108, 134, 0.34)',
                        animationDelay: '0.2s',
                    }}
                >
                    <div className="em-tool-sticker" aria-hidden="true">✨</div>
                    <div className="em-tool-head">
                        <div className="em-tool-icon" style={{ background: '#f3d4df', color: '#8f3b58' }}>
                            <Wand2 size={24} />
                        </div>
                        <div>
              <span className="em-tool-tag" style={{ background: '#ecc4d3', color: '#702942' }}>
                INSTANT SETUP
              </span>
                            <h2>One-Tap Comfort Presets</h2>
                        </div>
                    </div>

                    <p className="soft" style={{ margin: '0 0 12px', fontSize: '0.9rem' }}>
                        Tap any preset below to adjust text, contrast, and voice all at once.
                    </p>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '9px' }}>
                        {COMFORT_PRESETS.map((pr) => (
                            <button
                                key={pr.id}
                                type="button"
                                className="em-size-card"
                                onClick={() => applyPreset(pr.values)}
                                style={{ display: 'flex', alignItems: 'center', gap: '12px' }}
                            >
                                <span style={{ fontSize: '1.5rem' }}>{pr.emoji}</span>
                                <div>
                                    <strong>{pr.title}</strong>
                                    <small>{pr.desc}</small>
                                </div>
                            </button>
                        ))}
                    </div>
                </section>
            </div>
        </div>
    );
}