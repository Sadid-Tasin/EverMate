import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
    Phone, ShieldAlert, Users, Flame, AlertTriangle,
    HeartPulse, ShieldCheck, CheckCircle2, ArrowRight, RotateCcw
} from 'lucide-react';
import useLocal from '../hooks/useLocal.js';

const EMERGENCY_DRILLS = [
    {
        id: 'fire',
        label: 'Fire Safety Practice',
        situation: 'You smell smoke in the kitchen and see small flames near the gas stove.',
        options: [
            { id: 'a', text: 'Throw water on electrical switches and collect heavy luggage first.', correct: false },
            { id: 'b', text: 'Turn off the gas valve if safe, stay low below smoke, exit the flat, and call 999 from outside.', correct: true },
            { id: 'c', text: 'Use the building elevator (lift) to go downstairs quickly.', correct: false },
        ],
        feedback: 'Never use an elevator during a fire. Stay low to avoid smoke, exit via stairs, and call 999 safely from outside.',
    },
    {
        id: 'earthquake',
        label: 'Earthquake Safety',
        situation: 'The floor suddenly begins shaking strongly while you are inside your living room.',
        options: [
            { id: 'a', text: 'Drop down, take cover under a sturdy wooden table, and hold on until shaking stops.', correct: true },
            { id: 'b', text: 'Run immediately toward glass windows or stand under a heavy ceiling fan.', correct: false },
            { id: 'c', text: 'Light a matchstick or candle to check for gas leaks right away.', correct: false },
        ],
        feedback: 'Drop, Cover, and Hold On protects you from falling objects. Stay away from glass windows and never light matches after a tremor.',
    },
    {
        id: 'firstaid',
        label: 'First Aid Awareness',
        situation: 'A family member accidentally cuts their finger while chopping vegetables and it is bleeding.',
        options: [
            { id: 'a', text: 'Put toothpaste or raw turmeric directly inside the open wound.', correct: false },
            { id: 'b', text: 'Wash gently with clean water, press a clean cloth/gauze firmly for 5 minutes, and apply bandage.', correct: true },
            { id: 'c', text: 'Tie a tight rope around the upper arm immediately.', correct: false },
        ],
        feedback: 'Direct firm pressure with a clean cloth stops bleeding safely. Avoid household pastes inside open wounds.',
    },
];

export default function Emergency() {
    const [contacts] = useLocal('EverMate.contacts', []);
    const [completed, setCompleted] = useLocal('EverMate.sim.completed', []);

    // Emergency Situation Practice State
    const [emTab, setEmTab] = useState('drills'); // 'drills' | 'call999'
    const [drillIdx, setDrillIdx] = useState(0);
    const [drillChoice, setDrillChoice] = useState(null);
    const [emDialInput, setEmDialInput] = useState('');
    const [emCallStage, setEmCallStage] = useState('dial'); // 'dial' | 'connected' | 'done'
    const [emServiceType, setEmServiceType] = useState('Fire Service');

    // Real call confirmation to prevent accidental taps
    const callRealNumber = (label, num) => {
        if (window.confirm('Call ' + label + ' (' + num + ')?')) {
            window.location.href = 'tel:' + num;
        }
    };

    const markPracticeDone = () => {
        if (!completed.includes('emergency')) {
            setCompleted([...completed, 'emergency']);
        }
    };

    const resetPractice = () => {
        setEmTab('drills');
        setDrillIdx(0);
        setDrillChoice(null);
        setEmDialInput('');
        setEmCallStage('dial');
    };

    const currentDrill = EMERGENCY_DRILLS[drillIdx];

    const handleSelectDrillOption = (opt) => {
        setDrillChoice(opt);
        if (opt.correct) {
            markPracticeDone();
        }
    };

    return (
        <div className="standard-page">
            <div className="page-heading">
                <div>
                    <div className="eyebrow">IMMEDIATE HELP &amp; SAFETY READINESS</div>
                    <h1>Need Immediate Help?</h1>
                    <p>Quickly call national emergency services or family members, or practice safety drills below.</p>
                </div>
            </div>

            {/* TOP SECTION: REAL EMERGENCY CALLS & FAMILY CONTACTS */}
            <div className="em-real-grid anim-fade-up">
                {/* Card 1: Real 999 SOS */}
                <div className="em-sos-card">
                    <div className="em-sos-head">
                        <ShieldAlert size={24} />
                        <div>
                            <span className="panel-eyebrow" style={{ color: '#b91c1c' }}>REAL EMERGENCY · DIRECT DIAL</span>
                            <h2>National Emergency Service</h2>
                        </div>
                    </div>
                    <p style={{ fontWeight: 600, margin: '8px 0 14px' }}>
                        If you are in immediate danger, contact local emergency services directly.
                    </p>
                    <button
                        type="button"
                        className="btn danger"
                        style={{ width: '100%', minHeight: '4.4rem', fontSize: '1.35rem' }}
                        onClick={() => callRealNumber('National Emergency Service', '999')}
                    >
                        <Phone size={24} aria-hidden /> Call 999 (Bangladesh)
                    </button>
                    <p className="soft" style={{ fontSize: '0.82rem', marginTop: '10px' }}>
                        EverMate asks for confirmation first, then opens your phone&apos;s dialer so you never call by mistake.
                    </p>
                </div>

                {/* Card 2: My Family Contacts */}
                <section className="em-family-card">
                    <div className="em-sos-head">
                        <Users size={22} />
                        <div>
                            <span className="panel-eyebrow">TRUSTED CONTACTS</span>
                            <h2>My People</h2>
                        </div>
                    </div>

                    {contacts.length === 0 ? (
                        <div className="em-empty-contacts">
                            <p className="soft">No family contacts saved yet. Add your trusted family members so you can call them with one tap.</p>
                            <Link to="/family" className="btn btn-outline sm" style={{ marginTop: '8px' }}>
                                + Add Contacts in Family Connect
                            </Link>
                        </div>
                    ) : (
                        <div className="em-contact-list">
                            {contacts.map((c) => (
                                <div className="em-contact-item" key={c.id}>
                                    <div>
                                        <strong>{c.name}</strong>
                                        <span className="soft" style={{ display: 'block', fontSize: '0.82rem' }}>
                      {c.relation} · {c.phone}
                    </span>
                                    </div>
                                    <button
                                        type="button"
                                        className="btn btn-primary sm"
                                        onClick={() => callRealNumber(c.name, c.phone)}
                                    >
                                        <Phone size={17} aria-hidden /> Call
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                </section>
            </div>

            {/* BOTTOM SECTION: SAFE EMERGENCY SITUATION SIMULATION */}
            <section className="sim-stage-card anim-fade-up" style={{ marginTop: '1.5rem' }}>
                <div className="sim-box">
                    <div className="sim-box-header">
                        <div>
                            <span className="panel-eyebrow">SAFE PRACTICE SANDBOX · ZERO REAL CALLS</span>
                            <h2>Emergency Situation Simulation</h2>
                        </div>

                        <div className="row">
                            <button
                                type="button"
                                className={'btn sm ' + (emTab === 'drills' ? 'btn-primary' : 'btn-outline')}
                                onClick={() => setEmTab('drills')}
                            >
                                <Flame size={15} /> Safety Drills
                            </button>
                            <button
                                type="button"
                                className={'btn sm ' + (emTab === 'call999' ? 'btn-primary' : 'btn-outline')}
                                onClick={() => {
                                    setEmTab('call999');
                                    setEmCallStage('dial');
                                    setEmDialInput('');
                                }}
                            >
                                <Phone size={15} /> 999 Call Practice
                            </button>
                            <button type="button" className="btn ghost sm" onClick={resetPractice}>
                                <RotateCcw size={15} /> Reset
                            </button>
                        </div>
                    </div>

                    <div className="atm-guide-bar">
                        <ShieldCheck size={18} />
                        <span>Practice Mode: No real emergency service call will be placed from the simulator below.</span>
                    </div>

                    {emTab === 'drills' && (
                        <div className="em-drill-wrap anim-fade-up">
                            <div className="em-topic-pills">
                                {EMERGENCY_DRILLS.map((d, i) => (
                                    <button
                                        type="button"
                                        key={d.id}
                                        className={'em-pill ' + (drillIdx === i ? 'active' : '')}
                                        onClick={() => {
                                            setDrillIdx(i);
                                            setDrillChoice(null);
                                        }}
                                    >
                                        {d.id === 'fire' && <Flame size={15} />}
                                        {d.id === 'earthquake' && <AlertTriangle size={15} />}
                                        {d.id === 'firstaid' && <HeartPulse size={15} />}
                                        {d.label}
                                    </button>
                                ))}
                            </div>

                            <div className="em-scene-card">
                                <span className="em-scene-tag">SITUATION {drillIdx + 1} OF {EMERGENCY_DRILLS.length}</span>
                                <h3>{currentDrill.situation}</h3>
                                <p className="soft">Tap the safest action below:</p>

                                <div className="em-options-list">
                                    {currentDrill.options.map((opt) => {
                                        const picked = drillChoice?.id === opt.id;
                                        return (
                                            <button
                                                type="button"
                                                key={opt.id}
                                                onClick={() => handleSelectDrillOption(opt)}
                                                className={
                                                    'em-option-btn ' +
                                                    (picked ? (opt.correct ? 'opt-correct' : 'opt-wrong') : '')
                                                }
                                            >
                                                <span className="em-opt-letter">{opt.id.toUpperCase()}</span>
                                                <span>{opt.text}</span>
                                            </button>
                                        );
                                    })}
                                </div>

                                {drillChoice && (
                                    <div className={'sms-analysis-card ' + (drillChoice.correct ? 'good' : 'warn')} style={{ marginTop: '14px' }}>
                                        <div className="sms-analysis-title">
                                            {drillChoice.correct ? (
                                                <><CheckCircle2 size={20} /> <strong>Safe Choice! Well Done.</strong></>
                                            ) : (
                                                <><AlertTriangle size={20} /> <strong>Unsafe Action — Remember This:</strong></>
                                            )}
                                        </div>
                                        <p style={{ margin: '4px 0 10px', fontSize: '0.88rem' }}>{currentDrill.feedback}</p>
                                        {drillIdx < EMERGENCY_DRILLS.length - 1 && (
                                            <button
                                                type="button"
                                                className="btn btn-primary sm"
                                                onClick={() => {
                                                    setDrillIdx(drillIdx + 1);
                                                    setDrillChoice(null);
                                                }}
                                            >
                                                Next Emergency Situation <ArrowRight size={15} />
                                            </button>
                                        )}
                                    </div>
                                )}
                            </div>
                        </div>
                    )}

                    {emTab === 'call999' && (
                        <div className="em-999-box anim-fade-up">
                            {emCallStage === 'dial' && (
                                <div className="em-dialer-card">
                  <span className="bp-badge" style={{ background: '#fee2e2', color: '#991b1b' }}>
                    SIMULATED 999 HELPLINE · NO REAL CALL
                  </span>
                                    <div className="em-dial-display">{emDialInput || '999'}</div>
                                    <div className="wa-numpad-preview">
                                        {['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '⌫'].map((k) => (
                                            <button
                                                type="button"
                                                key={k}
                                                className="wa-pad-key"
                                                onClick={() => {
                                                    if (k === '⌫') setEmDialInput((v) => v.slice(0, -1));
                                                    else if (emDialInput.length < 5) setEmDialInput((v) => v + k);
                                                }}
                                            >
                                                {k}
                                            </button>
                                        ))}
                                    </div>
                                    <button
                                        type="button"
                                        className="btn danger"
                                        style={{ width: '100%', marginTop: '12px' }}
                                        onClick={() => {
                                            setEmCallStage('connected');
                                            markPracticeDone();
                                        }}
                                    >
                                        <Phone size={18} /> Practice Calling {emDialInput || '999'}
                                    </button>
                                </div>
                            )}

                            {emCallStage === 'connected' && (
                                <div className="em-operator-card anim-fade-up">
                                    <div className="call-live-badge">● Simulated 999 Operator Connected</div>
                                    <h3>&ldquo;999 Emergency Helpline (Practice). Which service do you need?&rdquo;</h3>
                                    <p className="soft">Select the emergency type and practice telling your clear address:</p>

                                    <div className="em-topic-pills" style={{ justifyContent: 'center' }}>
                                        {['Fire Service', 'Ambulance (Medical)', 'Police Help'].map((srv) => (
                                            <button
                                                type="button"
                                                key={srv}
                                                className={'em-pill ' + (emServiceType === srv ? 'active' : '')}
                                                onClick={() => setEmServiceType(srv)}
                                            >
                                                {srv}
                                            </button>
                                        ))}
                                    </div>

                                    <div className="em-script-tip">
                                        <strong>What to say calmly:</strong>
                                        <p>
                                            &ldquo;I need <strong>{emServiceType}</strong>. My address is House 14, Road 6, Dhanmondi, Dhaka. My phone number is 01711-000000.&rdquo;
                                        </p>
                                    </div>

                                    <button type="button" className="btn btn-primary" onClick={() => setEmCallStage('done')}>
                                        Complete Practice Call
                                    </button>
                                </div>
                            )}

                            {emCallStage === 'done' && (
                                <div className="sim-success-panel anim-fade-up">
                                    <CheckCircle2 size={42} />
                                    <h3>Emergency Call Practice Completed!</h3>
                                    <p>You practiced dialing 999 and sharing your emergency service &amp; address calmly.</p>
                                    <button type="button" className="btn btn-outline sm" onClick={() => setEmCallStage('dial')}>
                                        Practice Again
                                    </button>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
}