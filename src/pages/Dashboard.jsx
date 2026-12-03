import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    MessageCircleHeart,
    BellRing,
    HeartPulse,
    Users,
    UserPlus,
    BookOpen,
    Wrench,
    Home,
    ShieldAlert,
    Mic,
    ArrowUpRight,
    Sun,
    Droplets,
    Sparkles,
    PhoneCall,
    RefreshCw,
    CheckCircle2,
} from 'lucide-react';

const QUICK_FEATURES = [
    {
        title: 'Ask EverMate',
        desc: 'Upload screenshot or ask simply',
        tag: 'AI Screen Guide',
        sticker: '📸',
        path: '/ask',
        icon: MessageCircleHeart,
        cardBg: 'linear-gradient(145deg, #fffdf8 0%, #fdf2dc 100%)',
        borderCol: 'rgba(217, 155, 66, 0.35)',
        iconBg: '#fbe8c4',
        iconCol: '#a86814',
        tagBg: '#f7dfb2',
        tagCol: '#7c4b0e',
    },
    {
        title: 'Voice Assistant',
        desc: 'Talk hands-free in plain words',
        tag: 'Speak & Listen',
        sticker: '🎙️',
        path: '/voice',
        icon: Mic,
        cardBg: 'linear-gradient(145deg, #fffdf9 0%, #faece6 100%)',
        borderCol: 'rgba(196, 114, 86, 0.32)',
        iconBg: '#f6d8cd',
        iconCol: '#9e472a',
        tagBg: '#f2cbc0',
        tagCol: '#7a331c',
    },
    {
        title: 'Reminders',
        desc: 'Medicines, meals & daily tasks',
        tag: 'Daily Schedule',
        sticker: '💊',
        path: '/reminders',
        icon: BellRing,
        cardBg: 'linear-gradient(145deg, #fcfefb 0%, #ebf4e6 100%)',
        borderCol: 'rgba(108, 150, 92, 0.32)',
        iconBg: '#d7e9ce',
        iconCol: '#3f6b30',
        tagBg: '#cbe2c0',
        tagCol: '#2e5222',
    },
    {
        title: 'Health & Vitals',
        desc: 'Blood pressure & wellness log',
        tag: 'Care Monitor',
        sticker: '❤️',
        path: '/health',
        icon: HeartPulse,
        cardBg: 'linear-gradient(145deg, #fbfefe 0%, #e6f3f5 100%)',
        borderCol: 'rgba(78, 148, 160, 0.32)',
        iconBg: '#cfe8ec',
        iconCol: '#286c78',
        tagBg: '#bfe0e6',
        tagCol: '#1d525c',
    },
    {
        title: 'Family Connect',
        desc: '1-tap video & voice call',
        tag: 'Loved Ones',
        sticker: '👨‍👩‍👧',
        path: '/family',
        icon: Users,
        cardBg: 'linear-gradient(145deg, #fffcfd 0%, #f9ebf0 100%)',
        borderCol: 'rgba(186, 108, 134, 0.32)',
        iconBg: '#f3d4df',
        iconCol: '#8f3b58',
        tagBg: '#ecc4d3',
        tagCol: '#702942',
    },
    {
        title: 'FindMate AI',
        desc: 'Connect with nearby friends',
        tag: 'Social Circle',
        sticker: '🤝',
        path: '/findmate',
        icon: UserPlus,
        cardBg: 'linear-gradient(145deg, #fffdf9 0%, #f7ebd7 100%)',
        borderCol: 'rgba(184, 132, 68, 0.32)',
        iconBg: '#eed9b7',
        iconCol: '#82541d',
        tagBg: '#e6cca4',
        tagCol: '#633e12',
    },
    {
        title: 'Learning Center',
        desc: 'Easy phone & safety practice',
        tag: 'Step-by-Step',
        sticker: '🎓',
        path: '/learning',
        icon: BookOpen,
        cardBg: 'linear-gradient(145deg, #fcfdfb 0%, #edf2e4 100%)',
        borderCol: 'rgba(122, 146, 84, 0.32)',
        iconBg: '#dce5cc',
        iconCol: '#4d6629',
        tagBg: '#d0dcb9',
        tagCol: '#394d1c',
    },
    {
        title: 'Daily Tools',
        desc: 'Magnifier, notes & calculators',
        tag: 'Handy Helpers',
        sticker: '🧰',
        path: '/tools',
        icon: Wrench,
        cardBg: 'linear-gradient(145deg, #fdfcfa 0%, #f1ebe3 100%)',
        borderCol: 'rgba(138, 114, 92, 0.32)',
        iconBg: '#e4d9cc',
        iconCol: '#5c432e',
        tagBg: '#d9cbbd',
        tagCol: '#453120',
    },
    {
        title: 'Smart Home',
        desc: 'Lights, fan & room comfort',
        tag: 'Room Control',
        sticker: '🏡',
        path: '/smart-home',
        icon: Home,
        cardBg: 'linear-gradient(145deg, #fffdf9 0%, #f5ece0 100%)',
        borderCol: 'rgba(166, 118, 72, 0.32)',
        iconBg: '#ead9c3',
        iconCol: '#734922',
        tagBg: '#dfc9ae',
        tagCol: '#573616',
    },
    {
        title: 'Emergency SOS',
        desc: 'Instant alert to family & 999',
        tag: 'Urgent Help',
        sticker: '🚨',
        path: '/emergency',
        icon: ShieldAlert,
        cardBg: 'linear-gradient(145deg, #fffbfb 0%, #fde8e7 100%)',
        borderCol: 'rgba(208, 78, 72, 0.38)',
        iconBg: '#f9cfcd',
        iconCol: '#a82c26',
        tagBg: '#f4bdb9',
        tagCol: '#821d18',
    },
];

const MOODS = [
    { emoji: '😊', label: 'Feeling Great', reply: 'Wonderful! Keep smiling and enjoy a peaceful day.' },
    { emoji: '😌', label: 'Calm & Cozy', reply: 'So glad you feel relaxed. Take things at your own easy pace.' },
    { emoji: '😴', label: 'Need Rest', reply: 'Listen to your body — a short nap or warm cup of tea helps!' },
    { emoji: '💛', label: 'Miss Family', reply: 'Why not tap Family Connect to say a quick hello to someone you love?' },
];

const DAILY_TIPS = [
    {
        sticker: '🍵',
        title: 'Stay Hydrated & Warm',
        text: 'Sipping a glass of warm water every 2 hours keeps your energy steady and joints comfortable.',
    },
    {
        sticker: '🔒',
        title: 'Safe Phone Habit',
        text: 'Never share your bank PIN or OTP code over a phone call — even if the caller sounds urgent.',
    },
    {
        sticker: '🚶‍♂️',
        title: 'Gentle 5-Minute Stretch',
        text: 'Standing up slowly and rolling your shoulders gently improves blood circulation.',
    },
];

export default function Dashboard() {
    const navigate = useNavigate();
    const [now, setNow] = useState(new Date());
    const [selectedMood, setSelectedMood] = useState(MOODS[0]);
    const [waterGlasses, setWaterGlasses] = useState(3);
    const [tipIdx, setTipIdx] = useState(0);
    const [nextReminder, setNextReminder] = useState(null);
    const [topContact, setTopContact] = useState(null);

    useEffect(() => {
        const timer = setInterval(() => setNow(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    useEffect(() => {
        try {
            const rems = JSON.parse(localStorage.getItem('EverMate.reminders')) || [];
            const active = rems.find((r) => !r.done);
            if (active) setNextReminder(active);

            const contacts = JSON.parse(localStorage.getItem('EverMate.contacts')) || [];
            if (contacts.length > 0) setTopContact(contacts[0]);
        } catch {
            /* ignore */
        }
    }, []);

    const hours = now.getHours();
    const greeting =
        hours < 12 ? 'Good Morning' : hours < 17 ? 'Good Afternoon' : 'Good Evening';

    const timeString = now.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
    });
    const [clockMain, ampm] = timeString.split(' ');
    const dateString = now.toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
        year: 'numeric',
    });

    const currentTip = DAILY_TIPS[tipIdx];

    return (
        <div className="em-animate-up">
            {/* 1. Panoramic Blended Welcome Banner + Live Digital Clock */}
            <div className="em-dash-top-grid">
                <div className="em-welcome-banner">
                    <img
                        src="/images/woman-tablet.jpg"
                        alt="EverMate Companion"
                        className="em-welcome-banner-img"
                    />
                    <div className="em-welcome-banner-fade" />

                    <div style={{ position: 'relative', zIndex: 2, maxWidth: '64%' }}>
                        <div className="em-greeting-pill">
                            <Sun size={15} /> {greeting} · Everything is ready
                        </div>
                        <h1 className="em-serif em-welcome-heading">Welcome to EverMate</h1>
                        <p className="em-welcome-sub">
                            Making Every Day Easier. Choose a colorful card below or check in with your daily mood.
                        </p>
                    </div>
                </div>

                <div className="em-clock-card">
                    <div className="em-clock-label">Current Time</div>
                    <div className="em-clock-time">
                        {clockMain}
                        <span className="em-clock-ampm">{ampm}</span>
                    </div>
                    <div className="em-clock-date">{dateString}</div>
                </div>
            </div>

            {/* 2. Interactive Daily Mood & Hydration Bar */}
            <div className="em-care-strip">
                {/* Mood Sticker Check-in */}
                <div className="em-mood-card">
                    <div className="em-strip-head">
            <span className="em-strip-eyebrow">
              <Sparkles size={14} /> HOW ARE YOU FEELING TODAY?
            </span>
                    </div>
                    <div className="em-mood-pills">
                        {MOODS.map((m) => {
                            const active = selectedMood.label === m.label;
                            return (
                                <button
                                    key={m.label}
                                    type="button"
                                    onClick={() => setSelectedMood(m)}
                                    className={`em-mood-btn ${active ? 'is-selected' : ''}`}
                                >
                                    <span className="em-mood-emoji">{m.emoji}</span>
                                    <span>{m.label}</span>
                                </button>
                            );
                        })}
                    </div>
                    <div className="em-mood-reply">
                        <span className="em-reply-sticker">{selectedMood.emoji}</span>
                        <span>{selectedMood.reply}</span>
                    </div>
                </div>

                {/* Hydration Tracker Widget */}
                <div className="em-water-card">
                    <div className="em-strip-head">
            <span className="em-strip-eyebrow" style={{ color: '#286c78' }}>
              <Droplets size={15} /> DAILY WATER GLASSES
            </span>
                        <span className="em-water-count">{waterGlasses} / 6 Glasses</span>
                    </div>
                    <div className="em-water-glasses">
                        {[1, 2, 3, 4, 5, 6].map((num) => (
                            <button
                                key={num}
                                type="button"
                                onClick={() => setWaterGlasses(num)}
                                className={`em-glass-btn ${num <= waterGlasses ? 'filled' : ''}`}
                                aria-label={`${num} glasses of water`}
                            >
                                🥤
                            </button>
                        ))}
                    </div>
                    <div className="em-water-hint">
                        {waterGlasses >= 6 ? (
                            <span style={{ color: '#2e6b34', fontWeight: 700 }}>
                <CheckCircle2 size={14} style={{ verticalAlign: 'middle' }} /> Great job! Daily hydration goal met!
              </span>
                        ) : (
                            'Tap a cup whenever you drink a glass of water.'
                        )}
                    </div>
                </div>
            </div>

            {/* 3. Rich Colorful Quick Access Features Grid (10 Cards with Stickers & Animations) */}
            <div className="em-section-bar">
                <div>
                    <h2 className="em-serif" style={{ fontSize: '1.58rem', color: '#382214', margin: 0 }}>
                        Quick Access Features
                    </h2>
                    <p style={{ margin: '3px 0 0', fontSize: '0.92rem', color: '#785a40' }}>
                        Tap any card below to open — large buttons, clear steps, and friendly guidance.
                    </p>
                </div>
                <span className="em-feature-badge">✨ 10 Senior-Friendly Tools</span>
            </div>

            <div className="em-bento-grid">
                {QUICK_FEATURES.map((feat, idx) => {
                    const Icon = feat.icon;
                    return (
                        <div
                            key={feat.title}
                            onClick={() => navigate(feat.path)}
                            className="em-rich-card"
                            style={{
                                background: feat.cardBg,
                                borderColor: feat.borderCol,
                                animationDelay: `${idx * 0.055}s`,
                            }}
                        >
                            {/* Floating Cute Sticker Badge */}
                            <div className="em-card-sticker" aria-hidden="true">
                                {feat.sticker}
                            </div>

                            {/* Card Top Row: Icon + Category Tag + Arrow */}
                            <div className="em-rich-card-top">
                                <div
                                    className="em-rich-icon"
                                    style={{ background: feat.iconBg, color: feat.iconCol }}
                                >
                                    <Icon size={25} strokeWidth={2.2} />
                                </div>
                                <span
                                    className="em-rich-tag"
                                    style={{ background: feat.tagBg, color: feat.tagCol }}
                                >
                  {feat.tag}
                </span>
                            </div>

                            {/* Card Title & Description */}
                            <div className="em-rich-card-body">
                                <div className="em-rich-title-row">
                                    <h3>{feat.title}</h3>
                                    <span className="em-rich-arrow">
                    <ArrowUpRight size={17} />
                  </span>
                                </div>
                                <p>{feat.desc}</p>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* 4. Bottom Live Highlights: Next Reminder + Quick Family Call + Daily Tip */}
            <div className="em-bottom-trio">
                {/* Next Reminder Snapshot */}
                <div className="em-mini-widget" onClick={() => navigate('/reminders')}>
                    <div className="em-mini-sticker">⏰</div>
                    <span className="em-mini-label">NEXT REMINDER</span>
                    {nextReminder ? (
                        <>
                            <h4>{nextReminder.title}</h4>
                            <p>
                                Scheduled at <strong>{nextReminder.time}</strong> · {nextReminder.category}
                            </p>
                        </>
                    ) : (
                        <>
                            <h4>No pending reminders</h4>
                            <p>Tap here to add a medicine or daily task reminder.</p>
                        </>
                    )}
                </div>

                {/* Quick Family Speed-Dial */}
                <div className="em-mini-widget" onClick={() => navigate('/family')}>
                    <div className="em-mini-sticker">💛</div>
                    <span className="em-mini-label">QUICK FAMILY CONNECT</span>
                    {topContact ? (
                        <>
                            <h4>Call {topContact.name}</h4>
                            <p>
                                {topContact.relation || 'Family'} · <strong>{topContact.phone}</strong>
                            </p>
                        </>
                    ) : (
                        <>
                            <h4>Add Your Loved Ones</h4>
                            <p>Save your son, daughter, or doctor for 1-tap calls.</p>
                        </>
                    )}
                    <span className="em-mini-cta">
            <PhoneCall size={14} /> Open Family Circle
          </span>
                </div>

                {/* Rotating Daily Tip with Sticker */}
                <div className="em-mini-widget em-tip-widget">
                    <div className="em-mini-sticker">{currentTip.sticker}</div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span className="em-mini-label">GENTLE DAILY TIP</span>
                        <button
                            type="button"
                            className="em-next-tip-btn"
                            onClick={() => setTipIdx((prev) => (prev + 1) % DAILY_TIPS.length)}
                        >
                            <RefreshCw size={13} /> Next Tip
                        </button>
                    </div>
                    <h4>{currentTip.title}</h4>
                    <p>{currentTip.text}</p>
                </div>
            </div>
        </div>
    );
}