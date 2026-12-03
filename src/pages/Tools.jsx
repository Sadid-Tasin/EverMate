import { useState, useEffect } from 'react';
import {
    ZoomIn,
    ZoomOut,
    Calculator,
    StickyNote,
    Sun,
    Trash2,
    Plus,
    Volume2,
    Sparkles,
    Timer,
    Play,
    Pause,
    RotateCcw,
} from 'lucide-react';

export default function Tools() {
    // 1. Reading Magnifier State
    const [zoom, setZoom] = useState(125);
    const [magText, setMagText] = useState(
        'Take 1 tablet after breakfast with a full glass of warm water.'
    );
    const [highContrastMag, setHighContrastMag] = useState(false);

    // 2. Senior Big-Button Calculator State
    const [calcDisplay, setCalcDisplay] = useState('0');
    const [calcPrev, setCalcPrev] = useState(null);
    const [calcOp, setCalcOp] = useState(null);
    const [calcFresh, setCalcFresh] = useState(true);

    // 3. Quick Notes State
    const [noteInput, setNoteInput] = useState('');
    const [notes, setNotes] = useState(() => {
        try {
            return (
                JSON.parse(localStorage.getItem('EverMate.notes')) || [
                    { id: 1, text: 'Doctor appointment on Sunday at 10:30 AM', date: 'Saved Note' },
                    { id: 2, text: 'Buy fruits, honey, and green tea', date: 'Shopping' },
                ]
            );
        } catch {
            return [];
        }
    });

    // 4. Gentle Rest / Tea / Walk Timer State
    const [secondsLeft, setSecondsLeft] = useState(300); // 5 mins default
    const [timerRunning, setTimerRunning] = useState(false);

    // 5. Screen Torch / Reading Light
    const [torchOn, setTorchOn] = useState(false);

    useEffect(() => {
        try {
            localStorage.setItem('EverMate.notes', JSON.stringify(notes));
        } catch {
            /* ignore */
        }
    }, [notes]);

    useEffect(() => {
        if (!timerRunning) return;
        const interval = setInterval(() => {
            setSecondsLeft((prev) => {
                if (prev <= 1) {
                    setTimerRunning(false);
                    if ('speechSynthesis' in window) {
                        window.speechSynthesis.cancel();
                        window.speechSynthesis.speak(
                            new SpeechSynthesisUtterance('Your EverMate timer is finished!')
                        );
                    }
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);
        return () => clearInterval(interval);
    }, [timerRunning]);

    const formatTimer = (totalSec) => {
        const m = Math.floor(totalSec / 60);
        const s = totalSec % 60;
        return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    };

    // Calculator Logic
    const pressDigit = (d) => {
        if (calcFresh) {
            setCalcDisplay(String(d));
            setCalcFresh(false);
        } else {
            setCalcDisplay((prev) => (prev === '0' ? String(d) : prev + d));
        }
    };

    const pressOperator = (op) => {
        setCalcPrev(parseFloat(calcDisplay));
        setCalcOp(op);
        setCalcFresh(true);
    };

    const pressEquals = () => {
        if (calcPrev === null || !calcOp) return;
        const current = parseFloat(calcDisplay);
        let res = current;
        if (calcOp === '+') res = calcPrev + current;
        if (calcOp === '-') res = calcPrev - current;
        if (calcOp === '×') res = calcPrev * current;
        if (calcOp === '÷') res = current === 0 ? 'Error' : Number((calcPrev / current).toFixed(4));
        setCalcDisplay(String(res));
        setCalcPrev(null);
        setCalcOp(null);
        setCalcFresh(true);
    };

    const clearCalc = () => {
        setCalcDisplay('0');
        setCalcPrev(null);
        setCalcOp(null);
        setCalcFresh(true);
    };

    // Notes Logic
    const addNote = (e) => {
        e.preventDefault();
        if (!noteInput.trim()) return;
        setNotes([{ id: Date.now(), text: noteInput.trim(), date: 'Just now' }, ...notes]);
        setNoteInput('');
    };

    const readNote = (text) => {
        if (!('speechSynthesis' in window)) return;
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text);
        u.rate = 0.94;
        window.speechSynthesis.speak(u);
    };

    return (
        <div className="em-full-page em-animate-up">
            {/* Fullscreen Bright Reading Light Overlay */}
            {torchOn && (
                <div
                    style={{
                        position: 'fixed',
                        inset: 0,
                        background: '#fffdf7',
                        zIndex: 9999,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: '24px',
                        textAlign: 'center',
                    }}
                >
                    <Sun size={64} color="#d99b42" style={{ marginBottom: '16px' }} />
                    <h2 style={{ color: '#2e1d12', marginBottom: '8px' }}>Bright Screen Light is ON</h2>
                    <p style={{ color: '#5c432e', maxWidth: '400px', marginBottom: '24px' }}>
                        Use your screen as a gentle flashlight in a dark room.
                    </p>
                    <button
                        type="button"
                        className="btn btn-primary"
                        style={{ padding: '16px 32px', fontSize: '1.1rem' }}
                        onClick={() => setTorchOn(false)}
                    >
                        Turn Off Light
                    </button>
                </div>
            )}

            {/* Page Header */}
            <div className="page-heading">
                <div>
                    <div className="eyebrow">EVERYDAY COMFORT UTILITIES</div>
                    <h1>Daily Tools</h1>
                    <p>Large, easy-to-use helpers for reading small labels, quick math, notes, and timers.</p>
                </div>
                <button type="button" className="btn btn-primary" onClick={() => setTorchOn(true)}>
                    <Sun size={18} /> Screen Flashlight
                </button>
            </div>

            {/* Symmetrical 2x2 Grid (Fills Left & Right Completely) */}
            <div className="em-2col-grid">
                {/* CARD 1: READING MAGNIFIER */}
                <section
                    className="em-tool-card"
                    style={{
                        background: 'linear-gradient(145deg, #fffdf8 0%, #fdf1da 100%)',
                        borderColor: 'rgba(217, 155, 66, 0.36)',
                        animationDelay: '0.04s',
                    }}
                >
                    <div className="em-tool-sticker" aria-hidden="true">🔍</div>
                    <div className="em-tool-head">
                        <div className="em-tool-icon" style={{ background: '#fbe8c4', color: '#a86814' }}>
                            <ZoomIn size={24} />
                        </div>
                        <div>
              <span className="em-tool-tag" style={{ background: '#f7dfb2', color: '#7c4b0e' }}>
                EASY READING
              </span>
                            <h2>Text Magnifier</h2>
                        </div>
                    </div>

                    <p className="soft" style={{ margin: '0 0 12px', fontSize: '0.9rem' }}>
                        Paste or type any small medicine label or message to read it in extra-large letters.
                    </p>

                    <div className="em-zoom-bar">
                        <button
                            type="button"
                            className="btn sm btn-outline"
                            onClick={() => setZoom((z) => Math.max(100, z - 15))}
                        >
                            <ZoomOut size={16} /> Smaller
                        </button>
                        <strong style={{ color: '#7c4b0e' }}>{zoom}%</strong>
                        <button
                            type="button"
                            className="btn sm btn-outline"
                            onClick={() => setZoom((z) => Math.min(210, z + 15))}
                        >
                            <ZoomIn size={16} /> Bigger
                        </button>
                        <button
                            type="button"
                            className={`btn sm ${highContrastMag ? 'btn-primary' : 'ghost'}`}
                            onClick={() => setHighContrastMag((v) => !v)}
                        >
                            {highContrastMag ? 'Dark Box' : 'Light Box'}
                        </button>
                    </div>

                    <textarea
                        rows={2}
                        value={magText}
                        onChange={(e) => setMagText(e.target.value)}
                        placeholder="Type or paste text to enlarge..."
                        style={{ marginBottom: '10px' }}
                    />

                    <div
                        className="em-mag-preview"
                        style={{
                            fontSize: `${(zoom / 100) * 1.15}rem`,
                            background: highContrastMag ? '#24150c' : '#fffdf9',
                            color: highContrastMag ? '#ffe7ba' : '#2e1d12',
                        }}
                    >
                        {magText || 'Your enlarged text appears here...'}
                    </div>
                </section>

                {/* CARD 2: SENIOR BIG-BUTTON CALCULATOR */}
                <section
                    className="em-tool-card"
                    style={{
                        background: 'linear-gradient(145deg, #fbfefe 0%, #e6f3f5 100%)',
                        borderColor: 'rgba(78, 148, 160, 0.34)',
                        animationDelay: '0.1s',
                    }}
                >
                    <div className="em-tool-sticker" aria-hidden="true">🧮</div>
                    <div className="em-tool-head">
                        <div className="em-tool-icon" style={{ background: '#cfe8ec', color: '#286c78' }}>
                            <Calculator size={24} />
                        </div>
                        <div>
              <span className="em-tool-tag" style={{ background: '#bfe0e6', color: '#1d525c' }}>
                BILL &amp; MEDICINE MATH
              </span>
                            <h2>Big-Button Calculator</h2>
                        </div>
                    </div>

                    <div className="em-calc-screen">
                        <small>{calcPrev !== null ? `${calcPrev} ${calcOp || ''}` : 'Ready'}</small>
                        <div>{calcDisplay}</div>
                    </div>

                    <div className="em-calc-pad">
                        {['7', '8', '9', '÷', '4', '5', '6', '×', '1', '2', '3', '-', 'C', '0', '=', '+'].map(
                            (key) => {
                                const isOp = ['÷', '×', '-', '+'].includes(key);
                                const isEq = key === '=';
                                const isClear = key === 'C';
                                return (
                                    <button
                                        key={key}
                                        type="button"
                                        className={`em-calc-key ${isOp ? 'is-op' : ''} ${isEq ? 'is-eq' : ''} ${
                                            isClear ? 'is-clear' : ''
                                        }`}
                                        onClick={() => {
                                            if (isClear) clearCalc();
                                            else if (isEq) pressEquals();
                                            else if (isOp) pressOperator(key);
                                            else pressDigit(key);
                                        }}
                                    >
                                        {key}
                                    </button>
                                );
                            }
                        )}
                    </div>
                </section>

                {/* CARD 3: QUICK NOTES WITH READ ALOUD */}
                <section
                    className="em-tool-card"
                    style={{
                        background: 'linear-gradient(145deg, #fcfefb 0%, #ebf4e6 100%)',
                        borderColor: 'rgba(108, 150, 92, 0.34)',
                        animationDelay: '0.15s',
                    }}
                >
                    <div className="em-tool-sticker" aria-hidden="true">📝</div>
                    <div className="em-tool-head">
                        <div className="em-tool-icon" style={{ background: '#d7e9ce', color: '#3f6b30' }}>
                            <StickyNote size={24} />
                        </div>
                        <div>
              <span className="em-tool-tag" style={{ background: '#cbe2c0', color: '#2e5222' }}>
                PERSONAL PAD
              </span>
                            <h2>Quick Notes &amp; List</h2>
                        </div>
                    </div>

                    <form className="row" onSubmit={addNote} style={{ marginBottom: '12px' }}>
                        <input
                            value={noteInput}
                            onChange={(e) => setNoteInput(e.target.value)}
                            placeholder="Write a quick note or grocery item..."
                            style={{ flex: 1 }}
                        />
                        <button type="submit" className="btn sm btn-primary">
                            <Plus size={17} /> Add
                        </button>
                    </form>

                    {notes.length === 0 ? (
                        <p className="soft">No notes saved yet. Add one above!</p>
                    ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '9px' }}>
                            {notes.map((n) => (
                                <div key={n.id} className="em-note-item">
                                    <div>
                                        <div style={{ fontWeight: 700, color: '#2e1d12', fontSize: '0.96rem' }}>
                                            {n.text}
                                        </div>
                                        <small style={{ color: '#6b5849' }}>
                                            <Sparkles size={12} style={{ verticalAlign: 'middle' }} /> {n.date}
                                        </small>
                                    </div>
                                    <div className="row" style={{ gap: '6px' }}>
                                        <button
                                            type="button"
                                            className="btn sm btn-outline"
                                            onClick={() => readNote(n.text)}
                                            title="Listen to note"
                                        >
                                            <Volume2 size={14} /> Listen
                                        </button>
                                        <button
                                            type="button"
                                            className="btn sm ghost"
                                            onClick={() => setNotes(notes.filter((x) => x.id !== n.id))}
                                            aria-label="Delete note"
                                        >
                                            <Trash2 size={14} />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </section>

                {/* CARD 4: GENTLE TEA / WALK / REST TIMER */}
                <section
                    className="em-tool-card"
                    style={{
                        background: 'linear-gradient(145deg, #fffcfd 0%, #f9ebf0 100%)',
                        borderColor: 'rgba(186, 108, 134, 0.34)',
                        animationDelay: '0.2s',
                    }}
                >
                    <div className="em-tool-sticker" aria-hidden="true">⏳</div>
                    <div className="em-tool-head">
                        <div className="em-tool-icon" style={{ background: '#f3d4df', color: '#8f3b58' }}>
                            <Timer size={24} />
                        </div>
                        <div>
              <span className="em-tool-tag" style={{ background: '#ecc4d3', color: '#702942' }}>
                TEA, WALK &amp; EYE REST
              </span>
                            <h2>Gentle Countdown Timer</h2>
                        </div>
                    </div>

                    <p className="soft" style={{ margin: '0 0 12px', fontSize: '0.9rem' }}>
                        Set a quick timer for boiling tea, resting your eyes, or a short evening walk.
                    </p>

                    {/* Timer Display */}
                    <div
                        style={{
                            background: '#fffdf9',
                            border: '1.5px solid rgba(186, 108, 134, 0.32)',
                            borderRadius: '18px',
                            padding: '16px',
                            textAlign: 'center',
                            marginBottom: '12px',
                        }}
                    >
                        <div
                            style={{
                                fontSize: '2.5rem',
                                fontWeight: 800,
                                color: '#5e2338',
                                letterSpacing: '2px',
                            }}
                        >
                            {formatTimer(secondsLeft)}
                        </div>
                        <small style={{ color: '#7a5865', fontWeight: 600 }}>
                            {timerRunning ? 'Timer running — EverMate will speak when done' : 'Choose a preset or press Start'}
                        </small>
                    </div>

                    {/* Preset Minute Buttons */}
                    <div className="row" style={{ flexWrap: 'wrap', gap: '8px', marginBottom: '12px' }}>
                        {[
                            { label: '2 Min Tea', sec: 120 },
                            { label: '5 Min Rest', sec: 300 },
                            { label: '15 Min Walk', sec: 900 },
                        ].map((p) => (
                            <button
                                key={p.label}
                                type="button"
                                className="btn sm btn-outline"
                                onClick={() => {
                                    setTimerRunning(false);
                                    setSecondsLeft(p.sec);
                                }}
                            >
                                {p.label}
                            </button>
                        ))}
                    </div>

                    <div className="row" style={{ gap: '10px' }}>
                        <button
                            type="button"
                            className="btn btn-primary"
                            style={{ flex: 1 }}
                            onClick={() => setTimerRunning((r) => !r)}
                        >
                            {timerRunning ? <Pause size={17} /> : <Play size={17} />}
                            {timerRunning ? 'Pause' : 'Start Timer'}
                        </button>
                        <button
                            type="button"
                            className="btn btn-outline"
                            onClick={() => {
                                setTimerRunning(false);
                                setSecondsLeft(300);
                            }}
                        >
                            <RotateCcw size={17} /> Reset
                        </button>
                    </div>
                </section>
            </div>
        </div>
    );
}