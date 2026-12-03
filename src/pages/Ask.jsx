import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Send,
    ImagePlus,
    ShieldAlert,
    Sparkles,
    MousePointerClick,
    Info,
    FileText,
    Trash2,
    CheckCircle2,
    Eye,
    ArrowRight,
    Volume2,
    Square,
    HelpCircle,
    ShieldCheck,
    ScanText,
    KeyRound,
    CloudSun,
    ExternalLink,
} from 'lucide-react';
import { processEverMateCommand, fetchLiveWeatherReport } from '../utils.js';

const QUICK_SCREEN_QUESTIONS = [
    'Where should I tap next?',
    'Is this screen safe or a scam?',
    'What is this page about?',
    'Explain the buttons simply',
];

const CHAT_KNOWLEDGE = [
    [
        ['whatsapp', 'video call', 'voice message'],
        '1. Open WhatsApp and tap your family member’s name.\n2. To video call, tap the small camera icon at the top-right.\n3. To send a voice message, hold the green microphone at the bottom-right while speaking, then let go.',
    ],
    [
        ['scam', 'otp', 'pin', 'suspicious', 'link', 'fraud'],
        'Golden Safety Rule:\n• Never share your PIN, OTP, or password with anyone on a call.\n• Never tap links in SMS messages claiming you won a prize or your account is suspended.\n• When in doubt, tap "Call Family" first.',
    ],
    [
        ['wifi', 'wi-fi', 'internet', 'data'],
        'To turn on Wi-Fi:\n1. Open your phone’s Settings gear icon.\n2. Tap "Wi-Fi" and turn the switch ON.\n3. Tap your home Wi-Fi name and wait until it says "Connected".',
    ],
];

const CHAT_SUGGESTIONS = [
    "What is today's weather?",
    'How do I make a WhatsApp video call?',
    'Remind me to take medicine at 8 PM',
    'Open Health & Vitals',
];

function loadTesseractEngine() {
    if (window.Tesseract) return Promise.resolve(window.Tesseract);
    return new Promise((resolve, reject) => {
        const existing = document.getElementById('tesseract-cdn-script');
        if (existing) {
            existing.addEventListener('load', () => resolve(window.Tesseract));
            existing.addEventListener('error', reject);
            return;
        }
        const script = document.createElement('script');
        script.id = 'tesseract-cdn-script';
        script.src = 'https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js';
        script.async = true;
        script.onload = () => resolve(window.Tesseract);
        script.onerror = reject;
        document.head.appendChild(script);
    });
}

function extractCleanLines(ocrData) {
    const rawLines = ocrData?.lines || [];
    const candidates =
        rawLines.length > 0
            ? rawLines
                .filter((l) => (l.confidence ?? 70) >= 62)
                .map((l) => l.text || '')
            : (ocrData?.text || '').split('\n');

    const cleaned = [];
    for (const raw of candidates) {
        const line = raw
            .replace(/[|~`^_\\{}[\]<>©®™•·=]+/g, ' ')
            .replace(/\s+/g, ' ')
            .trim();

        if (line.length < 3) continue;

        const words = line.split(' ').filter((w) => /^[A-Za-z0-9.,!?'"():;&/-]{2,}$/.test(w));
        const meaningfulWords = words.filter((w) => /[A-Za-z]{3,}/.test(w));

        if (meaningfulWords.length === 0) continue;
        if (words.length >= 3 && meaningfulWords.length / words.length < 0.45) continue;

        const rebuilt = words.join(' ');
        if (!cleaned.some((existing) => existing.toLowerCase() === rebuilt.toLowerCase())) {
            cleaned.push(rebuilt);
        }
    }
    return cleaned;
}

function buildSmartExplanation(cleanLines, dimensions, userQuestion) {
    const fullText = cleanLines.join(' ');
    const qLower = (userQuestion || '').toLowerCase();

    const sentenceLines = cleanLines.filter((l) => l.split(' ').length >= 5);
    const shortLabels = cleanLines.filter((l) => l.split(' ').length <= 4 && l.length >= 3);

    const pageTitle =
        shortLabels.find((l) => l.length >= 4 && l.length <= 34) ||
        cleanLines[0]?.slice(0, 38) ||
        'Uploaded Screen';

    const mainDescription =
        sentenceLines[0] ||
        (cleanLines.length > 1
            ? `This screen shows "${pageTitle}" along with options like ${cleanLines
                .slice(1, 4)
                .map((s) => `"${s}"`)
                .join(', ')}.`
            : 'This screen displays an app or webpage interface.');

    const actionPattern =
        /\b(edit|submit|join|host|resources|comment|like|liked|vote|voting|continue|next|confirm|pay|send|login|sign in|register|book|search|select|save|cancel|back|close|allow|block|delete|call|start|open|download|verify|proceed|apply)\b/i;

    const detectedActions = [];
    for (const line of cleanLines) {
        if (line.length <= 40 && actionPattern.test(line)) {
            if (!detectedActions.includes(line)) detectedActions.push(line);
        }
    }

    const hasScamSignals = /\b(otp|pin|password|urgent|suspended|blocked|winner|won|prize|lottery|verify your account|bank details|nid)\b/i.test(
        fullText
    );
    const hasMoneySignals = /\b(taka|bdt|amount|fee|total|price|payment|bkash|nagad|rocket|card|account|balance|pay)\b/i.test(
        fullText
    );

    let whereToClick = '';
    const primaryAction = detectedActions.find((a) =>
        /\b(edit|submit|continue|next|confirm|select|book|send|save|join|start|open|search)\b/i.test(a)
    );
    const safeExitAction = detectedActions.find((a) =>
        /\b(cancel|back|close|block)\b/i.test(a)
    );

    if (hasScamSignals) {
        whereToClick = safeExitAction
            ? `Be careful — this screen asks for sensitive verification. Tap "${safeExitAction}" or your phone's Back button instead.`
            : 'Be careful — do NOT enter any PIN, password, or OTP here. Press your phone’s Back button to leave safely.';
    } else if (primaryAction) {
        whereToClick = `If you want to update or continue on this page, tap "${primaryAction}". If you are only reading, no action is needed.`;
    } else if (detectedActions.length > 0) {
        whereToClick = `You can tap "${detectedActions[0]}" to interact with this page, or use the Back arrow at the top-left to return.`;
    } else {
        whereToClick = `Read the main summary about "${pageTitle}" above, or tap the top-left Back arrow (<) when you are finished.`;
    }

    let customAnswerNote = '';
    if (userQuestion && userQuestion.trim()) {
        if (qLower.includes('safe') || qLower.includes('scam')) {
            customAnswerNote = hasScamSignals
                ? `Answer to "${userQuestion}": ⚠️ Caution — this page mentions sensitive login/verification terms. Check with a family member before tapping.`
                : `Answer to "${userQuestion}": ✅ This looks like a normal informational page with no suspicious OTP or password requests detected.`;
        } else if (qLower.includes('about') || qLower.includes('what')) {
            customAnswerNote = `Answer to "${userQuestion}": ${mainDescription}`;
        } else {
            const keywords = qLower.split(/\s+/).filter((w) => w.length > 3);
            const relevantLine = cleanLines.find((l) =>
                keywords.some((kw) => l.toLowerCase().includes(kw))
            );
            customAnswerNote = relevantLine
                ? `Answer to "${userQuestion}": Look at the section labeled "${relevantLine}" on this screen.`
                : `Answer to "${userQuestion}": ${whereToClick}`;
        }
    }

    const buttonExplanations =
        detectedActions.length > 0
            ? detectedActions.slice(0, 5).map((btn) => {
                if (/\b(edit|submit)\b/i.test(btn)) {
                    return `"${btn}" — Lets you update or manage your submitted project details.`;
                }
                if (/\b(join|host|resources)\b/i.test(btn)) {
                    return `"${btn}" — Top navigation menu options to explore events or guides.`;
                }
                if (/\b(like|liked|comment|vote|voting)\b/i.test(btn)) {
                    return `"${btn}" — Lets visitors appreciate or leave feedback on this page.`;
                }
                if (/\b(cancel|back|close)\b/i.test(btn)) {
                    return `"${btn}" — Safely goes back without making any changes.`;
                }
                return `"${btn}" — Clickable option visible on your screen.`;
            })
            : [
                'This screen is mostly informational text. Look at the top bar for navigation links or the top-left Back arrow (<) to go back.',
            ];

    return {
        title: `Screen Guide: ${pageTitle}`,
        safetyBadge: hasScamSignals
            ? '⚠️ Sensitive Verification Detected'
            : hasMoneySignals
                ? '🔍 Payment Info Detected'
                : '✅ Safe Informational Screen',
        detectedMeta: `${dimensions} · Clean Visual Summary`,
        customAnswerNote,
        whereToClick,
        written: mainDescription,
        buttons: buttonExplanations,
        important: hasScamSignals
            ? 'Never share your OTP, PIN, or password with anyone on a phone call.'
            : 'You are safely viewing this page — nothing will change unless you tap an Edit or Submit button.',
    };
}

async function analyzeWithGeminiVision(file, userQuestion, apiKey) {
    const base64Data = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result.split(',')[1]);
        reader.onerror = reject;
        reader.readAsDataURL(file);
    });

    const prompt = `You are EverMate, a warm, clear assistant helping a senior citizen understand a screenshot.
Analyze this exact screenshot and respond strictly in JSON with keys:
"title" (short friendly title of what app/page this is),
"safetyBadge" (e.g. "✅ Safe Page" or "⚠️ Caution"),
"whereToClick" (1-2 clear sentences telling them what to tap next),
"written" (2-3 simple sentences explaining what is shown on this exact screen),
"buttons" (array of 3-4 strings explaining the actual visible buttons on this screenshot),
"important" (1 helpful safety or comfort tip).
${userQuestion ? `Also specifically answer the user's question: "${userQuestion}" in a key named "customAnswerNote".` : ''}`;

    const resp = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(
            apiKey.trim()
        )}`,
        {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                contents: [
                    {
                        parts: [
                            { text: prompt },
                            { inline_data: { mime_type: file.type || 'image/png', data: base64Data } },
                        ],
                    },
                ],
                generationConfig: { responseMimeType: 'application/json' },
            }),
        }
    );

    if (!resp.ok) throw new Error('Vision API error');
    const data = await resp.json();
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || '{}';
    const parsed = JSON.parse(text);
    return {
        ...parsed,
        detectedMeta: 'Gemini Vision AI · Exact Image Understanding',
    };
}

export default function Ask() {
    const navigate = useNavigate();
    const [tab, setTab] = useState('screenshot');
    const [msgs, setMsgs] = useState([
        {
            me: false,
            t: 'Hello! Upload any screenshot so I can explain what is on the screen in simple, clear words—or ask me about today’s weather, reminders, or phone help below.',
        },
    ]);
    const [chatInput, setChatInput] = useState('');

    // Screenshot Helper State
    const [previewUrl, setPreviewUrl] = useState('');
    const [currentFile, setCurrentFile] = useState(null);
    const [fileName, setFileName] = useState('');
    const [screenQuestion, setScreenQuestion] = useState('');
    const [scanProgress, setScanProgress] = useState('');
    const [analyzing, setAnalyzing] = useState(false);
    const [cleanLines, setCleanLines] = useState([]);
    const [imgDimensions, setImgDimensions] = useState('');
    const [analysis, setAnalysis] = useState(null);
    const [speaking, setSpeaking] = useState(false);

    const [showKeyBox, setShowKeyBox] = useState(false);
    const [geminiKey, setGeminiKey] = useState(() => localStorage.getItem('EverMate.geminiKey') || '');

    const fileRef = useRef(null);

    useEffect(() => {
        return () => {
            if ('speechSynthesis' in window) window.speechSynthesis.cancel();
        };
    }, []);

    const stopVoice = () => {
        if ('speechSynthesis' in window) {
            window.speechSynthesis.cancel();
        }
        setSpeaking(false);
    };

    const readExplanationAloud = () => {
        if (!analysis || !('speechSynthesis' in window)) return;
        if (speaking) {
            stopVoice();
            return;
        }

        window.speechSynthesis.cancel();
        const fullSpeech = `${analysis.title}. ${
            analysis.customAnswerNote ? analysis.customAnswerNote + '. ' : ''
        }What this screen shows: ${analysis.written}. Where to click next: ${
            analysis.whereToClick
        }. Important note: ${analysis.important}`;

        const utter = new SpeechSynthesisUtterance(fullSpeech);
        utter.rate = 0.94;
        utter.onend = () => setSpeaking(false);
        utter.onerror = () => setSpeaking(false);
        setSpeaking(true);
        window.speechSynthesis.speak(utter);
    };

    const handleImageUpload = async (e) => {
        const file = e.target.files?.[0];
        if (!file) return;

        stopVoice();
        if (previewUrl) URL.revokeObjectURL(previewUrl);
        const url = URL.createObjectURL(file);
        setPreviewUrl(url);
        setCurrentFile(file);
        setFileName(file.name);
        setAnalyzing(true);
        setScanProgress('Inspecting your screenshot...');

        const dimText = await new Promise((resolve) => {
            const img = new Image();
            img.onload = () =>
                resolve(
                    `${img.naturalHeight >= img.naturalWidth ? 'Mobile' : 'Desktop'} (${img.naturalWidth}×${
                        img.naturalHeight
                    })`
                );
            img.onerror = () => resolve('Uploaded Screen');
            img.src = url;
        });
        setImgDimensions(dimText);

        if (geminiKey.trim()) {
            try {
                setScanProgress('Analyzing screenshot with Vision AI...');
                const visionResult = await analyzeWithGeminiVision(file, screenQuestion, geminiKey);
                setAnalysis(visionResult);
                setAnalyzing(false);
                setScanProgress('');
                return;
            } catch {
                // Fall through cleanly to local smart scanner
            }
        }

        try {
            const Tesseract = await loadTesseractEngine();
            setScanProgress('Reading text & buttons on screen...');

            const result = await Tesseract.recognize(url, 'eng', {
                logger: (m) => {
                    if (m.status === 'recognizing text' && typeof m.progress === 'number') {
                        setScanProgress(`Analyzing screen (${Math.round(m.progress * 100)}%)...`);
                    }
                },
            });

            const filtered = extractCleanLines(result?.data);
            setCleanLines(filtered);
            setAnalysis(buildSmartExplanation(filtered, dimText, screenQuestion));
        } catch {
            setCleanLines([]);
            setAnalysis(buildSmartExplanation([], dimText, screenQuestion));
        } finally {
            setAnalyzing(false);
            setScanProgress('');
        }
    };

    const reAnalyzeWithQuestion = async (customQ) => {
        const qToUse = typeof customQ === 'string' ? customQ : screenQuestion;
        if (!previewUrl) return;
        stopVoice();

        if (geminiKey.trim() && currentFile) {
            setAnalyzing(true);
            setScanProgress('Answering your question...');
            try {
                const visionResult = await analyzeWithGeminiVision(currentFile, qToUse, geminiKey);
                setAnalysis(visionResult);
                setAnalyzing(false);
                setScanProgress('');
                return;
            } catch {
                setAnalyzing(false);
                setScanProgress('');
            }
        }

        setAnalysis(buildSmartExplanation(cleanLines, imgDimensions || 'Uploaded Screen', qToUse));
    };

    const clearScreenshot = () => {
        stopVoice();
        if (previewUrl) URL.revokeObjectURL(previewUrl);
        setPreviewUrl('');
        setCurrentFile(null);
        setFileName('');
        setScreenQuestion('');
        setCleanLines([]);
        setImgDimensions('');
        setAnalysis(null);
        if (fileRef.current) fileRef.current.value = '';
    };

    const sendChat = async (raw) => {
        const t = (raw || '').trim();
        if (!t) return;
        const q = t.toLowerCase();

        const knowledgeMatch = CHAT_KNOWLEDGE.find(([keys]) =>
            keys.some((w) => q.includes(w))
        );
        if (knowledgeMatch) {
            setMsgs((m) => [...m, { me: true, t }, { me: false, t: knowledgeMatch[1] }]);
            return;
        }

        const aiResult = processEverMateCommand(t);
        if (aiResult.isWeather) {
            setMsgs((m) => [...m, { me: true, t }]);
            const w = await fetchLiveWeatherReport();
            setMsgs((m) => [
                ...m,
                {
                    me: false,
                    t: w.reply,
                    weeklyWeatherUrl: w.weeklyUrl,
                },
            ]);
            return;
        }

        setMsgs((m) => [
            ...m,
            { me: true, t },
            {
                me: false,
                t: aiResult.reply,
                route: aiResult.route,
                actionLabel: aiResult.actionLabel,
            },
        ]);
    };

    return (
        <div className="standard-page em-animate-up">
            {/* Header */}
            <div className="page-heading">
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <img
                        src="/images/woman-tablet.jpg"
                        alt="Ask EverMate"
                        className="em-warm-photo"
                        style={{
                            width: '68px',
                            height: '68px',
                            borderRadius: '18px',
                            border: '2px solid #d4a359',
                            flexShrink: 0,
                        }}
                    />
                    <div>
                        <div className="eyebrow">SMART SCREENSHOT GUIDE &amp; AI HELPER</div>
                        <h1>Ask EverMate</h1>
                        <p>Upload any screenshot—EverMate summarizes what it shows and where to click next.</p>
                    </div>
                </div>

                <div className="row">
                    <button
                        type="button"
                        className={'btn sm ' + (tab === 'screenshot' ? 'btn-primary' : 'btn-outline')}
                        onClick={() => setTab('screenshot')}
                    >
                        <Eye size={16} /> Screenshot Guide
                    </button>
                    <button
                        type="button"
                        className={'btn sm ' + (tab === 'chat' ? 'btn-primary' : 'btn-outline')}
                        onClick={() => setTab('chat')}
                    >
                        <Sparkles size={16} /> Ask Any Question
                    </button>
                </div>
            </div>

            {tab === 'screenshot' ? (
                <div className="anim-fade-up">
                    {/* Privacy Guard Banner */}
                    <div className="privacy-guard-banner" role="note">
                        <ShieldAlert size={22} />
                        <div style={{ flex: 1 }}>
                            <strong>Privacy First — Protect Sensitive Information:</strong>
                            <span>
                {' '}Make sure your screenshot does not show passwords, bank PINs, OTP codes, or NID
                numbers.
              </span>
                        </div>
                        <button
                            type="button"
                            className="btn sm ghost"
                            onClick={() => setShowKeyBox((v) => !v)}
                            title="Optional: Connect Gemini Vision API key for deeper image understanding"
                        >
                            <KeyRound size={15} /> {geminiKey ? 'Vision AI Active' : 'Vision AI Key'}
                        </button>
                    </div>

                    {showKeyBox && (
                        <div
                            className="card"
                            style={{ marginBottom: '16px', background: '#fffcf5', borderColor: '#d4a359' }}
                        >
                            <div style={{ fontSize: '0.88rem', fontWeight: 700, marginBottom: '6px' }}>
                                Optional: Paste a Gemini API Key for 100% Full-Image AI Vision
                            </div>
                            <div className="row">
                                <input
                                    type="password"
                                    value={geminiKey}
                                    onChange={(e) => {
                                        setGeminiKey(e.target.value);
                                        localStorage.setItem('EverMate.geminiKey', e.target.value);
                                    }}
                                    placeholder="AIzaSy... (Leave empty to use built-in local reader)"
                                    style={{ flex: 1 }}
                                />
                                <button
                                    type="button"
                                    className="btn sm btn-primary"
                                    onClick={() => setShowKeyBox(false)}
                                >
                                    Save
                                </button>
                            </div>
                        </div>
                    )}

                    <div className="screenshot-grid">
                        {/* LEFT PANEL */}
                        <section className="panel">
                            <div className="panel-heading">
                                <div>
                                    <span className="panel-eyebrow">STEP 1 · UPLOAD YOUR SCREENSHOT</span>
                                    <h2>Select Image to Explain</h2>
                                </div>
                                {(previewUrl || analysis) && (
                                    <button type="button" className="btn ghost sm" onClick={clearScreenshot}>
                                        <Trash2 size={15} /> Clear
                                    </button>
                                )}
                            </div>

                            <label className="upload-dropzone" htmlFor="screen-upload-input">
                                <input
                                    ref={fileRef}
                                    id="screen-upload-input"
                                    type="file"
                                    accept="image/*"
                                    onChange={handleImageUpload}
                                    style={{ display: 'none' }}
                                />
                                <div className="upload-ico">
                                    <ImagePlus size={30} />
                                </div>
                                <strong>Tap here to upload a screenshot</strong>
                                <small>Works with websites, apps, messages, or forms</small>
                            </label>

                            {previewUrl && (
                                <div className="screen-preview-box">
                                    <img src={previewUrl} alt="Uploaded screenshot" />
                                    <small>Loaded: {fileName}</small>
                                </div>
                            )}

                            <div style={{ marginTop: '16px' }}>
                                <label
                                    htmlFor="screen-q-input"
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '6px',
                                        fontSize: '0.85rem',
                                        fontWeight: 700,
                                        color: '#5c432e',
                                        marginBottom: '6px',
                                    }}
                                >
                                    <HelpCircle size={15} color="#b0741c" /> Ask a question about this screen:
                                </label>
                                <div className="row">
                                    <input
                                        id="screen-q-input"
                                        value={screenQuestion}
                                        onChange={(e) => setScreenQuestion(e.target.value)}
                                        placeholder="e.g., What is this page about? Where do I click?"
                                        style={{ flex: 1 }}
                                    />
                                    <button
                                        type="button"
                                        className="btn sm btn-primary"
                                        disabled={!previewUrl || analyzing}
                                        onClick={() => reAnalyzeWithQuestion(screenQuestion)}
                                    >
                                        Ask
                                    </button>
                                </div>

                                {previewUrl && (
                                    <div className="row" style={{ marginTop: '8px', flexWrap: 'wrap', gap: '6px' }}>
                                        {QUICK_SCREEN_QUESTIONS.map((qChip) => (
                                            <button
                                                key={qChip}
                                                type="button"
                                                className="btn sm ghost"
                                                onClick={() => {
                                                    setScreenQuestion(qChip);
                                                    reAnalyzeWithQuestion(qChip);
                                                }}
                                            >
                                                {qChip}
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </section>

                        {/* RIGHT PANEL */}
                        <section className="panel">
                            <div className="panel-heading">
                                <div>
                                    <span className="panel-eyebrow">STEP 2 · SIMPLE EXPLANATION</span>
                                    <h2>{analysis ? analysis.title : 'Waiting for Screenshot'}</h2>
                                </div>

                                {analysis && !analyzing && (
                                    <button
                                        type="button"
                                        className="btn sm btn-outline"
                                        onClick={readExplanationAloud}
                                    >
                                        {speaking ? <Square size={14} /> : <Volume2 size={15} />}
                                        {speaking ? 'Stop Reading' : 'Read Aloud'}
                                    </button>
                                )}
                            </div>

                            {analyzing ? (
                                <div className="empty-screen-guide">
                                    <ScanText size={36} />
                                    <strong>{scanProgress || 'Analyzing your screenshot...'}</strong>
                                    <p>Filtering visual clutter and preparing a clear, simple summary.</p>
                                </div>
                            ) : !analysis ? (
                                <div className="empty-screen-guide">
                                    <Sparkles size={34} />
                                    <strong>Upload a screenshot on the left</strong>
                                    <p>
                                        Once you upload an image, EverMate will give you a clean, plain-English guide:
                                        <br />• What this page or app is showing
                                        <br />• Which button to tap next
                                        <br />• Safety check for links or payments
                                    </p>
                                </div>
                            ) : (
                                <div className="screen-guide-cards anim-fade-up">
                                    <div
                                        style={{
                                            display: 'flex',
                                            flexWrap: 'wrap',
                                            alignItems: 'center',
                                            justifyContent: 'space-between',
                                            gap: '8px',
                                            marginBottom: '4px',
                                        }}
                                    >
                    <span className="signal-chip signal-good">
                      <ShieldCheck size={14} /> {analysis.safetyBadge}
                    </span>
                                        <small style={{ color: '#7a5c43', fontWeight: 600 }}>
                                            {analysis.detectedMeta}
                                        </small>
                                    </div>

                                    {analysis.customAnswerNote && (
                                        <div className="guide-block highlight">
                                            <div className="gb-head">
                                                <CheckCircle2 size={18} /> <strong>Answer to Your Question</strong>
                                            </div>
                                            <p>{analysis.customAnswerNote}</p>
                                        </div>
                                    )}

                                    <div className="guide-block">
                                        <div className="gb-head">
                                            <FileText size={18} /> <strong>What This Screen Shows</strong>
                                        </div>
                                        <p>{analysis.written}</p>
                                    </div>

                                    <div className="guide-block highlight">
                                        <div className="gb-head">
                                            <MousePointerClick size={18} /> <strong>Where to Click Next</strong>
                                        </div>
                                        <p>{analysis.whereToClick}</p>
                                    </div>

                                    <div className="guide-block">
                                        <div className="gb-head">
                                            <Sparkles size={18} /> <strong>Buttons &amp; Options Found</strong>
                                        </div>
                                        <ul>
                                            {(analysis.buttons || []).map((b, i) => (
                                                <li key={i}>{b}</li>
                                            ))}
                                        </ul>
                                    </div>

                                    <div className="guide-block warn">
                                        <div className="gb-head">
                                            <Info size={18} /> <strong>Helpful Note</strong>
                                        </div>
                                        <p>{analysis.important}</p>
                                    </div>
                                </div>
                            )}
                        </section>
                    </div>
                </div>
            ) : (
                /* TAB 2: SMART QUESTION & COMMAND CHAT */
                <div className="panel anim-fade-up">
                    <div className="chat" aria-live="polite" style={{ marginBottom: '12px' }}>
                        {msgs.map((m, i) => (
                            <div
                                key={i}
                                className={'bub' + (m.me ? ' me' : '')}
                                style={{ whiteSpace: 'pre-line' }}
                            >
                                <div>{m.t}</div>
                                {!m.me && (m.weeklyWeatherUrl || m.route) && (
                                    <div className="row" style={{ marginTop: '8px', gap: '8px', flexWrap: 'wrap' }}>
                                        {m.weeklyWeatherUrl && (
                                            <a
                                                href={m.weeklyWeatherUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="btn sm btn-primary"
                                            >
                                                <CloudSun size={15} /> View Full Week Weather Online <ExternalLink size={14} />
                                            </a>
                                        )}
                                        {m.route && (
                                            <button
                                                type="button"
                                                className="btn sm btn-outline"
                                                onClick={() => navigate(m.route)}
                                            >
                                                {m.actionLabel || 'Open Feature'} <ArrowRight size={14} />
                                            </button>
                                        )}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>

                    <div className="row" style={{ marginBottom: '12px', flexWrap: 'wrap', gap: '8px' }}>
                        {CHAT_SUGGESTIONS.map((s) => (
                            <button key={s} type="button" className="btn sm ghost" onClick={() => sendChat(s)}>
                                {s}
                            </button>
                        ))}
                    </div>

                    <form
                        className="row"
                        onSubmit={(e) => {
                            e.preventDefault();
                            sendChat(chatInput);
                            setChatInput('');
                        }}
                    >
                        <input
                            value={chatInput}
                            onChange={(e) => setChatInput(e.target.value)}
                            aria-label="Your question"
                            placeholder="Ask about today's weather, phone help, reminders, or health..."
                            style={{ flex: 1 }}
                        />
                        <button className="btn btn-primary" type="submit">
                            <Send size={18} aria-hidden /> Send
                        </button>
                        <button
                            type="button"
                            className="btn ghost"
                            onClick={() => setMsgs(msgs.slice(0, 1))}
                        >
                            Clear
                        </button>
                    </form>
                </div>
            )}
        </div>
    );
}