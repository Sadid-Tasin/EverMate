import { useState } from 'react';
import {
    LayoutGrid, Lightbulb, Music, Snowflake, Wind, ShieldCheck, Camera,
    Bell, Settings, Play, Pause, SkipForward, Power, Flame, Waves,
    Plus, Minus, Lock, Unlock, Sparkles, CheckCircle2
} from 'lucide-react';
import useLocal from '../hooks/useLocal.js';

const ROOMS = {
    'Living Room': {
        image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1100&q=80',
        temp: '23°C',
        humidity: '30%',
        watts: '240W',
        battery: '40%',
        lamps: '5 devices',
        cleaners: '2 devices',
    },
    Kitchen: {
        image: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1100&q=80',
        temp: '25°C',
        humidity: '42%',
        watts: '310W',
        battery: '85%',
        lamps: '4 devices',
        cleaners: '1 device',
    },
    Bathroom: {
        image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1100&q=80',
        temp: '22°C',
        humidity: '55%',
        watts: '95W',
        battery: '90%',
        lamps: '2 devices',
        cleaners: '1 device',
    },
    Bedroom: {
        image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1100&q=80',
        temp: '21°C',
        humidity: '35%',
        watts: '140W',
        battery: '75%',
        lamps: '3 devices',
        cleaners: '1 device',
    },
    Backyard: {
        image: 'https://images.unsplash.com/photo-1558036117-15d82a90b9b1?auto=format&fit=crop&w=1100&q=80',
        temp: '27°C',
        humidity: '48%',
        watts: '110W',
        battery: '65%',
        lamps: '6 devices',
        cleaners: '1 device',
    },
};

const TRACKS = [
    {
        title: 'Morning Calm Melody',
        artist: 'EverMate AMBIENT',
        duration: '3:02',
        elapsed: '1:52',
        progress: 62,
        cover: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=200&q=80',
    },
    {
        title: 'Soft Rain & Piano',
        artist: 'PEACEFUL HOME',
        duration: '4:15',
        elapsed: '2:10',
        progress: 51,
        cover: 'https://images.unsplash.com/photo-1507838153414-b4b713384a76?auto=format&fit=crop&w=200&q=80',
    },
];

const LEFT_RAIL_ITEMS = [
    { id: 'all', label: 'All Controls', Icon: LayoutGrid },
    { id: 'lamp', label: 'Smart Lamp', Icon: Lightbulb },
    { id: 'music', label: 'Room Audio', Icon: Music },
    { id: 'ac', label: 'Air Conditioning', Icon: Snowflake },
    { id: 'temp', label: 'Room Climate', Icon: Wind },
    { id: 'security', label: 'Door & CCTV', Icon: ShieldCheck },
];

export default function SmartHome() {
    const [completed, setCompleted] = useLocal('EverMate.sim.completed', []);

    // Left Rail Active Selection
    const [activeRail, setActiveRail] = useState('all');

    // Room & Music State
    const [activeRoom, setActiveRoom] = useState('Living Room');
    const [isPlaying, setIsPlaying] = useState(true);
    const [trackIdx, setTrackIdx] = useState(0);

    // Smart Lamp State
    const [lampOn, setLampOn] = useState(true);
    const [brightness, setBrightness] = useState(65);

    // Room Temperature State
    const [roomTempOn, setRoomTempOn] = useState(true);
    const [roomTargetTemp, setRoomTargetTemp] = useState(23);
    const [swingOn, setSwingOn] = useState(true);
    const [autoModeOn, setAutoModeOn] = useState(false);

    // Air Conditioning State
    const [acOn, setAcOn] = useState(true);
    const [acTemp, setAcTemp] = useState(23);
    const [acMode, setAcMode] = useState('Cooling'); // 'Cooling' | 'Heating' | 'Airwave'

    // Robotic Cleaner & Security State
    const [robotOn, setRobotOn] = useState(true);
    const [doorLocked, setDoorLocked] = useState(true);
    const [toastMsg, setToastMsg] = useState('');

    const roomData = ROOMS[activeRoom];
    const currentTrack = TRACKS[trackIdx];

    const triggerFeedback = (msg) => {
        setToastMsg(msg);
        if (!completed.includes('smarthome')) {
            setCompleted([...completed, 'smarthome']);
        }
        setTimeout(() => setToastMsg(''), 2600);
    };

    const handleRailSelect = (id, label) => {
        setActiveRail(id);
        triggerFeedback(`Selected: ${label}`);
    };

    // Dynamic Wattage based on active devices
    const liveWatts =
        (lampOn ? Math.round(brightness * 0.6) : 0) +
        (acOn ? Math.max(120, (30 - acTemp) * 28) : 0) +
        (robotOn ? 45 : 0) +
        15;

    return (
        <div className="sh-light-shell anim-fade-up">
            {/* LEFT VERTICAL ICON RAIL (Matching Reference Image) */}
            <aside className="sh-left-rail" aria-label="Smart home quick controls">
                <div className="sh-rail-top">
                    {LEFT_RAIL_ITEMS.map(({ id, label, Icon }) => {
                        const isSelected = activeRail === id;
                        return (
                            <button
                                type="button"
                                key={id}
                                onClick={() => handleRailSelect(id, label)}
                                className={'sh-rail-btn ' + (isSelected ? 'active' : '')}
                                title={label}
                                aria-label={label}
                            >
                                <Icon size={20} />
                            </button>
                        );
                    })}
                </div>

                <div className="sh-rail-bottom">
                    <button
                        type="button"
                        className="sh-rail-btn"
                        title="Home Alerts: Door Locked"
                        onClick={() => triggerFeedback('All sensors normal · Front door locked')}
                    >
                        <Bell size={19} />
                    </button>
                    <button
                        type="button"
                        className="sh-rail-btn"
                        title="Door Lock Toggle"
                        onClick={() => {
                            const next = !doorLocked;
                            setDoorLocked(next);
                            triggerFeedback(next ? 'Main Door Locked 🔒' : 'Main Door Unlocked 🔓');
                        }}
                    >
                        {doorLocked ? <Lock size={19} /> : <Unlock size={19} />}
                    </button>
                    <div className="sh-rail-avatar" title="Home Owner">S</div>
                </div>
            </aside>

            {/* MAIN DASHBOARD CONTENT AREA */}
            <div className="sh-main-grid">
                {/* CENTER COLUMN (Greeting + Room Picture + Smart Lamp + Room Temp) */}
                <div className="sh-center-col">
                    {/* Header Row: Greeting + Room Pills */}
                    <div className="sh-top-header">
                        <div className="sh-greeting">
                            <h1>Hi! Welcome Home</h1>
                            {toastMsg && (
                                <span className="sh-live-toast">
                  <CheckCircle2 size={14} /> {toastMsg}
                </span>
                            )}
                        </div>

                        <div className="sh-room-tabs">
                            {Object.keys(ROOMS).map((r) => (
                                <button
                                    type="button"
                                    key={r}
                                    onClick={() => {
                                        setActiveRoom(r);
                                        triggerFeedback(`Switched to ${r}`);
                                    }}
                                    className={'sh-room-pill ' + (activeRoom === r ? 'active' : '')}
                                >
                                    {r}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* ROOM HERO PICTURE CARD WITH SENSOR BADGES & MUSIC PLAYER */}
                    <div className={'sh-hero-card ' + (activeRail === 'music' || activeRail === 'security' ? 'sh-focus-ring' : '')}>
                        <img
                            src={roomData.image}
                            alt={activeRoom}
                            className="sh-hero-img"
                            style={{ filter: lampOn ? 'brightness(1)' : 'brightness(0.68)' }}
                        />

                        {/* Top-Right Floating Telemetry Chips */}
                        <div className="sh-hero-badges">
                            <span className="sh-glass-chip"><i className="dot green" /> {acTemp}°C</span>
                            <span className="sh-glass-chip"><i className="dot amber" /> {roomData.humidity}</span>
                            <span className="sh-glass-chip"><i className="dot purple" /> {liveWatts}W</span>
                            <button
                                type="button"
                                className="sh-glass-chip clickable"
                                onClick={() => {
                                    const next = !doorLocked;
                                    setDoorLocked(next);
                                    triggerFeedback(next ? 'Front Door Locked' : 'Front Door Unlocked');
                                }}
                            >
                                {doorLocked ? <Lock size={12} /> : <Unlock size={12} />}
                                {doorLocked ? 'Locked' : 'Unlocked'}
                            </button>
                        </div>

                        {/* Bottom-Left Floating Glass Music Player */}
                        <div className="sh-music-widget">
                            <img src={currentTrack.cover} alt={currentTrack.title} className="sh-album-art" />
                            <div className="sh-track-meta">
                                <strong>{currentTrack.title}</strong>
                                <small>{currentTrack.artist}</small>
                                <div className="sh-progress-row">
                                    <span>{currentTrack.elapsed}</span>
                                    <div className="sh-progress-track">
                                        <div
                                            className="sh-progress-fill"
                                            style={{ width: (isPlaying ? currentTrack.progress : 25) + '%' }}
                                        />
                                    </div>
                                    <span>{currentTrack.duration}</span>
                                </div>
                            </div>
                            <div className="sh-music-btns">
                                <button
                                    type="button"
                                    className="sh-play-circle"
                                    onClick={() => {
                                        setIsPlaying(!isPlaying);
                                        triggerFeedback(!isPlaying ? 'Playing room audio' : 'Paused room audio');
                                    }}
                                    aria-label="Play or Pause"
                                >
                                    {isPlaying ? <Pause size={15} /> : <Play size={15} />}
                                </button>
                                <button
                                    type="button"
                                    className="sh-next-btn"
                                    onClick={() => setTrackIdx((i) => (i + 1) % TRACKS.length)}
                                    aria-label="Next Track"
                                >
                                    <SkipForward size={15} />
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* BOTTOM TWO CARDS: SMART LAMP + ROOM TEMPERATURE */}
                    <div className="sh-bottom-pair">
                        {/* 1. SMART LAMP CARD */}
                        <div className={'sh-light-card ' + (activeRail === 'lamp' ? 'sh-focus-ring' : '')}>
                            <div className="sh-card-top">
                                <div>
                                    <h3>Smart Lamp</h3>
                                    <small>{roomData.lamps}</small>
                                </div>
                                <button
                                    type="button"
                                    role="switch"
                                    aria-checked={lampOn}
                                    className={'sh-ios-toggle ' + (lampOn ? 'on' : '')}
                                    onClick={() => {
                                        setLampOn(!lampOn);
                                        triggerFeedback(!lampOn ? 'Smart Lamp turned ON' : 'Smart Lamp turned OFF');
                                    }}
                                >
                                    <span />
                                </button>
                            </div>

                            {/* Realistic Pendant Hanging Lamps Illustration */}
                            <div className="sh-pendant-stage">
                                <div className="pendant-item left">
                                    <div className="cord" />
                                    <div className="shade wood" />
                                    <div className={'bulb ' + (lampOn ? 'glow' : '')} style={{ opacity: lampOn ? brightness / 100 : 0.2 }} />
                                </div>
                                <div className="pendant-item center">
                                    <div className="cord tall" />
                                    <div className="shade wide" />
                                    <div className={'bulb ' + (lampOn ? 'glow' : '')} style={{ opacity: lampOn ? brightness / 100 : 0.2 }} />
                                </div>
                                <div className="pendant-item right">
                                    <div className="cord mid" />
                                    <div className="shade cone" />
                                    <div className={'bulb ' + (lampOn ? 'glow' : '')} style={{ opacity: lampOn ? brightness / 100 : 0.2 }} />
                                </div>
                            </div>

                            {/* Brightness Pill Slider */}
                            <div className="sh-brightness-bar">
                                <div
                                    className="sh-brightness-fill"
                                    style={{ width: (lampOn ? brightness : 0) + '%' }}
                                />
                                <div className="sh-brightness-content">
                                    <Lightbulb size={18} />
                                    <input
                                        type="range"
                                        min="10"
                                        max="100"
                                        value={brightness}
                                        disabled={!lampOn}
                                        onChange={(e) => setBrightness(Number(e.target.value))}
                                        aria-label="Lamp brightness"
                                    />
                                    <strong>{lampOn ? `${brightness}%` : 'OFF'}</strong>
                                </div>
                            </div>
                        </div>

                        {/* 2. ROOM TEMPERATURE CARD */}
                        <div className={'sh-light-card ' + (activeRail === 'temp' ? 'sh-focus-ring' : '')}>
                            <div className="sh-card-top">
                                <div className="sh-title-icon">
                                    <Wind size={18} />
                                    <h3>Room Temperature</h3>
                                </div>
                                <button
                                    type="button"
                                    role="switch"
                                    aria-checked={roomTempOn}
                                    className={'sh-ios-toggle ' + (roomTempOn ? 'on' : '')}
                                    onClick={() => {
                                        setRoomTempOn(!roomTempOn);
                                        triggerFeedback(!roomTempOn ? 'Climate monitor ON' : 'Climate monitor OFF');
                                    }}
                                >
                                    <span />
                                </button>
                            </div>

                            <div className="sh-tick-dial-wrap">
                                <span className="sh-dial-cap">14°C</span>
                                <div className="sh-tick-row">
                                    <button
                                        type="button"
                                        className="sh-mini-round"
                                        disabled={!roomTempOn}
                                        onClick={() => setRoomTargetTemp((t) => Math.max(16, t - 1))}
                                        aria-label="Decrease room temperature"
                                    >
                                        <Minus size={14} />
                                    </button>

                                    <div className={'sh-tick-circle ' + (roomTempOn ? 'active' : '')}>
                                        <strong>{roomTempOn ? `${roomTargetTemp}°C` : '--'}</strong>
                                        <small>Target</small>
                                    </div>

                                    <button
                                        type="button"
                                        className="sh-mini-round"
                                        disabled={!roomTempOn}
                                        onClick={() => setRoomTargetTemp((t) => Math.min(30, t + 1))}
                                        aria-label="Increase room temperature"
                                    >
                                        <Plus size={14} />
                                    </button>
                                </div>
                            </div>

                            {/* Swing & Auto Switches */}
                            <div className="sh-dual-switches">
                                <div className="sh-sub-toggle">
                                    <span><Waves size={14} /> Swing</span>
                                    <button
                                        type="button"
                                        className={'sh-ios-toggle sm ' + (swingOn ? 'on' : '')}
                                        onClick={() => setSwingOn(!swingOn)}
                                    >
                                        <span />
                                    </button>
                                </div>
                                <div className="sh-sub-toggle">
                                    <span><Sparkles size={14} /> Auto</span>
                                    <button
                                        type="button"
                                        className={'sh-ios-toggle sm ' + (autoModeOn ? 'on' : '')}
                                        onClick={() => setAutoModeOn(!autoModeOn)}
                                    >
                                        <span />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* RIGHT COLUMN (Air Conditioning + Robotic Cleaner) */}
                <div className="sh-right-col">
                    {/* 1. AIR CONDITIONING CARD */}
                    <div className={'sh-light-card sh-ac-card ' + (activeRail === 'ac' ? 'sh-focus-ring' : '')}>
                        <div className="sh-card-top">
                            <h3>Air Conditioning</h3>
                            <button
                                type="button"
                                className={'sh-power-circle ' + (acOn ? 'on' : '')}
                                onClick={() => {
                                    setAcOn(!acOn);
                                    triggerFeedback(!acOn ? 'Air Conditioner ON' : 'Air Conditioner OFF');
                                }}
                                aria-label="Toggle Air Conditioning"
                            >
                                <Power size={16} />
                            </button>
                        </div>

                        {/* Sleek Wall AC Unit Graphic */}
                        <div className="sh-ac-unit-box">
                            <div className="sh-ac-body">
                                <span className="sh-ac-display">{acOn ? `${acTemp}°` : 'OFF'}</span>
                                <div className={'sh-ac-vent ' + (acOn ? 'open' : '')} />
                            </div>
                            {acOn && <div className="sh-cool-breeze" />}
                        </div>

                        {/* Circular Gradient Dial */}
                        <div className="sh-ac-dial-container">
                            <span className="sh-scale top">20°C</span>
                            <div className="sh-ac-dial-middle">
                                <button
                                    type="button"
                                    className="sh-scale-btn"
                                    disabled={!acOn}
                                    onClick={() => setAcTemp((t) => Math.max(16, t - 1))}
                                >
                                    −
                                </button>

                                <div className={'sh-blue-ring ' + (acOn ? 'on' : '')}>
                                    <div className="sh-blue-core">
                                        <small>{acOn ? acMode : 'Standby'}</small>
                                        <strong>{acOn ? `${acTemp}°C` : 'OFF'}</strong>
                                    </div>
                                </div>

                                <button
                                    type="button"
                                    className="sh-scale-btn"
                                    disabled={!acOn}
                                    onClick={() => setAcTemp((t) => Math.min(30, t + 1))}
                                >
                                    +
                                </button>
                            </div>
                            <span className="sh-scale bottom">16°C – 30°C</span>
                        </div>

                        {/* 3 AC Mode Buttons */}
                        <div className="sh-ac-modes">
                            {[
                                { id: 'Cooling', Icon: Snowflake },
                                { id: 'Heating', Icon: Flame },
                                { id: 'Airwave', Icon: Wind },
                            ].map(({ id, Icon }) => (
                                <button
                                    type="button"
                                    key={id}
                                    disabled={!acOn}
                                    onClick={() => {
                                        setAcMode(id);
                                        triggerFeedback(`AC set to ${id} mode`);
                                    }}
                                    className={'sh-mode-tile ' + (acOn && acMode === id ? 'active' : '')}
                                >
                                    <Icon size={18} />
                                    <span>{id}</span>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* 2. ROBOTIC CLEANER CARD */}
                    <div className="sh-light-card sh-robot-card">
                        <div className="sh-card-top">
                            <div>
                                <h3>Robotic Cleaner</h3>
                                <small>{roomData.cleaners}</small>
                            </div>
                            <button
                                type="button"
                                role="switch"
                                aria-checked={robotOn}
                                className={'sh-ios-toggle ' + (robotOn ? 'on' : '')}
                                onClick={() => {
                                    setRobotOn(!robotOn);
                                    triggerFeedback(!robotOn ? 'Robotic Cleaner started' : 'Robotic Cleaner docked');
                                }}
                            >
                                <span />
                            </button>
                        </div>

                        <div className="sh-robot-stage">
                            <div className="sh-robot-badge left">
                                <strong>10:00 AM</strong>
                                <small>Next Cleaning</small>
                            </div>

                            {/* Sleek 3D-Styled Robotic Vacuum Graphic */}
                            <div className={'sh-vacuum-disc ' + (robotOn ? 'active' : '')}>
                                <div className="sh-vacuum-ring" />
                                <div className="sh-vacuum-sensor" />
                            </div>

                            <div className="sh-robot-badge right">
                                <strong>80%</strong>
                                <small>Filter Status</small>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}