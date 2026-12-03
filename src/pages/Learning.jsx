import { useState, useEffect } from 'react';
import {
  CreditCard, ShoppingBag, Video, Ticket, ShieldAlert,
  Sparkles, CheckCircle2, ArrowRight, RotateCcw,
  Mic, MicOff, VideoOff, PhoneOff, Phone, ShieldCheck, AlertTriangle, Play,
  Search, MapPin, ShoppingCart, Star, Check, Truck, PackageCheck,
  Volume2, VolumeX, RefreshCw, Lock, Bus, Train, User, Calendar, QrCode,
  ArrowLeft, PhoneIncoming, PhoneOutgoing, MessageSquareWarning, ChevronRight, Hash
} from 'lucide-react';
import useLocal from '../hooks/useLocal.js';

const SCENARIOS = [
  {
    id: 'atm',
    Icon: CreditCard,
    title: 'ATM Cash Withdrawal',
    desc: 'Insert card, type PIN on keypad, choose service, receipt, and collect card & cash.',
    badge: 'Zero Real Money',
    cls: 'learn-green',
  },
  {
    id: 'shopping',
    Icon: ShoppingBag,
    title: 'Online Shopping Mall',
    desc: 'Search items, add to cart, choose Cash on Delivery, and place a safe practice order.',
    badge: 'Safe Practice',
    cls: 'learn-peach',
  },
  {
    id: 'videocall',
    Icon: Video,
    title: 'WhatsApp Video Call',
    desc: 'Open any contact profile, dial a number, make a video call, or answer an incoming call.',
    badge: 'Outgoing & Incoming',
    cls: 'learn-blue',
  },
  {
    id: 'ticket',
    Icon: Ticket,
    title: 'Bus & Train Ticket Booking',
    desc: 'Choose Bus or Train, pick real seats from the seat map, and get your e-ticket.',
    badge: 'Real Seat Map',
    cls: 'learn-lilac',
  },
  {
    id: 'fakesms',
    Icon: ShieldAlert,
    title: 'Fake SMS Detection',
    desc: 'Open realistic phone messages, spot phishing links & PIN scams, and block scammers.',
    badge: 'Real SMS Inbox',
    cls: 'learn-yellow',
  },
];

const MALL_PRODUCTS = [
  {
    id: 'bp-monitor',
    name: 'Digital Blood Pressure Monitor (Large Display)',
    category: 'Health',
    price: 1850,
    mrp: 2200,
    rating: '4.8',
    reviews: '1,240',
    delivery: 'Tomorrow, 10 AM',
    emoji: '🩺',
    tag: 'Best Seller',
  },
  {
    id: 'honey',
    name: 'Pure Sundarbans Natural Honey Jar (500g)',
    category: 'Groceries',
    price: 420,
    mrp: 500,
    rating: '4.7',
    reviews: '865',
    delivery: 'Tomorrow, 10 AM',
    emoji: '🍯',
    tag: "Mall's Choice",
  },
  {
    id: 'pill-box',
    name: '7-Day Morning & Night Weekly Medicine Organizer',
    category: 'Health',
    price: 290,
    mrp: 380,
    rating: '4.9',
    reviews: '2,110',
    delivery: 'Tomorrow, 10 AM',
    emoji: '💊',
    tag: 'Easy Open',
  },
  {
    id: 'flask',
    name: 'Stainless Steel Warm Water Vacuum Flask (1L)',
    category: 'Home',
    price: 750,
    mrp: 950,
    rating: '4.6',
    reviews: '540',
    delivery: 'Friday, 2 PM',
    emoji: '🫖',
    tag: 'Top Rated',
  },
];

const WA_CONTACTS = [
  {
    id: 'amina',
    name: 'Amina (Daughter)',
    phone: '+880 1712-458910',
    avatar: 'A',
    color: '#00a884',
    lastSeen: 'Online',
    preview: 'Abbu, call me on video when you are free!',
    time: '10:15 AM',
    greeting: 'Assalamu Alaikum Abbu! So happy to see you on video call.',
    messages: [
      { from: 'them', text: 'Assalamu Alaikum Abbu! Did you have breakfast?', time: '10:12 AM' },
      { from: 'me', text: 'Walaikum Assalam ma, yes I did.', time: '10:14 AM' },
      { from: 'them', text: 'Tap the camera icon at the top right to video call me!', time: '10:15 AM' },
    ],
  },
  {
    id: 'rafiq',
    name: 'Rafiq (Son)',
    phone: '+880 1819-772340',
    avatar: 'R',
    color: '#0284c7',
    lastSeen: 'Online',
    preview: 'I reached the office safely.',
    time: 'Yesterday',
    greeting: 'Hello Baba! How is your knee pain today? Everything good at home?',
    messages: [
      { from: 'them', text: 'I reached the office safely.', time: 'Yesterday' },
      { from: 'them', text: 'Call me anytime if you need groceries.', time: 'Yesterday' },
    ],
  },
  {
    id: 'doctor',
    name: 'Dr. Mahmud Clinic',
    phone: '+880 1911-334455',
    avatar: 'D',
    color: '#7c3aed',
    lastSeen: 'Available for tele-consult',
    preview: 'Your blood pressure report looks good.',
    time: 'Tuesday',
    greeting: 'Good afternoon! Show me your medicine strip on the camera so I can check the dose.',
    messages: [
      { from: 'them', text: 'Your blood pressure report looks good.', time: 'Tuesday' },
      { from: 'them', text: 'You can start a video consultation from this chat.', time: 'Tuesday' },
    ],
  },
];

const SEAT_ROWS = [
  ['A1', 'A2', 'A3', 'A4'],
  ['B1', 'B2', 'B3', 'B4'],
  ['C1', 'C2', 'C3', 'C4'],
  ['D1', 'D2', 'D3', 'D4'],
  ['E1', 'E2', 'E3', 'E4'],
  ['F1', 'F2', 'F3', 'F4'],
];

const BOOKED_BUS_SEATS = ['A3', 'A4', 'B2', 'C3', 'D1', 'E4'];
const BOOKED_TRAIN_SEATS = ['A1', 'B3', 'B4', 'C2', 'D4', 'F1'];

const REALISTIC_SMS_INBOX = [
  {
    id: 'sms1',
    sender: 'bKash-Alert',
    number: '+8801988-441092',
    time: '11:42 AM',
    tag: 'Suspicious',
    text: 'URGENT NOTICE: Your bKash account will be PERMANENTLY BLOCKED today due to incomplete KYC. Update your 5-digit PIN & OTP immediately here: http://bkash-kyc-update.xyz/verify',
    isScam: true,
    redFlags: [
      'Sent from a personal 11-digit mobile number (+8801988...) instead of official "bKash" sender ID.',
      'Asks for your secret 5-digit PIN and OTP — bKash NEVER asks for PIN or OTP.',
      'Uses fear ("PERMANENTLY BLOCKED") and a fake website link (.xyz).',
    ],
  },
  {
    id: 'sms2',
    sender: 'Dr. Rahman',
    number: 'Dhanmondi Clinic',
    time: '10:15 AM',
    tag: 'Verified',
    text: 'Dear Patient, your follow-up appointment with Dr. Rahman is confirmed for tomorrow at 10:30 AM (Room 302). Please bring your previous prescription. Helpline: 09612-001122.',
    isScam: false,
    redFlags: [
      'Normal clinic appointment reminder with room number and time.',
      'Does NOT ask for money, bank details, PIN, or secret OTP codes.',
      'Contains no suspicious clickable links.',
    ],
  },
  {
    id: 'sms3',
    sender: 'BD-POST-PKG',
    number: '+8801640-992811',
    time: 'Yesterday',
    tag: 'Suspicious',
    text: 'Your international parcel #BD9921 is held at Dhaka Customs. Pay Tk 150 clearance fee within 2 hours using your Visa/ATM card at http://bdpost-fee.info or parcel will be returned.',
    isScam: true,
    redFlags: [
      'Creates false 2-hour panic so you pay without thinking.',
      'Asks you to enter ATM/Visa card details on an unofficial ".info" link.',
      'Real post offices do not collect customs fees via random mobile numbers.',
    ],
  },
  {
    id: 'sms4',
    sender: 'SonaliBank',
    number: '16639',
    time: 'Dec 1',
    tag: 'Bank Notice',
    text: 'Dear Customer, Tk 5,000.00 has been credited to your A/C ***4821 on 01-Dec-2026. Available Balance: Tk 25,000.00. For queries call 16639. Never share your PIN/OTP with anyone.',
    isScam: false,
    redFlags: [
      'Sent from official bank shortcode (16639) with masked account number (***4821).',
      'Only informs you of your balance and reminds you NOT to share PIN/OTP.',
      'Contains zero external links or requests for personal info.',
    ],
  },
];

export default function Learning() {
  const [activeSim, setActiveSim] = useState('videocall');
  const [completed, setCompleted] = useLocal('EverMate.sim.completed', []);

  // Realistic ATM Machine State
  const [atmStep, setAtmStep] = useState('idle');
  const [atmPin, setAtmPin] = useState('');
  const [atmAmount, setAtmAmount] = useState(2000);
  const [wantReceipt, setWantReceipt] = useState(true);
  const [atmMsg, setAtmMsg] = useState('');
  const [balance, setBalance] = useState(25000);

  // Shopping Mall Simulator State
  const [mallStep, setMallStep] = useState('browse');
  const [mallSearch, setMallSearch] = useState('');
  const [mallCat, setMallCat] = useState('All');
  const [mallCart, setMallCart] = useState([MALL_PRODUCTS[0]]);
  const [payMethod, setPayMethod] = useState('cod');

  // WhatsApp-Style Video Call State (Outgoing + Incoming + Individual Contact Chat)
  // waScreen: 'chats' | 'chat_detail' | 'dialer' | 'ringing_in' | 'calling_out' | 'connected' | 'ended'
  const [waScreen, setWaScreen] = useState('chats');
  const [selectedContact, setSelectedContact] = useState(WA_CONTACTS[0]);
  const [customDialNumber, setCustomDialNumber] = useState('');
  const [micOn, setMicOn] = useState(true);
  const [camOn, setCamOn] = useState(true);
  const [speakerOn, setSpeakerOn] = useState(true);
  const [frontCam, setFrontCam] = useState(true);
  const [callSeconds, setCallSeconds] = useState(0);
  const [callDirection, setCallDirection] = useState('outgoing'); // 'outgoing' | 'incoming'

  // Real-Life Bus & Train Ticket Booking State
  const [transportType, setTransportType] = useState('bus');
  const [fromCity, setFromCity] = useState('Dhaka');
  const [toCity, setToCity] = useState('Chattogram');
  const [travelDate, setTravelDate] = useState('2026-12-10');
  const [ticketStep, setTicketStep] = useState('search');
  const [selectedSeats, setSelectedSeats] = useState(['B1']);
  const [passengerName, setPassengerName] = useState('Abdul Karim');
  const [passengerPhone, setPassengerPhone] = useState('01711-000000');
  const [boardingPoint, setBoardingPoint] = useState('Gabtoli Bus Counter (08:30 AM)');

  // Realistic Phone SMS Inbox State
  const [selectedSmsId, setSelectedSmsId] = useState('sms1');
  const [smsVerdicts, setSmsVerdicts] = useState({}); // { [id]: { userSaidScam, isCorrect } }

  // Live Call Timer when connected
  useEffect(() => {
    if (waScreen !== 'connected') {
      setCallSeconds(0);
      return;
    }
    const timer = setInterval(() => {
      setCallSeconds((s) => s + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [waScreen]);

  // Auto-connect Outgoing Call after 2 seconds of "Ringing..."
  useEffect(() => {
    if (waScreen !== 'calling_out') return;
    const t = setTimeout(() => {
      setWaScreen('connected');
      markComplete('videocall');
    }, 2200);
    return () => clearTimeout(t);
  }, [waScreen]);

  const formatTimer = (sec) => {
    const m = String(Math.floor(sec / 60)).padStart(2, '0');
    const s = String(sec % 60).padStart(2, '0');
    return `${m}:${s}`;
  };

  const markComplete = (id) => {
    if (!completed.includes(id)) {
      setCompleted([...completed, id]);
    }
  };

  const resetAtm = () => {
    setAtmStep('idle');
    setAtmPin('');
    setAtmAmount(2000);
    setWantReceipt(true);
    setAtmMsg('');
  };

  const resetMall = () => {
    setMallStep('browse');
    setMallSearch('');
    setMallCat('All');
    setMallCart([MALL_PRODUCTS[0]]);
    setPayMethod('cod');
  };

  const resetCall = (mode = 'chats') => {
    setWaScreen(mode);
    setMicOn(true);
    setCamOn(true);
    setSpeakerOn(true);
    setFrontCam(true);
    setCallSeconds(0);
  };

  const resetTicket = () => {
    setTicketStep('search');
    setSelectedSeats(['B1']);
  };

  const selectScenario = (id) => {
    setActiveSim(id);
    resetAtm();
    resetMall();
    resetCall('chats');
    resetTicket();
    setSelectedSmsId('sms1');
    setSmsVerdicts({});
  };

  // WhatsApp Call Triggers
  const openContactChat = (contact) => {
    setSelectedContact(contact);
    setWaScreen('chat_detail');
  };

  const startOutgoingVideoCall = (contact) => {
    setSelectedContact(contact);
    setCallDirection('outgoing');
    setMicOn(true);
    setCamOn(true);
    setSpeakerOn(true);
    setWaScreen('calling_out');
  };

  const startDialedCall = (e) => {
    e.preventDefault();
    if (!customDialNumber.trim()) return;
    const dialedContact = {
      id: 'dialed',
      name: customDialNumber.trim(),
      phone: customDialNumber.trim(),
      avatar: '#',
      color: '#00a884',
      lastSeen: 'WhatsApp Video',
      greeting: 'Assalamu Alaikum! Connected to your dialed number.',
      messages: [],
    };
    startOutgoingVideoCall(dialedContact);
  };

  const triggerIncomingSimulation = () => {
    setSelectedContact(WA_CONTACTS[0]);
    setCallDirection('incoming');
    setMicOn(true);
    setCamOn(true);
    setSpeakerOn(true);
    setWaScreen('ringing_in');
  };

  // ATM Hardware Actions
  const handleInsertCard = () => {
    if (atmStep !== 'idle') return;
    setAtmStep('card_inserting');
    setAtmMsg('');
    setTimeout(() => setAtmStep('pin'), 900);
  };

  const handleKeypadDigit = (digit) => {
    if (atmStep !== 'pin') return;
    if (atmPin.length < 4) {
      setAtmPin((p) => p + digit);
      setAtmMsg('');
    }
  };

  const handleKeypadClear = () => {
    if (atmStep === 'pin') {
      setAtmPin((p) => p.slice(0, -1));
      setAtmMsg('');
    }
  };

  const handleKeypadCancel = () => {
    if (atmStep === 'idle') return;
    setAtmMsg('Transaction cancelled. Please take your card.');
    setAtmStep('card_eject');
  };

  const handleKeypadEnter = () => {
    if (atmStep !== 'pin') return;
    if (atmPin.length < 4) {
      setAtmMsg('Enter 4-digit PIN (e.g. 1234)');
      return;
    }
    setAtmMsg('');
    setAtmStep('service');
  };

  const startWithdrawalFlow = (amt, receiptChoice) => {
    setAtmAmount(amt);
    setWantReceipt(receiptChoice);
    setAtmStep('processing');
    setTimeout(() => {
      setBalance((b) => Math.max(0, b - amt));
      setAtmStep('card_eject');
    }, 1200);
  };

  const handleTakeReturnedCard = () => {
    if (atmMsg.includes('cancelled')) {
      resetAtm();
      return;
    }
    setAtmStep('cash_dispense');
  };

  const handleTakeCash = () => {
    setAtmStep('done');
    markComplete('atm');
  };

  const triggerSideButton = (side) => {
    if (atmStep === 'service') {
      if (side === 'R1') setAtmStep('amount');
      if (side === 'R2') setAtmStep('balance');
      if (side === 'R3') {
        setAtmAmount(2000);
        setAtmStep('receipt_ask');
      }
      if (side === 'L4') handleKeypadCancel();
    } else if (atmStep === 'balance') {
      if (side === 'R1') setAtmStep('amount');
      if (side === 'L4') handleKeypadCancel();
    } else if (atmStep === 'amount') {
      if (side === 'L1') { setAtmAmount(1000); setAtmStep('receipt_ask'); }
      if (side === 'L2') { setAtmAmount(2000); setAtmStep('receipt_ask'); }
      if (side === 'R1') { setAtmAmount(5000); setAtmStep('receipt_ask'); }
      if (side === 'R2') { setAtmAmount(10000); setAtmStep('receipt_ask'); }
      if (side === 'L4') setAtmStep('service');
    } else if (atmStep === 'receipt_ask') {
      if (side === 'R1') startWithdrawalFlow(atmAmount, true);
      if (side === 'R2') startWithdrawalFlow(atmAmount, false);
      if (side === 'L4') setAtmStep('amount');
    }
  };

  // Shopping Mall Actions
  const addToMallCart = (product) => {
    if (!mallCart.some((p) => p.id === product.id)) {
      setMallCart([...mallCart, product]);
    }
  };

  const removeFromMallCart = (id) => {
    setMallCart(mallCart.filter((p) => p.id !== id));
  };

  const buyNowMall = (product) => {
    addToMallCart(product);
    setMallStep('checkout');
  };

  const mallSubtotal = mallCart.reduce((sum, item) => sum + item.price, 0);

  const filteredMallProducts = MALL_PRODUCTS.filter((p) => {
    const matchCat = mallCat === 'All' || p.category === mallCat;
    const matchSearch = p.name.toLowerCase().includes(mallSearch.toLowerCase());
    return matchCat && matchSearch;
  });

  // Ticket Seat Map Helpers
  const bookedSeats = transportType === 'bus' ? BOOKED_BUS_SEATS : BOOKED_TRAIN_SEATS;
  const seatFare = transportType === 'bus' ? 850 : 650;
  const totalTicketFare = selectedSeats.length * seatFare;

  const toggleSeatSelection = (seatId) => {
    if (bookedSeats.includes(seatId)) return;
    if (selectedSeats.includes(seatId)) {
      setSelectedSeats(selectedSeats.filter((s) => s !== seatId));
    } else {
      if (selectedSeats.length >= 4) return;
      setSelectedSeats([...selectedSeats, seatId]);
    }
  };

  // Realistic SMS Verdict Handler
  const activeSms = REALISTIC_SMS_INBOX.find((m) => m.id === selectedSmsId) || REALISTIC_SMS_INBOX[0];
  const currentVerdict = smsVerdicts[activeSms.id];

  const evaluateSms = (userSaysScam) => {
    const isCorrect = userSaysScam === activeSms.isScam;
    const updated = { ...smsVerdicts, [activeSms.id]: { userSaysScam, isCorrect } };
    setSmsVerdicts(updated);
    if (Object.keys(updated).length >= 2) {
      markComplete('fakesms');
    }
  };

  return (
      <div className="standard-page">
        <div className="page-heading">
          <div>
            <div className="eyebrow">INTERACTIVE SIMULATION SYSTEM</div>
            <h1>Practice Without Risk</h1>
            <p>Learn everyday digital tasks in a safe sandbox — no real money or real accounts are used.</p>
          </div>
          <div className="sim-progress-pill">
            <Sparkles size={16} />
            <span>{completed.length} / {SCENARIOS.length} Practiced</span>
          </div>
        </div>

        {/* Zero-Risk Guarantee Banner */}
        <div className="learning-banner anim-fade-up">
          <div>
            <span className="panel-eyebrow">100% SAFE PRACTICE MODE</span>
            <h2>Try real-life apps<br />with zero risk.</h2>
            <p>
              Practice using a real ATM machine, shopping online, making &amp; receiving video calls, or spotting fake SMS alerts.
            </p>
          </div>
          <div className="sim-shield-badge">
            <ShieldCheck size={34} />
            <strong>Safe Sandbox</strong>
            <small>No real transactions</small>
          </div>
        </div>

        {/* Scenario Selector Cards */}
        <div className="section-title-row">
          <div>
            <h2>Choose a Practice Scenario</h2>
            <p>Tap any card below to launch its interactive simulator.</p>
          </div>
        </div>

        <div className="sim-selector-grid">
          {SCENARIOS.map(({ id, Icon, title, desc, badge, cls }) => {
            const isSelected = activeSim === id;
            const isDone = completed.includes(id);
            return (
                <button
                    type="button"
                    key={id}
                    onClick={() => selectScenario(id)}
                    className={'sim-select-card ' + (isSelected ? 'sim-active' : '')}
                >
                  <div className="sim-card-top">
                    <div className={'learning-icon ' + cls}><Icon size={23} /></div>
                    {isDone ? (
                        <span className="sim-done-tag"><CheckCircle2 size={14} /> Done</span>
                    ) : (
                        <span className="sim-badge-tag">{badge}</span>
                    )}
                  </div>
                  <h3>{title}</h3>
                  <p>{desc}</p>
                  <span className="sim-launch-link">
                <Play size={14} /> {isSelected ? 'Currently Practicing' : 'Start Practice'}
              </span>
                </button>
            );
          })}
        </div>

        {/* Interactive Simulator Stage */}
        <section className="sim-stage-card anim-fade-up" key={activeSim}>
          {/* 1. REALISTIC ATM HARDWARE SIMULATOR */}
          {activeSim === 'atm' && (
              <div className="sim-box">
                <div className="sim-box-header">
                  <div>
                    <span className="panel-eyebrow">REALISTIC ATM MACHINE · DEMO SANDBOX</span>
                    <h2>Practice Real-Life ATM Machine</h2>
                  </div>
                  <button type="button" className="btn ghost sm" onClick={resetAtm}>
                    <RotateCcw size={15} /> Reset ATM
                  </button>
                </div>

                <div className="atm-cabinet">
                  <div className="atm-top-hood">
                    <div className="atm-brand-plate">EverMate DEMO BANK · 24H ATM</div>
                    <div className="atm-led-strip" />
                  </div>

                  <div className="atm-upper-bezel">
                    <div className="atm-side-keys">
                      {['L1', 'L2', 'L3', 'L4'].map((k) => (
                          <button
                              type="button"
                              key={k}
                              className="atm-bezel-key"
                              onClick={() => triggerSideButton(k)}
                              aria-label={'Left screen button ' + k}
                          />
                      ))}
                    </div>

                    <div className="atm-crt-screen">
                      {atmStep === 'idle' && (
                          <div className="crt-content anim-fade-up">
                            <div className="crt-header">WELCOME TO EverMate ATM</div>
                            <p className="crt-sub">Please insert your ATM card into the glowing slot on the right →</p>
                            <button type="button" className="crt-action-btn" onClick={handleInsertCard}>
                              Tap Here or Card Slot to Insert Card
                            </button>
                          </div>
                      )}

                      {atmStep === 'card_inserting' && (
                          <div className="crt-content anim-fade-up">
                            <div className="crt-header">READING CARD...</div>
                            <p className="crt-sub">Do not remove your card while reading.</p>
                          </div>
                      )}

                      {atmStep === 'pin' && (
                          <div className="crt-content anim-fade-up">
                            <div className="crt-header">ENTER YOUR 4-DIGIT PIN</div>
                            <div className="crt-pin-boxes">
                              {[0, 1, 2, 3].map((idx) => (
                                  <span key={idx} className="crt-pin-box">
                            {atmPin[idx] ? '●' : ''}
                          </span>
                              ))}
                            </div>
                            <p className="crt-hint">Use keypad below (Demo PIN: <strong>1234</strong>) then press <strong>ENTER</strong></p>
                            {atmMsg && <div className="crt-warn">{atmMsg}</div>}
                          </div>
                      )}

                      {atmStep === 'service' && (
                          <div className="crt-menu-layout anim-fade-up">
                            <div className="crt-header">SELECT TRANSACTION</div>
                            <div className="crt-soft-keys">
                              <div className="crt-col left">
                                <span /><span /><span />
                                <button type="button" className="crt-soft-btn danger-soft" onClick={() => triggerSideButton('L4')}>
                                  ← Cancel / Exit
                                </button>
                              </div>
                              <div className="crt-col right">
                                <button type="button" className="crt-soft-btn" onClick={() => triggerSideButton('R1')}>
                                  Cash Withdrawal →
                                </button>
                                <button type="button" className="crt-soft-btn" onClick={() => triggerSideButton('R2')}>
                                  Balance Inquiry →
                                </button>
                                <button type="button" className="crt-soft-btn" onClick={() => triggerSideButton('R3')}>
                                  Fast Cash (৳2,000) →
                                </button>
                                <span />
                              </div>
                            </div>
                          </div>
                      )}

                      {atmStep === 'balance' && (
                          <div className="crt-menu-layout anim-fade-up">
                            <div className="crt-header">AVAILABLE DEMO BALANCE</div>
                            <div className="crt-balance-val">৳ {balance.toLocaleString()}.00</div>
                            <div className="crt-soft-keys">
                              <div className="crt-col left">
                                <span /><span /><span />
                                <button type="button" className="crt-soft-btn danger-soft" onClick={() => triggerSideButton('L4')}>
                                  ← Exit &amp; Return Card
                                </button>
                              </div>
                              <div className="crt-col right">
                                <button type="button" className="crt-soft-btn" onClick={() => triggerSideButton('R1')}>
                                  Withdraw Cash →
                                </button>
                                <span /><span /><span />
                              </div>
                            </div>
                          </div>
                      )}

                      {atmStep === 'amount' && (
                          <div className="crt-menu-layout anim-fade-up">
                            <div className="crt-header">SELECT WITHDRAWAL AMOUNT</div>
                            <div className="crt-soft-keys">
                              <div className="crt-col left">
                                <button type="button" className="crt-soft-btn" onClick={() => triggerSideButton('L1')}>
                                  ← ৳ 1,000
                                </button>
                                <button type="button" className="crt-soft-btn" onClick={() => triggerSideButton('L2')}>
                                  ← ৳ 2,000
                                </button>
                                <span />
                                <button type="button" className="crt-soft-btn danger-soft" onClick={() => triggerSideButton('L4')}>
                                  ← Back
                                </button>
                              </div>
                              <div className="crt-col right">
                                <button type="button" className="crt-soft-btn" onClick={() => triggerSideButton('R1')}>
                                  ৳ 5,000 →
                                </button>
                                <button type="button" className="crt-soft-btn" onClick={() => triggerSideButton('R2')}>
                                  ৳ 10,000 →
                                </button>
                                <span /><span />
                              </div>
                            </div>
                          </div>
                      )}

                      {atmStep === 'receipt_ask' && (
                          <div className="crt-menu-layout anim-fade-up">
                            <div className="crt-header">DO YOU WANT A PRINTED RECEIPT?</div>
                            <p className="crt-sub">Withdrawal Amount: <strong>৳ {atmAmount.toLocaleString()}</strong></p>
                            <div className="crt-soft-keys">
                              <div className="crt-col left">
                                <span /><span /><span />
                                <button type="button" className="crt-soft-btn danger-soft" onClick={() => triggerSideButton('L4')}>
                                  ← Change Amount
                                </button>
                              </div>
                              <div className="crt-col right">
                                <button type="button" className="crt-soft-btn" onClick={() => triggerSideButton('R1')}>
                                  Yes, Print Receipt →
                                </button>
                                <button type="button" className="crt-soft-btn" onClick={() => triggerSideButton('R2')}>
                                  No Receipt →
                                </button>
                                <span /><span />
                              </div>
                            </div>
                          </div>
                      )}

                      {atmStep === 'processing' && (
                          <div className="crt-content anim-fade-up">
                            <div className="crt-header">PROCESSING TRANSACTION...</div>
                            <p className="crt-sub">Counting virtual notes. Please wait...</p>
                          </div>
                      )}

                      {atmStep === 'card_eject' && (
                          <div className="crt-content anim-fade-up">
                            <div className="crt-header">PLEASE TAKE YOUR CARD FIRST</div>
                            <p className="crt-sub">{atmMsg || 'Your card has returned on the right slot. Tap it to collect before cash comes out.'}</p>
                            <button type="button" className="crt-action-btn" onClick={handleTakeReturnedCard}>
                              Collect Returned Card
                            </button>
                          </div>
                      )}

                      {atmStep === 'cash_dispense' && (
                          <div className="crt-content anim-fade-up">
                            <div className="crt-header">COLLECT YOUR CASH {wantReceipt ? '& RECEIPT' : ''}</div>
                            <p className="crt-sub">Take your <strong>৳ {atmAmount.toLocaleString()}</strong> from the bottom cash slot below ↓</p>
                            <button type="button" className="crt-action-btn" onClick={handleTakeCash}>
                              Collect Cash from Slot
                            </button>
                          </div>
                      )}

                      {atmStep === 'done' && (
                          <div className="crt-content anim-fade-up">
                            <div className="crt-header">THANK YOU FOR USING EverMate ATM</div>
                            <p className="crt-sub">Remaining Demo Balance: <strong>৳ {balance.toLocaleString()}</strong></p>
                            <button type="button" className="crt-action-btn" onClick={resetAtm}>
                              Practice Again
                            </button>
                          </div>
                      )}
                    </div>

                    <div className="atm-side-keys">
                      {['R1', 'R2', 'R3', 'R4'].map((k) => (
                          <button
                              type="button"
                              key={k}
                              className="atm-bezel-key"
                              onClick={() => triggerSideButton(k)}
                              aria-label={'Right screen button ' + k}
                          />
                      ))}
                    </div>
                  </div>

                  <div className="atm-middle-deck">
                    <div className="atm-receipt-unit">
                      <span className="slot-label">RECEIPT</span>
                      <div className="atm-thin-slot" />
                      {wantReceipt && (atmStep === 'cash_dispense' || atmStep === 'done') && (
                          <div className="printed-receipt-paper anim-cash-out">
                            <strong>EverMate DEMO ATM</strong>
                            <span>Paid: ৳{atmAmount.toLocaleString()}</span>
                            <span>Bal: ৳{balance.toLocaleString()}</span>
                          </div>
                      )}
                    </div>

                    <div className="atm-keypad-unit">
                      <div className="atm-num-grid">
                        {['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', ''].map((d, i) =>
                            d !== '' ? (
                                <button type="button" key={i} className="atm-metal-key" onClick={() => handleKeypadDigit(d)}>
                                  {d}
                                </button>
                            ) : (
                                <span key={i} className="atm-metal-key blank" />
                            )
                        )}
                      </div>
                      <div className="atm-fn-col">
                        <button type="button" className="atm-fn-key cancel" onClick={handleKeypadCancel}>CANCEL</button>
                        <button type="button" className="atm-fn-key clear" onClick={handleKeypadClear}>CLEAR</button>
                        <button type="button" className="atm-fn-key enter" onClick={handleKeypadEnter}>ENTER</button>
                      </div>
                    </div>

                    <div className="atm-card-unit">
                      <span className="slot-label">CARD SLOT</span>
                      <button
                          type="button"
                          onClick={atmStep === 'idle' ? handleInsertCard : atmStep === 'card_eject' ? handleTakeReturnedCard : undefined}
                          className={'atm-card-slot-box ' + (atmStep === 'idle' || atmStep === 'card_eject' ? 'glowing' : '')}
                          title="Insert or take ATM card"
                      >
                        <div className="atm-card-mouth" />
                        {(atmStep === 'idle' || atmStep === 'card_inserting' || atmStep === 'card_eject') && (
                            <div className={'demo-plastic-card ' + (atmStep === 'card_inserting' ? 'inserting' : atmStep === 'card_eject' ? 'ejected' : '')}>
                              <span>EverMate CARD</span>
                              <small>{atmStep === 'card_eject' ? 'TAP TO TAKE' : 'TAP TO INSERT'}</small>
                            </div>
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="atm-bottom-dispenser">
                    <div className="cash-dispenser-housing">
                      <span className="cash-badge">৳ 1000</span>
                      <div className="cash-mouth-slot">
                        {atmStep === 'cash_dispense' && (
                            <button type="button" className="dispensed-cash-notes anim-cash-out" onClick={handleTakeCash}>
                              ৳ {atmAmount.toLocaleString()} · TAP TO COLLECT CASH
                            </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
          )}

          {/* 2. SHOPPING MALL SIMULATOR */}
          {activeSim === 'shopping' && (
              <div className="sim-box">
                <div className="sim-box-header">
                  <div>
                    <span className="panel-eyebrow">ONLINE SHOPPING MALL · ZERO REAL PAYMENT</span>
                    <h2>Practice Shopping at EverMate Shopping Mall</h2>
                  </div>
                  <button type="button" className="btn ghost sm" onClick={resetMall}>
                    <RotateCcw size={15} /> Reset Mall
                  </button>
                </div>

                <div className="amz-window">
                  <header className="amz-navbar">
                    <button type="button" className="amz-logo-btn" onClick={() => setMallStep('browse')}>
                      <span className="amz-logo-text">Shopping Mall<small>.demo</small></span>
                      <span className="amz-smile-arc" />
                    </button>

                    <div className="amz-deliver-box">
                      <MapPin size={15} />
                      <div>
                        <small>Deliver to</small>
                        <strong>Home · Dhaka</strong>
                      </div>
                    </div>

                    <div className="amz-search-bar">
                      <select
                          value={mallCat}
                          onChange={(e) => {
                            setMallCat(e.target.value);
                            setMallStep('browse');
                          }}
                          aria-label="Category"
                      >
                        <option value="All">All</option>
                        <option value="Health">Health</option>
                        <option value="Groceries">Groceries</option>
                        <option value="Home">Home</option>
                      </select>
                      <input
                          value={mallSearch}
                          onChange={(e) => {
                            setMallSearch(e.target.value);
                            setMallStep('browse');
                          }}
                          placeholder="Search Shopping Mall (e.g., BP Monitor, Honey...)"
                      />
                      <button type="button" className="amz-search-btn" onClick={() => setMallStep('browse')} aria-label="Search">
                        <Search size={18} />
                      </button>
                    </div>

                    <button type="button" className="amz-cart-btn" onClick={() => setMallStep('cart')}>
                      <div className="amz-cart-icon-wrap">
                        <ShoppingCart size={24} />
                        <span className="amz-cart-count">{mallCart.length}</span>
                      </div>
                      <strong>Cart</strong>
                    </button>
                  </header>

                  <div className="amz-subnav">
                    {['All', 'Health', 'Groceries', 'Home'].map((cat) => (
                        <button
                            type="button"
                            key={cat}
                            className={'amz-sub-link ' + (mallCat === cat && mallStep === 'browse' ? 'active' : '')}
                            onClick={() => {
                              setMallCat(cat);
                              setMallStep('browse');
                            }}
                        >
                          {cat === 'All' ? 'All Products' : cat}
                        </button>
                    ))}
                    <button type="button" className="amz-sub-link safe-tag" onClick={() => setMallStep('cart')}>
                      ✓ Cash on Delivery Available
                    </button>
                  </div>

                  {mallStep === 'browse' && (
                      <div className="amz-body anim-fade-up">
                        <div className="amz-deal-strip">
                          <span><strong>Practice Deals for Seniors</strong> · Tap &ldquo;Add to Cart&rdquo; or &ldquo;Buy Now&rdquo; to try ordering</span>
                          {mallCart.length > 0 && (
                              <button type="button" className="amz-yellow-btn sm" onClick={() => setMallStep('cart')}>
                                Go to Cart ({mallCart.length}) →
                              </button>
                          )}
                        </div>

                        <div className="amz-product-grid">
                          {filteredMallProducts.map((prod) => {
                            const inCart = mallCart.some((c) => c.id === prod.id);
                            return (
                                <article key={prod.id} className="amz-product-card">
                                  <span className="amz-best-badge">{prod.tag}</span>
                                  <div className="amz-prod-thumb">{prod.emoji}</div>
                                  <h3 className="amz-prod-title">{prod.name}</h3>
                                  <div className="amz-rating-row">
                            <span className="amz-stars">
                              {[1, 2, 3, 4, 5].map((s) => (
                                  <Star key={s} size={13} fill="#ffa41c" color="#ffa41c" />
                              ))}
                            </span>
                                    <small>{prod.rating} ({prod.reviews})</small>
                                  </div>
                                  <div className="amz-price-row">
                                    <span className="amz-currency">৳</span>
                                    <strong>{prod.price.toLocaleString()}</strong>
                                    <del>M.R.P: ৳{prod.mrp.toLocaleString()}</del>
                                  </div>
                                  <div className="amz-prime-row">
                                    <span className="amz-prime-check"><Check size={12} />Express</span>
                                    <small>FREE delivery <strong>{prod.delivery}</strong></small>
                                  </div>
                                  <div className="amz-stock">In Stock</div>

                                  <div className="amz-card-actions">
                                    <button
                                        type="button"
                                        className={'amz-yellow-btn ' + (inCart ? 'added' : '')}
                                        onClick={() => addToMallCart(prod)}
                                    >
                                      {inCart ? 'Added to Cart ✓' : 'Add to Cart'}
                                    </button>
                                    <button type="button" className="amz-orange-btn" onClick={() => buyNowMall(prod)}>
                                      Buy Now
                                    </button>
                                  </div>
                                </article>
                            );
                          })}
                        </div>
                      </div>
                  )}

                  {mallStep === 'cart' && (
                      <div className="amz-body amz-cart-layout anim-fade-up">
                        <div className="amz-cart-box">
                          <div className="amz-cart-head">
                            <h3>Shopping Cart</h3>
                            <span>Price</span>
                          </div>
                          {mallCart.length === 0 ? (
                              <div className="amz-empty-cart">
                                <p>Your Shopping Mall Cart is empty.</p>
                                <button type="button" className="amz-yellow-btn" onClick={() => setMallStep('browse')}>
                                  Browse Products
                                </button>
                              </div>
                          ) : (
                              mallCart.map((item) => (
                                  <div key={item.id} className="amz-cart-item">
                                    <div className="amz-cart-emoji">{item.emoji}</div>
                                    <div className="amz-cart-info">
                                      <strong>{item.name}</strong>
                                      <small className="amz-stock">In Stock · Eligible for FREE Shipping</small>
                                      <button type="button" className="amz-delete-link" onClick={() => removeFromMallCart(item.id)}>
                                        Delete
                                      </button>
                                    </div>
                                    <div className="amz-cart-price">৳{item.price.toLocaleString()}</div>
                                  </div>
                              ))
                          )}
                        </div>

                        {mallCart.length > 0 && (
                            <div className="amz-subtotal-box">
                              <div className="amz-free-deliv-note">
                                <CheckCircle2 size={16} /> Your order qualifies for <strong>FREE Delivery</strong>.
                              </div>
                              <div className="amz-sub-total">
                                Subtotal ({mallCart.length} item{mallCart.length > 1 ? 's' : ''}):{' '}
                                <strong>৳{mallSubtotal.toLocaleString()}</strong>
                              </div>
                              <button type="button" className="amz-yellow-btn full" onClick={() => setMallStep('checkout')}>
                                Proceed to Buy ({mallCart.length} item{mallCart.length > 1 ? 's' : ''})
                              </button>
                              <button type="button" className="amz-link-back" onClick={() => setMallStep('browse')}>
                                ← Continue Shopping
                              </button>
                            </div>
                        )}
                      </div>
                  )}

                  {mallStep === 'checkout' && (
                      <div className="amz-body amz-cart-layout anim-fade-up">
                        <div className="amz-cart-box">
                          <div className="amz-checkout-sec">
                            <h4>1. Delivery Address</h4>
                            <p><strong>Home Residence</strong> · House 14, Road 6, Dhanmondi, Dhaka</p>
                          </div>
                          <div className="amz-checkout-sec">
                            <h4>2. Select a Payment Method</h4>
                            <label className={'amz-pay-option ' + (payMethod === 'cod' ? 'selected' : '')}>
                              <input type="radio" name="mallpay" checked={payMethod === 'cod'} onChange={() => setPayMethod('cod')} />
                              <div>
                                <strong>Cash on Delivery (Pay when parcel arrives)</strong>
                                <small>Recommended &amp; safest — no PIN, OTP, or bank card needed online.</small>
                              </div>
                            </label>
                            <label className={'amz-pay-option ' + (payMethod === 'demo_card' ? 'selected' : '')}>
                              <input type="radio" name="mallpay" checked={payMethod === 'demo_card'} onChange={() => setPayMethod('demo_card')} />
                              <div>
                                <strong>Demo Practice Wallet (৳0 Real Charge)</strong>
                                <small>Practice digital checkout without touching real money.</small>
                              </div>
                            </label>
                          </div>
                        </div>

                        <div className="amz-subtotal-box">
                          <button
                              type="button"
                              className="amz-orange-btn full"
                              onClick={() => {
                                setMallStep('confirmed');
                                markComplete('shopping');
                              }}
                          >
                            Place Your Practice Order
                          </button>
                          <div className="amz-order-summary">
                            <h4>Order Summary</h4>
                            <div><span>Items:</span><span>৳{mallSubtotal.toLocaleString()}</span></div>
                            <div><span>Delivery:</span><span>৳0 (FREE)</span></div>
                            <div className="amz-total-line">
                              <strong>Order Total:</strong>
                              <strong>৳{mallSubtotal.toLocaleString()}</strong>
                            </div>
                          </div>
                          <button type="button" className="amz-link-back" onClick={() => setMallStep('cart')}>
                            ← Back to Cart
                          </button>
                        </div>
                      </div>
                  )}

                  {mallStep === 'confirmed' && (
                      <div className="amz-body anim-fade-up">
                        <div className="amz-confirm-card">
                          <div className="amz-confirm-head">
                            <PackageCheck size={34} />
                            <div>
                              <h3>Order placed, thank you!</h3>
                              <p>Confirmation has been sent to your Shopping Mall practice account. No real money was charged.</p>
                            </div>
                          </div>
                          <div className="amz-confirm-meta">
                            <div>
                              <Truck size={18} />
                              <span>Estimated Delivery: <strong>Tomorrow by 10:00 AM</strong></span>
                            </div>
                            <div>
                              <ShieldCheck size={18} />
                              <span>Payment: <strong>{payMethod === 'cod' ? 'Cash on Delivery' : 'Demo Practice Wallet'}</strong></span>
                            </div>
                          </div>
                          <button type="button" className="amz-yellow-btn" onClick={resetMall}>
                            Practice Shopping Again
                          </button>
                        </div>
                      </div>
                  )}
                </div>
              </div>
          )}

          {/* 3. WHATSAPP-STYLE VIDEO CALL SIMULATOR (Make a Call + Individual Contact ID + Incoming Call) */}
          {activeSim === 'videocall' && (
              <div className="sim-box">
                <div className="sim-box-header">
                  <div>
                    <span className="panel-eyebrow">WHATSAPP-STYLE VIDEO CALL SANDBOX</span>
                    <h2>Practice Making &amp; Receiving Video Calls</h2>
                  </div>

                  {/* Mode Switcher: Outgoing vs Incoming */}
                  <div className="row">
                    <button
                        type="button"
                        className={'btn sm ' + (waScreen !== 'ringing_in' ? 'btn-primary' : 'btn-outline')}
                        onClick={() => resetCall('chats')}
                    >
                      <PhoneOutgoing size={15} /> Make a Call (Contacts)
                    </button>
                    <button
                        type="button"
                        className={'btn sm ' + (waScreen === 'ringing_in' ? 'btn-primary' : 'btn-outline')}
                        onClick={triggerIncomingSimulation}
                    >
                      <PhoneIncoming size={15} /> Simulate Incoming Call
                    </button>
                  </div>
                </div>

                <div className="atm-guide-bar">
                  <Sparkles size={18} />
                  <span>
                {waScreen === 'chats' && 'Tap any person below to open their WhatsApp profile/chat, or tap "Dial Number" to call a phone number.'}
                    {waScreen === 'chat_detail' && `Inside ${selectedContact.name}'s profile (${selectedContact.phone}). Tap the Video Camera icon at the top right to start calling!`}
                    {waScreen === 'dialer' && 'Type any mobile number and press the green Video Call button.'}
                    {waScreen === 'calling_out' && `Calling ${selectedContact.name}... Wait 2 seconds for them to pick up!`}
                    {waScreen === 'ringing_in' && 'Incoming call! Tap the green Accept button on the bottom right to answer.'}
                    {waScreen === 'connected' && 'Connected! Try Speaker, Video On/Off, Mute Mic, or Flip Camera, then tap the red End button.'}
                    {waScreen === 'ended' && 'Call ended! Tap "Back to Chats" to call another person.'}
              </span>
                </div>

                {/* Authentic WhatsApp Phone Frame */}
                <div className="wa-phone-shell">
                  {/* SCREEN A: WHATSAPP CONTACTS / CHATS LIST */}
                  {waScreen === 'chats' && (
                      <div className="wa-light-app anim-fade-up">
                        <div className="wa-app-header">
                          <div>
                            <strong>WhatsApp</strong>
                            <small>Tap a person to open their chat &amp; call</small>
                          </div>
                          <button type="button" className="wa-dial-pill" onClick={() => setWaScreen('dialer')}>
                            <Hash size={14} /> Dial Number
                          </button>
                        </div>

                        <div className="wa-contact-list">
                          {WA_CONTACTS.map((c) => (
                              <div key={c.id} className="wa-contact-row" onClick={() => openContactChat(c)} role="button" tabIndex={0}>
                                <div className="wa-list-avatar" style={{ background: c.color }}>{c.avatar}</div>
                                <div className="wa-list-meta">
                                  <div className="wa-list-top">
                                    <strong>{c.name}</strong>
                                    <small>{c.time}</small>
                                  </div>
                                  <span className="wa-list-phone">{c.phone}</span>
                                  <p>{c.preview}</p>
                                </div>
                                <button
                                    type="button"
                                    className="wa-quick-cam-btn"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      startOutgoingVideoCall(c);
                                    }}
                                    title={'Video call ' + c.name}
                                >
                                  <Video size={18} />
                                </button>
                              </div>
                          ))}
                        </div>

                        <div className="wa-bottom-hint-bar">
                          <span>Tip: Click any contact row to open their individual ID, or click the green camera icon directly.</span>
                        </div>
                      </div>
                  )}

                  {/* SCREEN B: INDIVIDUAL CONTACT CHAT / ID SCREEN */}
                  {waScreen === 'chat_detail' && (
                      <div className="wa-light-app anim-fade-up">
                        <div className="wa-chat-topbar">
                          <button type="button" className="wa-back-icon" onClick={() => setWaScreen('chats')} aria-label="Back to chats">
                            <ArrowLeft size={20} />
                          </button>
                          <div className="wa-list-avatar sm" style={{ background: selectedContact.color }}>
                            {selectedContact.avatar}
                          </div>
                          <div className="wa-chat-title">
                            <strong>{selectedContact.name}</strong>
                            <small>{selectedContact.phone} · {selectedContact.lastSeen}</small>
                          </div>
                          <button
                              type="button"
                              className="wa-header-call-btn"
                              onClick={() => startOutgoingVideoCall(selectedContact)}
                              title="Start Video Call"
                          >
                            <Video size={20} />
                          </button>
                        </div>

                        <div className="wa-chat-wallpaper">
                          <div className="wa-id-banner">
                            <span>WhatsApp Contact ID: <strong>{selectedContact.phone}</strong></span>
                          </div>

                          {selectedContact.messages.map((m, idx) => (
                              <div key={idx} className={'wa-msg-bubble ' + (m.from === 'me' ? 'me' : 'them')}>
                                <p>{m.text}</p>
                                <small>{m.time}</small>
                              </div>
                          ))}
                        </div>

                        <div className="wa-chat-footer-cta">
                          <button
                              type="button"
                              className="wa-big-call-cta"
                              onClick={() => startOutgoingVideoCall(selectedContact)}
                          >
                            <Video size={19} /> Video Call {selectedContact.name}
                          </button>
                        </div>
                      </div>
                  )}

                  {/* SCREEN C: DIAL A NEW PHONE NUMBER */}
                  {waScreen === 'dialer' && (
                      <div className="wa-light-app anim-fade-up">
                        <div className="wa-chat-topbar">
                          <button type="button" className="wa-back-icon" onClick={() => setWaScreen('chats')}>
                            <ArrowLeft size={20} />
                          </button>
                          <div className="wa-chat-title">
                            <strong>Enter Phone Number</strong>
                            <small>Call any WhatsApp number</small>
                          </div>
                        </div>

                        <form className="wa-dialer-body" onSubmit={startDialedCall}>
                          <label>Mobile Number (with country code)</label>
                          <input
                              value={customDialNumber}
                              onChange={(e) => setCustomDialNumber(e.target.value)}
                              placeholder="e.g., +880 1711-223344"
                              required
                          />
                          <div className="wa-numpad-preview">
                            {['1', '2', '3', '4', '5', '6', '7', '8', '9', '+', '0', '⌫'].map((k) => (
                                <button
                                    type="button"
                                    key={k}
                                    className="wa-pad-key"
                                    onClick={() => {
                                      if (k === '⌫') setCustomDialNumber((v) => v.slice(0, -1));
                                      else setCustomDialNumber((v) => v + k);
                                    }}
                                >
                                  {k}
                                </button>
                            ))}
                          </div>
                          <button type="submit" className="wa-big-call-cta">
                            <Video size={19} /> Start Video Call
                          </button>
                        </form>
                      </div>
                  )}

                  {/* SCREEN D: OUTGOING RINGING / INCOMING RINGING / LIVE CALL / ENDED */}
                  {(waScreen === 'calling_out' || waScreen === 'ringing_in' || waScreen === 'connected' || waScreen === 'ended') && (
                      <div className="wa-dark-call-stage">
                        <div className="wa-top-bar">
                    <span className="wa-encrypt-pill">
                      <Lock size={11} /> End-to-end encrypted
                    </span>
                          {waScreen === 'connected' && (
                              <span className="wa-timer-pill">{formatTimer(callSeconds)}</span>
                          )}
                        </div>

                        {/* Outgoing Ringing */}
                        {waScreen === 'calling_out' && (
                            <div className="wa-ringing-stage anim-fade-up">
                              <div className="wa-caller-info">
                                <div className="wa-avatar-ring">
                                  <div className="wa-avatar-circle" style={{ background: selectedContact.color }}>
                                    {selectedContact.avatar}
                                  </div>
                                </div>
                                <h3>{selectedContact.name}</h3>
                                <p className="wa-ring-status">{selectedContact.phone}</p>
                                <p className="wa-ring-status" style={{ color: '#25d366', marginTop: '6px' }}>Ringing...</p>
                              </div>

                              <div className="wa-incoming-actions">
                                <div className="wa-action-col">
                                  <button type="button" className="wa-round-btn decline" onClick={() => setWaScreen('ended')}>
                                    <PhoneOff size={26} />
                                  </button>
                                  <span>Cancel</span>
                                </div>
                              </div>
                            </div>
                        )}

                        {/* Incoming Ringing */}
                        {waScreen === 'ringing_in' && (
                            <div className="wa-ringing-stage anim-fade-up">
                              <div className="wa-caller-info">
                                <div className="wa-avatar-ring">
                                  <div className="wa-avatar-circle">{selectedContact.avatar}</div>
                                </div>
                                <h3>{selectedContact.name}</h3>
                                <p className="wa-ring-status">{selectedContact.phone}</p>
                                <p className="wa-ring-status">Incoming WhatsApp video call...</p>
                              </div>

                              <div className="wa-incoming-actions">
                                <div className="wa-action-col">
                                  <button type="button" className="wa-round-btn decline" onClick={() => setWaScreen('ended')}>
                                    <PhoneOff size={26} />
                                  </button>
                                  <span>Decline</span>
                                </div>
                                <div className="wa-action-col">
                                  <button
                                      type="button"
                                      className="wa-round-btn accept"
                                      onClick={() => {
                                        setWaScreen('connected');
                                        markComplete('videocall');
                                      }}
                                  >
                                    <Video size={26} />
                                  </button>
                                  <span>Accept</span>
                                </div>
                              </div>
                            </div>
                        )}

                        {/* Connected Live Video Call */}
                        {waScreen === 'connected' && (
                            <div className="wa-connected-stage anim-fade-up">
                              <div className="wa-remote-view">
                                <div className="wa-remote-avatar" style={{ background: selectedContact.color }}>
                                  {selectedContact.avatar}
                                </div>
                                <h3>{selectedContact.name}</h3>
                                <small style={{ color: '#8696a0', display: 'block', marginBottom: '8px' }}>
                                  {selectedContact.phone} · {callDirection === 'outgoing' ? 'Outgoing Call' : 'Incoming Call'}
                                </small>
                                <div className="wa-speech-bubble">&ldquo;{selectedContact.greeting}&rdquo;</div>
                                <div className="wa-status-chips">
                                  <span>{speakerOn ? '🔊 Speaker ON' : '🔈 Earpiece'}</span>
                                  <span>{micOn ? '🎙️ Mic ON' : '🔇 Muted'}</span>
                                </div>
                              </div>

                              <div className={'wa-pip-card ' + (!camOn ? 'cam-off' : '')}>
                                {camOn ? (
                                    <>
                                      <div className="wa-pip-face">🙂</div>
                                      <small>{frontCam ? 'You (Front Cam)' : 'Back Camera'}</small>
                                    </>
                                ) : (
                                    <>
                                      <VideoOff size={20} />
                                      <small>Camera Off</small>
                                    </>
                                )}
                              </div>

                              <div className="wa-bottom-dock">
                                <button type="button" className={'wa-dock-btn ' + (speakerOn ? 'active' : '')} onClick={() => setSpeakerOn(!speakerOn)} title="Speaker">
                                  {speakerOn ? <Volume2 size={20} /> : <VolumeX size={20} />}
                                </button>
                                <button type="button" className={'wa-dock-btn ' + (!camOn ? 'muted' : '')} onClick={() => setCamOn(!camOn)} title="Toggle Video">
                                  {camOn ? <Video size={20} /> : <VideoOff size={20} />}
                                </button>
                                <button type="button" className={'wa-dock-btn ' + (!micOn ? 'muted' : '')} onClick={() => setMicOn(!micOn)} title="Mute Microphone">
                                  {micOn ? <Mic size={20} /> : <MicOff size={20} />}
                                </button>
                                <button type="button" className="wa-dock-btn" onClick={() => setFrontCam(!frontCam)} title="Flip Camera">
                                  <RefreshCw size={19} />
                                </button>
                                <button type="button" className="wa-dock-btn end-call" onClick={() => setWaScreen('ended')} title="End Call">
                                  <PhoneOff size={21} />
                                </button>
                              </div>
                            </div>
                        )}

                        {/* Ended Screen */}
                        {waScreen === 'ended' && (
                            <div className="wa-ended-stage anim-fade-up">
                              <div className="wa-avatar-circle small" style={{ background: selectedContact.color }}>
                                {selectedContact.avatar}
                              </div>
                              <h3>Call ended</h3>
                              <p>{selectedContact.name} ({selectedContact.phone})</p>
                              <div className="row" style={{ justifyContent: 'center' }}>
                                <button type="button" className="wa-recall-btn" onClick={() => startOutgoingVideoCall(selectedContact)}>
                                  <Phone size={16} /> Call Again
                                </button>
                                <button type="button" className="wa-recall-btn secondary" onClick={() => resetCall('chats')}>
                                  Back to Chats
                                </button>
                              </div>
                            </div>
                        )}
                      </div>
                  )}
                </div>
              </div>
          )}

          {/* 4. REAL-LIFE BUS & TRAIN TICKET BOOKING SIMULATOR */}
          {activeSim === 'ticket' && (
              <div className="sim-box">
                <div className="sim-box-header">
                  <div>
                    <span className="panel-eyebrow">REAL-LIFE E-TICKET PORTAL · BUS &amp; TRAIN</span>
                    <h2>Practice Booking Bus or Train Tickets</h2>
                  </div>
                  <button type="button" className="btn ghost sm" onClick={resetTicket}>
                    <RotateCcw size={15} /> Start Over
                  </button>
                </div>

                {ticketStep === 'search' && (
                    <div className="tkt-portal-card anim-fade-up">
                      <div className="tkt-mode-tabs">
                        <button
                            type="button"
                            className={'tkt-mode-btn ' + (transportType === 'bus' ? 'active' : '')}
                            onClick={() => {
                              setTransportType('bus');
                              setSelectedSeats(['B1']);
                              setBoardingPoint('Gabtoli Bus Counter (08:30 AM)');
                            }}
                        >
                          <Bus size={20} /> Bus Ticket (AC Coach)
                        </button>
                        <button
                            type="button"
                            className={'tkt-mode-btn ' + (transportType === 'train' ? 'active' : '')}
                            onClick={() => {
                              setTransportType('train');
                              setSelectedSeats(['B1']);
                              setBoardingPoint('Kamalapur Railway Station · Platform 3 (08:00 AM)');
                            }}
                        >
                          <Train size={20} /> Train Ticket (Snigdha AC)
                        </button>
                      </div>

                      <div className="tkt-search-grid">
                        <div>
                          <label>From City</label>
                          <select value={fromCity} onChange={(e) => setFromCity(e.target.value)}>
                            <option>Dhaka</option>
                            <option>Manikganj</option>
                            <option>Chattogram</option>
                            <option>Sylhet</option>
                          </select>
                        </div>
                        <div>
                          <label>To City</label>
                          <select value={toCity} onChange={(e) => setToCity(e.target.value)}>
                            <option>Chattogram</option>
                            <option>Sylhet</option>
                            <option>Cox&apos;s Bazar</option>
                            <option>Rajshahi</option>
                          </select>
                        </div>
                        <div>
                          <label>Journey Date</label>
                          <input type="date" value={travelDate} onChange={(e) => setTravelDate(e.target.value)} />
                        </div>
                      </div>

                      <div className="tkt-operator-preview">
                        <div>
                          <strong>
                            {transportType === 'bus'
                                ? 'EverMate Paribahan · Hyundai Universe AC'
                                : 'Subarna Express (702) · Coach KA (Snigdha)'}
                          </strong>
                          <small>{fromCity} → {toCity} · Departure: 08:30 AM · Fare: ৳{seatFare} per seat</small>
                        </div>
                        <button type="button" className="btn btn-primary" onClick={() => setTicketStep('seats')}>
                          View Seat Map <ArrowRight size={17} />
                        </button>
                      </div>
                    </div>
                )}

                {ticketStep === 'seats' && (
                    <div className="tkt-seat-layout-wrap anim-fade-up">
                      <div className="vehicle-chassis">
                        <div className="vehicle-front-cab">
                          <span className="cab-door">DOOR</span>
                          <span className="cab-title">
                      {transportType === 'bus' ? 'BUS FRONT · DRIVER' : 'TRAIN COACH KA · ENGINE SIDE'}
                    </span>
                          <span className="cab-wheel">{transportType === 'bus' ? '🛞 DRIVER' : '🚆 GUARD'}</span>
                        </div>

                        <div className="seat-legend-row">
                          <span><i className="leg-box avail" /> Available</span>
                          <span><i className="leg-box sel" /> Selected</span>
                          <span><i className="leg-box sold" /> Booked</span>
                        </div>

                        <div className="seat-rows-container">
                          {SEAT_ROWS.map((row, rIdx) => (
                              <div key={rIdx} className="vehicle-seat-row">
                                <div className="seat-pair">
                                  {[row[0], row[1]].map((sId) => {
                                    const isSold = bookedSeats.includes(sId);
                                    const isSel = selectedSeats.includes(sId);
                                    return (
                                        <button
                                            type="button"
                                            key={sId}
                                            disabled={isSold}
                                            onClick={() => toggleSeatSelection(sId)}
                                            className={'real-seat-btn ' + (isSold ? 'sold' : isSel ? 'selected' : 'avail')}
                                        >
                                          <span className="seat-headrest" />
                                          <strong>{sId}</strong>
                                        </button>
                                    );
                                  })}
                                </div>

                                <div className="vehicle-aisle">AISLE</div>

                                <div className="seat-pair">
                                  {[row[2], row[3]].map((sId) => {
                                    const isSold = bookedSeats.includes(sId);
                                    const isSel = selectedSeats.includes(sId);
                                    return (
                                        <button
                                            type="button"
                                            key={sId}
                                            disabled={isSold}
                                            onClick={() => toggleSeatSelection(sId)}
                                            className={'real-seat-btn ' + (isSold ? 'sold' : isSel ? 'selected' : 'avail')}
                                        >
                                          <span className="seat-headrest" />
                                          <strong>{sId}</strong>
                                        </button>
                                    );
                                  })}
                                </div>
                              </div>
                          ))}
                        </div>
                      </div>

                      <div className="tkt-summary-card">
                        <h3>Selected Seats Summary</h3>
                        <p className="soft" style={{ fontSize: '0.84rem' }}>
                          {transportType === 'bus' ? 'EverMate Paribahan (AC)' : 'Subarna Express · Coach KA'} · {fromCity} → {toCity}
                        </p>

                        <div className="selected-seats-chips">
                          {selectedSeats.length === 0 ? (
                              <span className="soft">No seat selected yet. Tap a white seat on the left.</span>
                          ) : (
                              selectedSeats.map((s) => (
                                  <span key={s} className="seat-tag-pill">Seat {s} (৳{seatFare})</span>
                              ))
                          )}
                        </div>

                        <div className="tkt-fare-box">
                          <div><span>Selected Seats:</span><strong>{selectedSeats.join(', ') || 'None'}</strong></div>
                          <div><span>Total Practice Fare:</span><strong>৳ {totalTicketFare.toLocaleString()}</strong></div>
                        </div>

                        <div className="row" style={{ marginTop: '14px' }}>
                          <button type="button" className="btn btn-outline sm" onClick={() => setTicketStep('search')}>
                            ← Back
                          </button>
                          <button
                              type="button"
                              className="btn btn-primary"
                              style={{ flex: 1 }}
                              disabled={selectedSeats.length === 0}
                              onClick={() => setTicketStep('passenger')}
                          >
                            Continue to Passenger Info <ArrowRight size={17} />
                          </button>
                        </div>
                      </div>
                    </div>
                )}

                {ticketStep === 'passenger' && (
                    <div className="tkt-portal-card anim-fade-up">
                      <h3>Passenger &amp; Boarding Details</h3>
                      <div className="tkt-search-grid" style={{ marginTop: '10px' }}>
                        <div>
                          <label><User size={14} /> Passenger Full Name</label>
                          <input value={passengerName} onChange={(e) => setPassengerName(e.target.value)} />
                        </div>
                        <div>
                          <label>Mobile Number (For SMS Ticket)</label>
                          <input value={passengerPhone} onChange={(e) => setPassengerPhone(e.target.value)} />
                        </div>
                        <div>
                          <label>Boarding Point</label>
                          <input value={boardingPoint} onChange={(e) => setBoardingPoint(e.target.value)} />
                        </div>
                      </div>

                      <div className="row" style={{ marginTop: '16px' }}>
                        <button type="button" className="btn btn-outline sm" onClick={() => setTicketStep('seats')}>
                          ← Change Seats
                        </button>
                        <button
                            type="button"
                            className="btn btn-primary"
                            onClick={() => {
                              setTicketStep('issued');
                              markComplete('ticket');
                            }}
                        >
                          Confirm &amp; Issue Practice E-Ticket <ArrowRight size={17} />
                        </button>
                      </div>
                    </div>
                )}

                {ticketStep === 'issued' && (
                    <div className="boarding-pass-card anim-fade-up">
                      <div className="bp-header">
                        <div>
                          <span className="bp-badge">CONFIRMED PRACTICE E-TICKET</span>
                          <h3>
                            {transportType === 'bus'
                                ? 'EverMate PARIBAHAN · AC COACH'
                                : 'BANGLADESH RAILWAY · SUBARNA EXPRESS'}
                          </h3>
                        </div>
                        <QrCode size={44} />
                      </div>

                      <div className="bp-route-banner">
                        <div><small>FROM</small><strong>{fromCity}</strong></div>
                        <div className="bp-arrow">
                          {transportType === 'bus' ? <Bus size={22} /> : <Train size={22} />}
                          <span>──────────▶</span>
                        </div>
                        <div><small>TO</small><strong>{toCity}</strong></div>
                      </div>

                      <div className="bp-details-grid">
                        <div><small>PASSENGER</small><strong>{passengerName}</strong></div>
                        <div><small><Calendar size={12} /> DATE</small><strong>{travelDate}</strong></div>
                        <div><small>SEAT NUMBER(S)</small><strong>{selectedSeats.join(', ')}</strong></div>
                        <div><small>TOTAL FARE (DEMO)</small><strong>৳ {totalTicketFare.toLocaleString()} (Paid)</strong></div>
                      </div>

                      <div className="bp-footer">
                        <span>Boarding: <strong>{boardingPoint}</strong></span>
                        <button type="button" className="btn btn-outline sm" onClick={resetTicket}>
                          Book Another Ticket
                        </button>
                      </div>
                    </div>
                )}
              </div>
          )}

          {/* 5. REALISTIC PHONE MESSAGES INBOX (FAKE SMS DETECTION) */}
          {activeSim === 'fakesms' && (
              <div className="sim-box">
                <div className="sim-box-header">
                  <div>
                    <span className="panel-eyebrow">PHONE MESSAGES INBOX · SCAM SHIELD PRACTICE</span>
                    <h2>Check Real SMS Messages &amp; Spot Scams</h2>
                  </div>
                  <button type="button" className="btn ghost sm" onClick={() => setSmsVerdicts({})}>
                    <RotateCcw size={15} /> Reset Inbox
                  </button>
                </div>

                <div className="atm-guide-bar">
                  <Sparkles size={18} />
                  <span>Tap any message on the left inbox to read it, then decide if it is a Fake Scam SMS or a Safe Message.</span>
                </div>

                <div className="sms-app-shell">
                  {/* Left Column: Realistic Phone SMS Inbox List */}
                  <div className="sms-inbox-pane">
                    <div className="sms-inbox-header">
                      <MessageSquareWarning size={18} />
                      <strong>Messages ({REALISTIC_SMS_INBOX.length})</strong>
                    </div>

                    {REALISTIC_SMS_INBOX.map((item) => {
                      const isSelected = item.id === activeSms.id;
                      const checked = smsVerdicts[item.id];
                      return (
                          <button
                              type="button"
                              key={item.id}
                              onClick={() => setSelectedSmsId(item.id)}
                              className={'sms-thread-row ' + (isSelected ? 'active' : '')}
                          >
                            <div className="sms-thread-avatar">
                              {item.sender.slice(0, 2).toUpperCase()}
                            </div>
                            <div className="sms-thread-info">
                              <div className="sms-thread-top">
                                <strong>{item.sender}</strong>
                                <small>{item.time}</small>
                              </div>
                              <span className="sms-thread-num">{item.number}</span>
                              <p>{item.text}</p>
                              {checked && (
                                  <span className={'sms-checked-pill ' + (checked.isCorrect ? 'ok' : 'bad')}>
                            {checked.isCorrect ? '✓ Verified' : '! Reviewed'}
                          </span>
                              )}
                            </div>
                            <ChevronRight size={16} className="sms-chev" />
                          </button>
                      );
                    })}
                  </div>

                  {/* Right Column: Full SMS Thread & Security Analysis */}
                  <div className="sms-thread-view anim-fade-up" key={activeSms.id}>
                    <div className="sms-view-header">
                      <div>
                        <strong>{activeSms.sender}</strong>
                        <small>{activeSms.number} · Text Message (SMS)</small>
                      </div>
                      <span className="sms-time-chip">{activeSms.time}</span>
                    </div>

                    <div className="sms-conversation-area">
                      <div className="sms-received-bubble">
                        <p>{activeSms.text}</p>
                      </div>
                    </div>

                    {!currentVerdict ? (
                        <div className="sms-decision-box">
                          <strong>What should you do with this SMS?</strong>
                          <div className="row" style={{ marginTop: '10px' }}>
                            <button
                                type="button"
                                className="btn danger"
                                style={{ flex: 1 }}
                                onClick={() => evaluateSms(true)}
                            >
                              <AlertTriangle size={18} /> Fake Scam · Block &amp; Delete
                            </button>
                            <button
                                type="button"
                                className="btn btn-primary"
                                style={{ flex: 1 }}
                                onClick={() => evaluateSms(false)}
                            >
                              <ShieldCheck size={18} /> Safe · Keep Message
                            </button>
                          </div>
                        </div>
                    ) : (
                        <div className={'sms-analysis-card ' + (currentVerdict.isCorrect ? 'good' : 'warn')}>
                          <div className="sms-analysis-title">
                            {currentVerdict.isCorrect ? (
                                <><CheckCircle2 size={20} /> <strong>Spot On! Great Safety Check.</strong></>
                            ) : (
                                <><AlertTriangle size={20} /> <strong>Be Careful — Look Closely at the Clues:</strong></>
                            )}
                          </div>
                          <ul className="sms-clue-list">
                            {activeSms.redFlags.map((flag, idx) => (
                                <li key={idx}>{flag}</li>
                            ))}
                          </ul>
                        </div>
                    )}
                  </div>
                </div>
              </div>
          )}
        </section>
      </div>
  );
}