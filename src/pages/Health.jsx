import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
    Heart, Footprints, Moon, Droplets, Activity, Pill, ShieldCheck,
    Plus, Check, AlertCircle, Phone, Sparkles, Edit3, Wind,
    Bot, Send, History, AlertTriangle, TrendingUp, Database
} from 'lucide-react';
import useLocal from '../hooks/useLocal.js';
import { GentleWalkSticker } from '../components/Stickers.jsx';

const DEFAULT_MEDS = [
    { id: 1, name: 'Vitamin D3', dose: '1 tablet · After breakfast', time: '09:00 AM', taken: false },
    { id: 2, name: 'Blood Pressure Medicine', dose: '1 tablet · After dinner', time: '08:30 PM', taken: false },
];

const DEFAULT_VITALS = {
    steps: 4230,
    stepGoal: 6000,
    heartRate: 74,
    sleepHours: '6h 45m',
    water: 5,
    waterGoal: 8,
    bpSys: 124,
    bpDia: 80,
    spo2: 98,
    sugar: 6.1,
    fallDetection: true,
};

const INITIAL_HISTORY = [
    {
        id: 101,
        date: 'Dec 1, 2026, 09:30 AM',
        heartRate: 72,
        bpSys: 120,
        bpDia: 78,
        spo2: 98,
        sugar: 5.8,
        signal: 'good',
    },
    {
        id: 102,
        date: 'Dec 2, 2026, 09:15 AM',
        heartRate: 74,
        bpSys: 124,
        bpDia: 80,
        spo2: 98,
        sugar: 6.1,
        signal: 'good',
    },
];

const DEFAULT_MED_ID = {
    bloodGroup: 'O+',
    allergies: 'None',
    conditions: 'Mild Hypertension',
    doctorName: 'Dr. Rahman',
    doctorPhone: '01700000000',
};

// Human physiological limits to catch typing/human errors
const HUMAN_LIMITS = {
    heartRate: { min: 35, max: 210, label: 'Heart Rate (35–210 bpm)' },
    bpSys: { min: 65, max: 250, label: 'Systolic BP (65–250 mmHg)' },
    bpDia: { min: 40, max: 150, label: 'Diastolic BP (40–150 mmHg)' },
    spo2: { min: 70, max: 100, label: 'Blood Oxygen SpO₂ (70–100%)' },
    sugar: { min: 1.8, max: 35, label: 'Blood Sugar (1.8–35.0 mmol/L)' },
    steps: { min: 0, max: 60000, label: 'Daily Steps (0–60,000)' },
};

function validateHumanRanges(v) {
    const errors = [];
    Object.entries(HUMAN_LIMITS).forEach(([key, rule]) => {
        const val = Number(v[key]);
        if (Number.isNaN(val) || val < rule.min || val > rule.max) {
            errors.push(`${rule.label} is outside the normal human range (${v[key]}). Please double-check your entry.`);
        }
    });
    if (Number(v.bpSys) <= Number(v.bpDia)) {
        errors.push('Upper BP (Systolic) must be higher than Lower BP (Diastolic).');
    }
    return errors;
}

function evaluateVitalSignals(v) {
    const hrGood = v.heartRate >= 55 && v.heartRate <= 100;
    const bpGood = v.bpSys >= 90 && v.bpSys <= 135 && v.bpDia >= 60 && v.bpDia <= 88;
    const spo2Good = v.spo2 >= 95;
    const sugarGood = v.sugar >= 3.9 && v.sugar <= 7.8;

    const issues = [];
    if (!bpGood) {
        issues.push(
            v.bpSys > 135 || v.bpDia > 88
                ? `Blood Pressure is elevated (${v.bpSys}/${v.bpDia} mmHg)`
                : `Blood Pressure is low (${v.bpSys}/${v.bpDia} mmHg)`
        );
    }
    if (!hrGood) {
        issues.push(
            v.heartRate > 100
                ? `Heart Rate is fast (${v.heartRate} bpm)`
                : `Heart Rate is low (${v.heartRate} bpm)`
        );
    }
    if (!spo2Good) issues.push(`Oxygen level is low (${v.spo2}%)`);
    if (!sugarGood) {
        issues.push(
            v.sugar > 7.8
                ? `Blood Sugar is high (${v.sugar} mmol/L)`
                : `Blood Sugar is low (${v.sugar} mmol/L)`
        );
    }

    return {
        hrGood,
        bpGood,
        spo2Good,
        sugarGood,
        overallGood: issues.length === 0,
        issues,
    };
}

function compareWithPrevious(current, previous) {
    if (!previous) {
        return {
            status: 'good',
            headline: 'First health record saved in the database.',
            details: ['Future checkups will automatically compare against this baseline.'],
        };
    }

    const details = [];
    let hasAlert = false;

    const bpDiff = current.bpSys - previous.bpSys;
    if (Math.abs(bpDiff) >= 12) {
        hasAlert = true;
        details.push(
            bpDiff > 0
                ? `Blood Pressure increased by +${bpDiff} mmHg since your last checkup (${previous.bpSys}/${previous.bpDia} → ${current.bpSys}/${current.bpDia}).`
                : `Blood Pressure dropped by ${Math.abs(bpDiff)} mmHg since your last checkup (${previous.bpSys}/${previous.bpDia} → ${current.bpSys}/${current.bpDia}).`
        );
    } else {
        details.push(`Blood Pressure remains steady compared to your last checkup (${current.bpSys}/${current.bpDia} mmHg).`);
    }

    const hrDiff = current.heartRate - previous.heartRate;
    if (Math.abs(hrDiff) >= 15) {
        hasAlert = true;
        details.push(
            hrDiff > 0
                ? `Heart rate increased by +${hrDiff} bpm (${previous.heartRate} → ${current.heartRate} bpm).`
                : `Heart rate decreased by ${Math.abs(hrDiff)} bpm (${previous.heartRate} → ${current.heartRate} bpm).`
        );
    } else {
        details.push(`Heart rate is following a normal trend (${current.heartRate} bpm).`);
    }

    const spo2Diff = current.spo2 - previous.spo2;
    if (spo2Diff <= -3 || current.spo2 < 95) {
        hasAlert = true;
        details.push(`Oxygen level decreased compared to your previous reading (${previous.spo2}% → ${current.spo2}%).`);
    }

    const sugarDiff = Number((current.sugar - previous.sugar).toFixed(1));
    if (Math.abs(sugarDiff) >= 1.8) {
        hasAlert = true;
        details.push(
            sugarDiff > 0
                ? `Blood sugar rose by +${sugarDiff} mmol/L (${previous.sugar} → ${current.sugar} mmol/L).`
                : `Blood sugar dropped by ${Math.abs(sugarDiff)} mmol/L (${previous.sugar} → ${current.sugar} mmol/L).`
        );
    }

    const signals = evaluateVitalSignals(current);
    if (!signals.overallGood) hasAlert = true;

    return {
        status: hasAlert ? 'bad' : 'good',
        headline: hasAlert
            ? 'Noticeable changes detected compared to your previous checkup'
            : 'Everything looks normal and steady compared to your last checkup',
        details,
    };
}

function generateAiHealthAdvice(question, vitals, signals) {
    const q = question.toLowerCase();
    const statusLine = signals.overallGood
        ? `Your current vitals (BP ${vitals.bpSys}/${vitals.bpDia} mmHg, HR ${vitals.heartRate} bpm, SpO₂ ${vitals.spo2}%) are in a healthy range.`
        : `Please note: ${signals.issues.join(', ')}.`;

    if (q.includes('dizzy') || q.includes('dizziness') || q.includes('lightheaded') || q.includes('head')) {
        return `${statusLine}\n\n• Sit or lie down comfortably right away — avoid standing up suddenly.\n• Slowly drink a full glass of water.\n• If your blood pressure is low (${vitals.bpSys}/${vitals.bpDia}) or your vision feels blurry, please notify a family member immediately.`;
    }
    if (q.includes('bp') || q.includes('pressure') || q.includes('hypertension')) {
        return `${statusLine}\n\n• Sit quietly for 10 minutes and take slow, deep breaths.\n• Reduce extra salt, tea, or coffee today.\n• Make sure you have taken your regular BP medicine on time. Contact your doctor if it stays above 140/90 mmHg.`;
    }
    if (q.includes('sugar') || q.includes('diabetes') || q.includes('glucose')) {
        return `${statusLine}\n\n• Your recorded blood sugar is ${vitals.sugar} mmol/L.\n• Avoid sugary snacks or sweet drinks and stay well hydrated with water.\n• Consult your doctor if fasting sugar stays above 7.0 mmol/L or post-meal sugar exceeds 11.0 mmol/L.`;
    }
    if (q.includes('sleep') || q.includes('tired') || q.includes('insomnia')) {
        return `${statusLine}\n\n• Turn off bright phone or TV screens at least 1 hour before bedtime.\n• Have a light dinner and keep your bedroom cool, dark, and quiet.`;
    }
    if (q.includes('chest') || q.includes('pain') || q.includes('breath') || q.includes('emergency')) {
        return `⚠️ Do not wait if you feel chest pain or shortness of breath! Sit down immediately and press the "Emergency SOS" button below to alert your family or emergency services.`;
    }

    return `${statusLine}\n\n• Drink 6–8 glasses of water daily and enjoy a gentle 15–20 minute walk.\n• You can ask me about specific symptoms such as dizziness, blood pressure, blood sugar, or sleep.`;
}

export default function Health() {
    const [vitals, setVitals] = useLocal('EverMate.health.vitals', DEFAULT_VITALS);
    const [draft, setDraft] = useState(vitals);
    const [history, setHistory] = useLocal('EverMate.health.history', INITIAL_HISTORY);
    const [meds, setMeds] = useLocal('EverMate.health.meds', DEFAULT_MEDS);
    const [medId, setMedId] = useLocal('EverMate.health.medid', DEFAULT_MED_ID);

    const [newMed, setNewMed] = useState({ name: '', dose: '', time: '09:00 AM' });
    const [showMedForm, setShowMedForm] = useState(false);
    const [editingVitals, setEditingVitals] = useState(false);
    const [editingId, setEditingId] = useState(false);
    const [rangeErrors, setRangeErrors] = useState([]);
    const [saveBanner, setSaveBanner] = useState('');

    // Load checkups from Supabase backend API on mount
    useEffect(() => {
        fetch('/api/health')
            .then((res) => (res.ok ? res.json() : []))
            .then((data) => {
                if (Array.isArray(data) && data.length > 0) {
                    const formatted = data.map((d) => ({
                        id: d.id,
                        date: new Date(d.created_at).toLocaleString('en-US', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit',
                        }),
                        heartRate: d.heart_rate,
                        bpSys: d.bp_sys,
                        bpDia: d.bp_dia,
                        spo2: d.spo2,
                        sugar: Number(d.sugar),
                        signal: d.signal,
                    }));
                    setHistory(formatted);
                    const last = formatted[formatted.length - 1];
                    setVitals((prev) => ({
                        ...prev,
                        heartRate: last.heartRate,
                        bpSys: last.bpSys,
                        bpDia: last.bpDia,
                        spo2: last.spo2,
                        sugar: last.sugar,
                    }));
                }
            })
            .catch(() => {});
    }, []);

    const signals = evaluateVitalSignals(vitals);
    const latestRecord = history[history.length - 1];
    const previousRecord = history.length > 1 ? history[history.length - 2] : null;
    const comparison = compareWithPrevious(latestRecord || vitals, previousRecord);

    // AI Health Chat State
    const [aiInput, setAiInput] = useState('');
    const [aiMessages, setAiMessages] = useState([
        {
            role: 'ai',
            text: 'Hello! I am your EverMate Health Assistant. I can review your latest vitals and offer gentle everyday guidance. How are you feeling today?',
        },
    ]);

    const askHealthAi = (promptText) => {
        const q = promptText.trim();
        if (!q) return;
        const reply = generateAiHealthAdvice(q, vitals, signals);
        setAiMessages((prev) => [...prev, { role: 'user', text: q }, { role: 'ai', text: reply }]);
        setAiInput('');
    };

    // Dynamic Wellness Score
    const stepPct = Math.min(1, vitals.steps / (vitals.stepGoal || 6000));
    const waterPct = Math.min(1, vitals.water / (vitals.waterGoal || 8));
    const medPct = meds.length ? meds.filter((m) => m.taken).length / meds.length : 1;
    const signalPenalty = signals.overallGood ? 0 : 18;
    const wellnessScore = Math.max(35, Math.round(55 + stepPct * 20 + waterPct * 15 + medPct * 10 - signalPenalty));

    const ringRadius = 46;
    const ringCircumference = 2 * Math.PI * ringRadius;
    const ringOffset = ringCircumference - (wellnessScore / 100) * ringCircumference;

    const openEditor = () => {
        setDraft(vitals);
        setRangeErrors([]);
        setSaveBanner('');
        setEditingVitals(!editingVitals);
    };

    const saveCheckupToDb = (e) => {
        e.preventDefault();
        const errs = validateHumanRanges(draft);
        if (errs.length > 0) {
            setRangeErrors(errs);
            return;
        }
        setRangeErrors([]);
        const cleanVitals = {
            ...vitals,
            heartRate: Number(draft.heartRate),
            steps: Number(draft.steps),
            bpSys: Number(draft.bpSys),
            bpDia: Number(draft.bpDia),
            spo2: Number(draft.spo2),
            sugar: Number(draft.sugar),
        };
        const evalNow = evaluateVitalSignals(cleanVitals);
        const stamp = new Date().toLocaleString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        });

        const newEntry = {
            id: Date.now(),
            date: stamp,
            heartRate: cleanVitals.heartRate,
            bpSys: cleanVitals.bpSys,
            bpDia: cleanVitals.bpDia,
            spo2: cleanVitals.spo2,
            sugar: cleanVitals.sugar,
            signal: evalNow.overallGood ? 'good' : 'bad',
        };

        setVitals(cleanVitals);
        setHistory([...history, newEntry]);
        setEditingVitals(false);
        setSaveBanner('Checkup saved to database and automatically compared with your previous record.');

        fetch('/api/health', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                heart_rate: cleanVitals.heartRate,
                bp_sys: cleanVitals.bpSys,
                bp_dia: cleanVitals.bpDia,
                spo2: cleanVitals.spo2,
                sugar: cleanVitals.sugar,
                steps: cleanVitals.steps,
                signal: evalNow.overallGood ? 'good' : 'bad',
            }),
        }).catch(() => {});
    };

    const addWater = () => setVitals({ ...vitals, water: Math.min(15, Number(vitals.water) + 1) });
    const addSteps = () => setVitals({ ...vitals, steps: Number(vitals.steps) + 500 });

    const toggleMed = (id) => {
        setMeds(meds.map((m) => (m.id === id ? { ...m, taken: !m.taken } : m)));
    };

    const handleAddMed = (e) => {
        e.preventDefault();
        if (!newMed.name.trim()) return;
        setMeds([
            ...meds,
            {
                id: Date.now(),
                name: newMed.name.trim(),
                dose: newMed.dose.trim() || '1 tablet · After meal',
                time: newMed.time || '09:00 AM',
                taken: false,
            },
        ]);
        setNewMed({ name: '', dose: '', time: '09:00 AM' });
        setShowMedForm(false);
    };

    return (
        <div className="standard-page health-page">
            <div className="page-heading">
                <div>
                    <div className="eyebrow">SMART HEALTH &amp; WATCH VITALS</div>
                    <h1>Health &amp; Wellness</h1>
                    <p>Live signal monitor, checkup comparison &amp; AI health support.</p>
                </div>

                <div className="row">
                    {/* Live Signal Pill: Light Blue = Good, Red = Bad */}
                    <div className={'signal-pill ' + (signals.overallGood ? 'signal-good' : 'signal-bad')}>
                        <span className="signal-dot" />
                        <span>{signals.overallGood ? 'Signal: Normal (Healthy)' : 'Signal: Attention Needed'}</span>
                    </div>

                    <button type="button" className="btn btn-primary sm" onClick={openEditor}>
                        <Edit3 size={16} /> {editingVitals ? 'Close form' : 'New Checkup'}
                    </button>
                </div>
            </div>

            {saveBanner && (
                <div className="signal-banner-good anim-fade-up" role="status">
                    <Database size={18} />
                    <span>{saveBanner}</span>
                </div>
            )}

            {/* Checkup Input Form with Human Error Range Validation */}
            {editingVitals && (
                <form className="card health-log-box anim-fade-up" onSubmit={saveCheckupToDb}>
                    <div className="panel-heading">
                        <div>
                            <span className="panel-eyebrow">DATABASE CHECKUP ENTRY</span>
                            <h3>Record Regular Health Checkup</h3>
                        </div>
                    </div>

                    {rangeErrors.length > 0 && (
                        <div className="human-error-box" role="alert">
                            <AlertTriangle size={20} />
                            <div>
                                <strong>Human Input Error Detected!</strong>
                                <ul>
                                    {rangeErrors.map((err, i) => (
                                        <li key={i}>{err}</li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    )}

                    <div className="health-form-grid">
                        <div>
                            <label htmlFor="hr-in">Heart Rate (35–210 bpm)</label>
                            <input
                                id="hr-in"
                                type="number"
                                value={draft.heartRate}
                                onChange={(e) => setDraft({ ...draft, heartRate: e.target.value })}
                                required
                            />
                        </div>
                        <div>
                            <label htmlFor="bps-in">BP Upper / Systolic (65–250)</label>
                            <input
                                id="bps-in"
                                type="number"
                                value={draft.bpSys}
                                onChange={(e) => setDraft({ ...draft, bpSys: e.target.value })}
                                required
                            />
                        </div>
                        <div>
                            <label htmlFor="bpd-in">BP Lower / Diastolic (40–150)</label>
                            <input
                                id="bpd-in"
                                type="number"
                                value={draft.bpDia}
                                onChange={(e) => setDraft({ ...draft, bpDia: e.target.value })}
                                required
                            />
                        </div>
                        <div>
                            <label htmlFor="spo2-in">Blood Oxygen SpO₂ (70–100%)</label>
                            <input
                                id="spo2-in"
                                type="number"
                                value={draft.spo2}
                                onChange={(e) => setDraft({ ...draft, spo2: e.target.value })}
                                required
                            />
                        </div>
                        <div>
                            <label htmlFor="sug-in">Blood Sugar (1.8–35.0 mmol/L)</label>
                            <input
                                id="sug-in"
                                type="number"
                                step="0.1"
                                value={draft.sugar}
                                onChange={(e) => setDraft({ ...draft, sugar: e.target.value })}
                                required
                            />
                        </div>
                        <div>
                            <label htmlFor="st-in">Steps Walked (0–60,000)</label>
                            <input
                                id="st-in"
                                type="number"
                                value={draft.steps}
                                onChange={(e) => setDraft({ ...draft, steps: e.target.value })}
                                required
                            />
                        </div>
                    </div>

                    <div className="row" style={{ marginTop: '14px' }}>
                        <button type="submit" className="btn btn-primary sm">
                            <Database size={16} /> Save &amp; Compare Checkup
                        </button>
                        <button type="button" className="btn ghost sm" onClick={() => setEditingVitals(false)}>
                            Cancel
                        </button>
                    </div>
                </form>
            )}

            {/* Auto-Comparison & Diagnostic Alert Card */}
            <section className={'comparison-card anim-fade-up ' + (comparison.status === 'good' ? 'comp-good' : 'comp-bad')}>
                <div className="comp-icon">
                    {comparison.status === 'good' ? <TrendingUp size={24} /> : <AlertTriangle size={24} />}
                </div>
                <div className="comp-body">
                    <div className="comp-top-row">
                        <span className="panel-eyebrow">AUTO COMPARISON WITH PREVIOUS CHECKUP</span>
                        <span className={'signal-chip ' + (comparison.status === 'good' ? 'signal-good' : 'signal-bad')}>
              <span className="signal-dot" />
                            {comparison.status === 'good' ? 'Stable & Good' : 'Problem Detected'}
            </span>
                    </div>
                    <h3>{comparison.headline}</h3>
                    <ul className="comp-list">
                        {comparison.details.map((d, idx) => (
                            <li key={idx}>{d}</li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* Health Overview Card */}
            <section className="health-overview-card anim-fade-up">
                <div className="health-score-col">
                    <div className="score-header">
                        <span className="panel-eyebrow">HEALTH OVERVIEW</span>
                        <h2>{signals.overallGood ? "You're doing great!" : 'Take gentle care today'}</h2>
                    </div>
                    <div className="wellness-ring-wrap">
                        <svg width="124" height="124" viewBox="0 0 124 124">
                            <circle cx="62" cy="62" r={ringRadius} className="ring-track" />
                            <circle
                                cx="62"
                                cy="62"
                                r={ringRadius}
                                className={'ring-progress ' + (signals.overallGood ? 'ring-blue' : 'ring-red')}
                                strokeDasharray={ringCircumference}
                                strokeDashoffset={ringOffset}
                            />
                        </svg>
                        <div className="ring-center">
                            <strong>{wellnessScore}</strong>
                            <small>Wellness Score</small>
                        </div>
                    </div>
                    <span className={'score-badge ' + (signals.overallGood ? 'signal-good' : 'signal-bad')}>
            <Sparkles size={14} /> {signals.overallGood ? 'Good Signal' : 'Check Vitals'}
          </span>
                </div>

                <div className="health-vitals-list">
                    <div className="vital-mini-row">
                        <span className="vital-ico v-blue"><Footprints size={20} /></span>
                        <div className="vital-text">
                            <small>Steps</small>
                            <strong>{Number(vitals.steps).toLocaleString()} / {Number(vitals.stepGoal).toLocaleString()}</strong>
                        </div>
                        <button type="button" className="vital-plus-btn" onClick={addSteps}>+500</button>
                    </div>

                    <div className="vital-mini-row">
                        <span className={'vital-ico ' + (signals.hrGood ? 'v-blue' : 'v-red')}><Heart size={20} /></span>
                        <div className="vital-text">
                            <small>Heart Rate</small>
                            <strong>{vitals.heartRate} bpm</strong>
                        </div>
                        <span className={'signal-chip ' + (signals.hrGood ? 'signal-good' : 'signal-bad')}>
              <span className="signal-dot" /> {signals.hrGood ? 'Good' : 'Alert'}
            </span>
                    </div>

                    <div className="vital-mini-row">
                        <span className="vital-ico v-lilac"><Moon size={20} /></span>
                        <div className="vital-text">
                            <small>Sleep</small>
                            <strong>{vitals.sleepHours}</strong>
                        </div>
                        <span className="signal-chip signal-good">Restful</span>
                    </div>

                    <div className="vital-mini-row">
                        <span className="vital-ico v-blue"><Droplets size={20} /></span>
                        <div className="vital-text">
                            <small>Water</small>
                            <strong>{vitals.water} / {vitals.waterGoal} cups</strong>
                        </div>
                        <button type="button" className="vital-plus-btn" onClick={addWater}>+1 Cup</button>
                    </div>
                </div>
            </section>

            {/* Apple Watch Extended Clinical Vitals with Light Blue (Good) & Red (Bad) Signals */}
            <div className="section-title-row">
                <div>
                    <h2>Apple Watch &amp; Body Vitals</h2>
                    <p>Light Blue signal means normal; Red signal means needs attention.</p>
                </div>
            </div>

            <div className="watch-vitals-grid">
                <article className={'watch-vital-card ' + (signals.bpGood ? 'card-signal-good' : 'card-signal-bad')}>
                    <div className="wv-top">
                        <span className={'vital-ico ' + (signals.bpGood ? 'v-blue' : 'v-red')}><Activity size={21} /></span>
                        <span className={'signal-chip ' + (signals.bpGood ? 'signal-good' : 'signal-bad')}>
              <span className="signal-dot" /> {signals.bpGood ? 'Normal' : 'High / Alert'}
            </span>
                    </div>
                    <small>Blood Pressure</small>
                    <h3>{vitals.bpSys}/{vitals.bpDia} <span>mmHg</span></h3>
                    <p>Safe range: 90/60 – 135/88 mmHg</p>
                </article>

                <article className={'watch-vital-card ' + (signals.spo2Good ? 'card-signal-good' : 'card-signal-bad')}>
                    <div className="wv-top">
                        <span className={'vital-ico ' + (signals.spo2Good ? 'v-blue' : 'v-red')}><Wind size={21} /></span>
                        <span className={'signal-chip ' + (signals.spo2Good ? 'signal-good' : 'signal-bad')}>
              <span className="signal-dot" /> {signals.spo2Good ? 'Healthy' : 'Low O₂'}
            </span>
                    </div>
                    <small>Blood Oxygen (SpO₂)</small>
                    <h3>{vitals.spo2}% <span>O₂</span></h3>
                    <p>Normal range: 95% – 100%</p>
                </article>

                <article className={'watch-vital-card ' + (signals.sugarGood ? 'card-signal-good' : 'card-signal-bad')}>
                    <div className="wv-top">
                        <span className={'vital-ico ' + (signals.sugarGood ? 'v-blue' : 'v-red')}><Droplets size={21} /></span>
                        <span className={'signal-chip ' + (signals.sugarGood ? 'signal-good' : 'signal-bad')}>
              <span className="signal-dot" /> {signals.sugarGood ? 'Balanced' : 'Out of Range'}
            </span>
                    </div>
                    <small>Blood Glucose</small>
                    <h3>{vitals.sugar} <span>mmol/L</span></h3>
                    <p>Normal range: 3.9 – 7.8 mmol/L</p>
                </article>
            </div>

            {/* AI Health Advisor Section */}
            <section className="panel ai-health-panel anim-fade-up" style={{ marginTop: '22px' }}>
                <div className="panel-heading">
                    <div className="row" style={{ gap: '12px' }}>
                        <div className="ai-bot-avatar"><Bot size={23} /></div>
                        <div>
                            <span className="panel-eyebrow">AI HEALTH SUGGESTION &amp; PROBLEM HELPER</span>
                            <h2>Ask EverMate Health AI</h2>
                        </div>
                    </div>
                    <span className={'signal-chip ' + (signals.overallGood ? 'signal-good' : 'signal-bad')}>
            <span className="signal-dot" /> {signals.overallGood ? 'Vitals Synced' : 'Alert Active'}
          </span>
                </div>

                <div className="ai-health-chat">
                    {aiMessages.map((m, idx) => (
                        <div key={idx} className={'ai-bubble ' + (m.role === 'user' ? 'ai-user' : 'ai-reply')}>
                            {m.text}
                        </div>
                    ))}
                </div>

                <div className="row" style={{ margin: '10px 0' }}>
                    <button type="button" className="btn sm ghost" onClick={() => askHealthAi('I feel a bit dizzy, what should I do?')}>
                        Feeling dizzy
                    </button>
                    <button type="button" className="btn sm ghost" onClick={() => askHealthAi('Give me advice on my blood pressure')}>
                        BP advice
                    </button>
                    <button type="button" className="btn sm ghost" onClick={() => askHealthAi('How is my blood sugar level?')}>
                        Sugar check
                    </button>
                    <button type="button" className="btn sm ghost" onClick={() => askHealthAi('I am having trouble sleeping')}>
                        Sleep tips
                    </button>
                </div>

                <form
                    className="row"
                    onSubmit={(e) => {
                        e.preventDefault();
                        askHealthAi(aiInput);
                    }}
                >
                    <input
                        value={aiInput}
                        onChange={(e) => setAiInput(e.target.value)}
                        placeholder="Describe any symptom or ask a health question..."
                        style={{ flex: 1 }}
                    />
                    <button type="submit" className="btn btn-primary sm">
                        <Send size={16} /> Ask AI
                    </button>
                </form>
            </section>

            {/* Stored Checkup Database History */}
            <section className="panel anim-fade-up" style={{ marginTop: '22px' }}>
                <div className="panel-heading">
                    <div>
                        <span className="panel-eyebrow">HEALTH CHECKUP DATABASE</span>
                        <h2>Previous Checkup Records</h2>
                    </div>
                    <span className="pill">{history.length} Records</span>
                </div>

                <div className="history-table-wrap">
                    <table className="history-table">
                        <thead>
                        <tr>
                            <th>Date &amp; Time</th>
                            <th>BP (mmHg)</th>
                            <th>Heart Rate</th>
                            <th>SpO₂</th>
                            <th>Sugar</th>
                            <th>Signal</th>
                        </tr>
                        </thead>
                        <tbody>
                        {[...history].reverse().map((row) => (
                            <tr key={row.id}>
                                <td><History size={14} style={{ verticalAlign: 'middle', marginRight: '6px' }} />{row.date}</td>
                                <td><strong>{row.bpSys}/{row.bpDia}</strong></td>
                                <td>{row.heartRate} bpm</td>
                                <td>{row.spo2}%</td>
                                <td>{row.sugar} mmol/L</td>
                                <td>
                    <span className={'signal-chip ' + (row.signal === 'good' ? 'signal-good' : 'signal-bad')}>
                      <span className="signal-dot" /> {row.signal === 'good' ? 'Good' : 'Problem'}
                    </span>
                                </td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                </div>
            </section>

            {/* Walking Sticker Tip */}
            <section className="gentle-tip" style={{ marginTop: '20px' }}>
                <GentleWalkSticker />
                <div>
                    <strong>Great job staying active!</strong>
                    <p>
                        You&apos;ve reached {Math.round(stepPct * 100)}% of today&apos;s walking goal. A gentle 10-minute walk helps your heart and joints.
                    </p>
                </div>
            </section>

            {/* Medication Reminder + Apple Watch Safety & Medical ID */}
            <div className="dashboard-columns" style={{ marginTop: '22px' }}>
                <section className="panel">
                    <div className="panel-heading">
                        <div>
                            <span className="panel-eyebrow">DAILY PILL SCHEDULE</span>
                            <h2>Medication Reminder</h2>
                        </div>
                        <button
                            type="button"
                            className="round-link"
                            onClick={() => setShowMedForm(!showMedForm)}
                            aria-label="Add medicine"
                        >
                            <Plus size={19} />
                        </button>
                    </div>

                    {showMedForm && (
                        <form onSubmit={handleAddMed} className="med-add-form">
                            <input
                                placeholder="Medicine name (e.g. Calcium)"
                                value={newMed.name}
                                onChange={(e) => setNewMed({ ...newMed, name: e.target.value })}
                                required
                            />
                            <div className="row" style={{ marginTop: '8px' }}>
                                <input
                                    placeholder="Dose (e.g. 1 tablet)"
                                    value={newMed.dose}
                                    onChange={(e) => setNewMed({ ...newMed, dose: e.target.value })}
                                    style={{ flex: 1 }}
                                />
                                <input
                                    placeholder="09:00 AM"
                                    value={newMed.time}
                                    onChange={(e) => setNewMed({ ...newMed, time: e.target.value })}
                                    style={{ width: '125px' }}
                                />
                            </div>
                            <button type="submit" className="btn btn-primary sm" style={{ marginTop: '10px' }}>
                                Save medicine
                            </button>
                        </form>
                    )}

                    <div className="med-list">
                        {meds.map((m) => (
                            <div key={m.id} className={'med-row ' + (m.taken ? 'med-taken' : '')}>
                                <div className="med-pill-ico"><Pill size={20} /></div>
                                <div className="med-info">
                                    <strong>{m.name}</strong>
                                    <small>{m.dose} · {m.time}</small>
                                </div>
                                <button
                                    type="button"
                                    className={'btn sm ' + (m.taken ? 'btn-outline' : 'btn-primary')}
                                    onClick={() => toggleMed(m.id)}
                                >
                                    {m.taken ? <><Check size={16} /> Taken</> : 'Take'}
                                </button>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Apple Watch Fall Detection & Emergency Medical ID */}
                <section className="panel">
                    <div className="panel-heading">
                        <div>
                            <span className="panel-eyebrow">WATCH SAFETY &amp; SOS</span>
                            <h2>Medical ID &amp; Safety</h2>
                        </div>
                        <button
                            type="button"
                            className="round-link"
                            onClick={() => setEditingId(!editingId)}
                            aria-label="Edit Medical ID"
                        >
                            <Edit3 size={17} />
                        </button>
                    </div>

                    <div className="fall-detect-banner">
                        <div className="fall-ico"><ShieldCheck size={22} /></div>
                        <div style={{ flex: 1 }}>
                            <strong>Fall Detection &amp; Heart Alert</strong>
                            <small>{vitals.fallDetection ? 'Active · Automatically alerts family in emergency' : 'Currently paused'}</small>
                        </div>
                        <button
                            type="button"
                            className={'btn sm ' + (vitals.fallDetection ? '' : 'ghost')}
                            onClick={() => setVitals({ ...vitals, fallDetection: !vitals.fallDetection })}
                        >
                            {vitals.fallDetection ? 'On' : 'Off'}
                        </button>
                    </div>

                    {editingId ? (
                        <div className="med-id-form">
                            <label>Blood Group</label>
                            <input value={medId.bloodGroup} onChange={(e) => setMedId({ ...medId, bloodGroup: e.target.value })} />
                            <label>Allergies</label>
                            <input value={medId.allergies} onChange={(e) => setMedId({ ...medId, allergies: e.target.value })} />
                            <label>Medical Conditions</label>
                            <input value={medId.conditions} onChange={(e) => setMedId({ ...medId, conditions: e.target.value })} />
                            <label>Doctor Phone</label>
                            <input value={medId.doctorPhone} onChange={(e) => setMedId({ ...medId, doctorPhone: e.target.value })} />
                        </div>
                    ) : (
                        <div className="med-id-grid">
                            <div><span>Blood Group</span><strong>{medId.bloodGroup}</strong></div>
                            <div><span>Allergies</span><strong>{medId.allergies}</strong></div>
                            <div><span>Conditions</span><strong>{medId.conditions}</strong></div>
                            <div><span>Doctor</span><strong>{medId.doctorName}</strong></div>
                        </div>
                    )}

                    <div className="row" style={{ marginTop: '14px' }}>
                        <a href={'tel:' + medId.doctorPhone} className="btn btn-outline sm" style={{ flex: 1 }}>
                            <Phone size={16} /> Call Doctor
                        </a>
                        <Link to="/emergency" className="btn danger sm" style={{ flex: 1 }}>
                            <AlertCircle size={16} /> Emergency SOS
                        </Link>
                    </div>
                </section>
            </div>
        </div>
    );
}