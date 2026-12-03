import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  Send,
  Sparkles,
  ArrowRight,
  PhoneCall,
  Square,
  ExternalLink,
  CloudSun,
} from 'lucide-react';
import { processEverMateCommand, fetchLiveWeatherReport } from '../utils.js';

const QUICK_COMMANDS = [
  "What is today's weather?",
  'What is the time and date today?',
  'Open Learning Center',
  'Open Daily Tools',
  'Open Accessibility',
  'Open Emergency Help',
  'Remind me to take medicine at 8 PM',
  'Call my family',
];

export default function Voice() {
  const navigate = useNavigate();
  const [status, setStatus] = useState('idle'); // 'idle' | 'listening' | 'speaking'
  const [voiceMuted, setVoiceMuted] = useState(false);
  const [typedText, setTypedText] = useState('');
  const [errorNote, setErrorNote] = useState('');
  const [messages, setMessages] = useState([
    {
      me: false,
      text: 'Hello! Tap the microphone once to ask about today’s weather, time, reminders, or open any EverMate tool.',
      badge: '✨ Ready to Help',
    },
  ]);

  const recognitionRef = useRef(null);
  const utteranceRef = useRef(null);
  const safetyTimerRef = useRef(null);
  const navTimerRef = useRef(null);
  const handledTurnRef = useRef(false);
  const cancelledRef = useRef(false);

  const stopEverything = () => {
    cancelledRef.current = true;
    clearTimeout(safetyTimerRef.current);
    clearTimeout(navTimerRef.current);

    if (recognitionRef.current) {
      try {
        recognitionRef.current.onresult = null;
        recognitionRef.current.onerror = null;
        recognitionRef.current.onend = null;
        recognitionRef.current.abort();
      } catch {
        /* ignore */
      }
      recognitionRef.current = null;
    }

    if ('speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        /* ignore */
      }
    }

    utteranceRef.current = null;
    setStatus('idle');
  };

  useEffect(() => {
    return () => stopEverything();
  }, []);

  const getSavedVoiceRate = () => {
    try {
      const saved = JSON.parse(localStorage.getItem('EverMate.accessibility'));
      return saved?.voiceRate || 0.95;
    } catch {
      return 0.95;
    }
  };

  const speakOnceAndStop = (replyText, targetRoute) => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.abort();
      } catch {
        /* ignore */
      }
      recognitionRef.current = null;
    }

    if (voiceMuted || !('speechSynthesis' in window)) {
      setStatus('idle');
      if (targetRoute) {
        navTimerRef.current = setTimeout(() => navigate(targetRoute), 900);
      }
      return;
    }

    try {
      window.speechSynthesis.cancel();
      cancelledRef.current = false;
      setStatus('speaking');

      const chunks = replyText
          .split(/(?<=[.!?])\s+|,\s+/)
          .map((s) => s.trim())
          .filter(Boolean);

      const rate = getSavedVoiceRate();
      let idx = 0;

      const finishAllSpeech = () => {
        clearTimeout(safetyTimerRef.current);
        utteranceRef.current = null;
        setStatus('idle');
        if (!cancelledRef.current && targetRoute) {
          navTimerRef.current = setTimeout(() => navigate(targetRoute), 450);
        }
      };

      const speakNextChunk = () => {
        if (cancelledRef.current || idx >= chunks.length) {
          finishAllSpeech();
          return;
        }

        const part = chunks[idx++];
        const utter = new SpeechSynthesisUtterance(part);
        utter.lang = 'en-US';
        utter.rate = rate;
        utter.pitch = 1.0;
        utteranceRef.current = utter;

        let chunkDone = false;
        const onChunkComplete = () => {
          if (chunkDone) return;
          chunkDone = true;
          clearTimeout(safetyTimerRef.current);
          speakNextChunk();
        };

        utter.onend = onChunkComplete;
        utter.onerror = onChunkComplete;

        clearTimeout(safetyTimerRef.current);
        safetyTimerRef.current = setTimeout(
            onChunkComplete,
            Math.max(4800, part.length * 125)
        );

        window.speechSynthesis.speak(utter);
      };

      speakNextChunk();
    } catch {
      setStatus('idle');
      if (targetRoute) navigate(targetRoute);
    }
  };

  const handleCommand = async (rawText) => {
    const clean = (rawText || '').trim();
    if (!clean) {
      stopEverything();
      return;
    }

    stopEverything();
    setErrorNote('');

    const result = processEverMateCommand(clean);

    // If user asked for Weather, fetch real-time temperature & weekly website link
    if (result.isWeather) {
      setMessages((prev) => [...prev, { me: true, text: clean }]);
      const weatherData = await fetchLiveWeatherReport();

      setMessages((prev) => [
        ...prev,
        {
          me: false,
          text: weatherData.reply,
          badge: weatherData.badge,
          weeklyWeatherUrl: weatherData.weeklyUrl,
        },
      ]);

      speakOnceAndStop(weatherData.reply, null);
      return;
    }

    setMessages((prev) => [
      ...prev,
      { me: true, text: clean },
      {
        me: false,
        text: result.reply,
        badge: result.badge,
        actionLabel: result.actionLabel,
        route: result.route,
        tel: result.tel,
      },
    ]);

    speakOnceAndStop(result.reply, result.route);
  };

  const toggleListening = () => {
    if (status !== 'idle') {
      stopEverything();
      setErrorNote('');
      return;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setErrorNote('Voice mic is not supported in this browser — please type below.');
      return;
    }

    stopEverything();
    handledTurnRef.current = false;
    setErrorNote('');

    try {
      const rec = new SpeechRecognition();
      rec.lang = 'en-US';
      rec.continuous = false;
      rec.interimResults = false;
      rec.maxAlternatives = 1;
      recognitionRef.current = rec;

      setStatus('listening');

      safetyTimerRef.current = setTimeout(() => {
        if (!handledTurnRef.current) {
          stopEverything();
          setErrorNote('No voice detected. Tap the microphone again or type below.');
        }
      }, 7000);

      rec.onresult = (event) => {
        if (handledTurnRef.current) return;
        handledTurnRef.current = true;

        const transcript = event.results?.[0]?.[0]?.transcript || '';
        stopEverything();
        handleCommand(transcript);
      };

      rec.onerror = (event) => {
        if (handledTurnRef.current) return;
        stopEverything();
        if (event.error === 'not-allowed') {
          setErrorNote('Microphone permission is blocked in browser settings.');
        } else if (event.error !== 'aborted') {
          setErrorNote('Could not hear clearly. Please tap the mic and try again.');
        }
      };

      rec.onend = () => {
        if (!handledTurnRef.current) {
          stopEverything();
        }
      };

      rec.start();
    } catch {
      stopEverything();
      setErrorNote('Microphone could not start. Please use the text box below.');
    }
  };

  return (
      <div className="standard-page em-animate-up">
        <div className="page-heading">
          <div>
            <div className="eyebrow">HANDS-FREE UNIVERSAL CONTROLLER</div>
            <h1>EverMate Voice Assistant</h1>
            <p>Ask about today’s weather, time &amp; date, or control every feature hands-free.</p>
          </div>

          <div className="row">
            <button
                type="button"
                className="btn sm btn-outline"
                onClick={() => {
                  stopEverything();
                  setVoiceMuted((m) => !m);
                }}
            >
              {voiceMuted ? <VolumeX size={17} /> : <Volume2 size={17} />}
              {voiceMuted ? 'Voice Muted' : 'Voice On'}
            </button>

            {status !== 'idle' && (
                <button
                    type="button"
                    className="btn sm btn-primary"
                    style={{ background: '#b8322c' }}
                    onClick={() => {
                      stopEverything();
                      setErrorNote('');
                    }}
                >
                  <Square size={15} /> Stop Now
                </button>
            )}
          </div>
        </div>

        {/* Main Voice Orb Card */}
        <div
            className="card"
            style={{
              textAlign: 'center',
              padding: '28px 22px',
              marginBottom: '20px',
              background: 'linear-gradient(145deg, #fffdf9 0%, #f8ebd5 100%)',
              border: '1.5px solid rgba(184, 129, 58, 0.3)',
            }}
        >
          <button
              type="button"
              onClick={toggleListening}
              aria-label={status === 'idle' ? 'Start speaking' : 'Stop'}
              style={{
                width: '96px',
                height: '96px',
                borderRadius: '50%',
                border: '4px solid #fffaf0',
                background:
                    status === 'listening'
                        ? 'linear-gradient(135deg, #d94e47 0%, #a82c26 100%)'
                        : status === 'speaking'
                            ? 'linear-gradient(135deg, #4f8a5b 0%, #2f633a 100%)'
                            : 'linear-gradient(135deg, #e0a348 0%, #a86814 100%)',
                color: '#fffaf0',
                display: 'inline-grid',
                placeItems: 'center',
                cursor: 'pointer',
                boxShadow:
                    status === 'listening'
                        ? '0 0 0 12px rgba(217, 78, 71, 0.2)'
                        : '0 12px 28px rgba(168, 104, 20, 0.32)',
                transition: 'all 0.25s ease',
              }}
          >
            {status === 'idle' ? <Mic size={38} /> : <MicOff size={38} />}
          </button>

          <h2 style={{ margin: '14px 0 4px', fontSize: '1.35rem', color: '#2e1d12' }}>
            {status === 'listening'
                ? 'Listening... Speak one command now'
                : status === 'speaking'
                    ? 'Speaking answer... (Tap circle to stop)'
                    : 'Tap Microphone to Speak'}
          </h2>
          <p className="soft" style={{ margin: 0 }}>
            {status === 'idle'
                ? 'Single-turn mode · Speaks full weather, date & feature actions'
                : 'Tap the circle or "Stop Now" anytime to cancel'}
          </p>

          {errorNote && (
              <div
                  style={{
                    marginTop: '12px',
                    display: 'inline-block',
                    background: '#fff4e5',
                    border: '1px solid #e0a348',
                    color: '#7c4b0e',
                    padding: '7px 14px',
                    borderRadius: '12px',
                    fontSize: '0.88rem',
                    fontWeight: 600,
                  }}
              >
                {errorNote}
              </div>
          )}
        </div>

        {/* Quick One-Tap Commands */}
        <div className="card" style={{ marginBottom: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
            <Sparkles size={18} color="#b0741c" />
            <strong style={{ color: '#382214' }}>Try Saying or Tapping Any Command:</strong>
          </div>
          <div className="row" style={{ flexWrap: 'wrap', gap: '8px' }}>
            {QUICK_COMMANDS.map((cmd) => (
                <button
                    key={cmd}
                    type="button"
                    className="btn sm btn-outline"
                    onClick={() => handleCommand(cmd)}
                >
                  “{cmd}”
                </button>
            ))}
          </div>
        </div>

        {/* Conversation History + Type Input */}
        <div className="card">
          <div className="chat" aria-live="polite" style={{ marginBottom: '14px' }}>
            {messages.map((m, idx) => (
                <div key={idx} className={'bub' + (m.me ? ' me' : '')}>
                  {m.badge && !m.me && (
                      <div
                          style={{
                            fontSize: '0.76rem',
                            fontWeight: 800,
                            color: '#9e6522',
                            marginBottom: '4px',
                          }}
                      >
                        {m.badge}
                      </div>
                  )}
                  <div>{m.text}</div>

                  {/* Action Buttons: 1-Click Full Week Weather Website, Call, or Feature Route */}
                  {!m.me && (m.weeklyWeatherUrl || m.route || m.tel) && (
                      <div className="row" style={{ marginTop: '10px', gap: '8px', flexWrap: 'wrap' }}>
                        {m.weeklyWeatherUrl && (
                            <a
                                href={m.weeklyWeatherUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn sm btn-primary"
                            >
                              <CloudSun size={16} /> View Full Week Weather Online <ExternalLink size={14} />
                            </a>
                        )}
                        {m.tel && (
                            <a href={'tel:' + m.tel} className="btn sm btn-primary">
                              <PhoneCall size={15} /> Call Now
                            </a>
                        )}
                        {m.route && (
                            <button
                                type="button"
                                className="btn sm btn-outline"
                                onClick={() => {
                                  stopEverything();
                                  navigate(m.route);
                                }}
                            >
                              {m.actionLabel || 'Open Feature'} <ArrowRight size={15} />
                            </button>
                        )}
                      </div>
                  )}
                </div>
            ))}
          </div>

          <form
              className="row"
              onSubmit={(e) => {
                e.preventDefault();
                if (!typedText.trim()) return;
                handleCommand(typedText);
                setTypedText('');
              }}
          >
            <input
                value={typedText}
                onChange={(e) => setTypedText(e.target.value)}
                placeholder="Ask about today's weather, time, reminders, or any tool..."
                style={{ flex: 1 }}
            />
            <button type="submit" className="btn btn-primary">
              <Send size={18} /> Send
            </button>
          </form>
        </div>
      </div>
  );
}