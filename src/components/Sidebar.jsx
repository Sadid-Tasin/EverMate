import React from 'react';
import { NavLink } from 'react-router-dom';
import {
    LayoutDashboard,
    Search,
    HeartPulse,
    BellRing,
    Mic,
    MessageCircleHeart,
    Users,
    ShieldAlert,
    BookOpen,
    Lightbulb,
    Wrench,
    Settings,
    Sparkles,
} from 'lucide-react';

const NAV_GROUPS = [
    {
        guideTitle: 'DAILY ESSENTIALS',
        guideHint: 'Start here every day',
        items: [
            { to: '/dashboard', label: 'Overview', sub: 'Your home dashboard', icon: LayoutDashboard },
            { to: '/ask', label: 'Ask EverMate AI', sub: 'Screen & chat helper', icon: MessageCircleHeart },
            { to: '/voice', label: 'Voice assistant', sub: 'Speak naturally', icon: Mic },
            { to: '/reminders', label: 'My reminders', sub: 'Medicines & tasks', icon: BellRing },
        ],
    },
    {
        guideTitle: 'CARE & COMMUNITY',
        guideHint: 'Health & social circle',
        items: [
            { to: '/health', label: 'Health & vitals', sub: 'Checkup & wellness', icon: HeartPulse },
            { to: '/findmate', label: 'FindMate AI', sub: 'Meet nearby friends', icon: Search },
            { to: '/family', label: 'Family connect', sub: '1-tap call & WhatsApp', icon: Users },
            { to: '/emergency', label: 'Emergency help', sub: 'Instant SOS alert', icon: ShieldAlert, danger: true },
        ],
    },
    {
        guideTitle: 'HOME & GUIDES',
        guideHint: 'Comfort & easy learning',
        items: [
            { to: '/learning', label: 'Learning center', sub: 'Step-by-step practice', icon: BookOpen },
            { to: '/smart-home', label: 'Smart Home', sub: 'Lights, AC & comfort', icon: Lightbulb },
            { to: '/tools', label: 'Daily tools', sub: 'Magnifier & notes', icon: Wrench },
            { to: '/settings', label: 'Settings', sub: 'Text size & preferences', icon: Settings },
        ],
    },
];

export default function Sidebar() {
    return (
        <aside className="em-sidebar-v2">
            {/* Subtle Warm Ambient Glow */}
            <div className="em-sb-glow" aria-hidden="true" />

            {/* Top Brand Logo Header */}
            <div className="em-sb-header">
                <div className="em-sb-logo-ring">
                    <img src="/images/logo.jpeg" alt="EverMate Logo" className="em-sb-logo-img" />
                </div>
                <div className="em-sb-brand-text">
                    <div className="em-sb-title">EverMate</div>
                    <div className="em-sb-tagline">Making Every Day Easier.</div>
                </div>
            </div>

            {/* Warm Welcome Pill Card */}
            <div className="em-sb-welcome-box">
                <div className="em-sb-welcome-icon">
                    <Sparkles size={16} />
                </div>
                <div>
                    <div className="em-sb-welcome-title">Welcome back</div>
                    <div className="em-sb-welcome-sub">Guided &amp; safe daily space</div>
                </div>
            </div>

            {/* Grouped Navigation with Visual Guide Tracks */}
            <nav className="em-sb-scroll" aria-label="Main Navigation">
                {NAV_GROUPS.map((group) => (
                    <div key={group.guideTitle} className="em-sb-group">
                        <div className="em-sb-group-head">
                            <span className="em-sb-group-label">{group.guideTitle}</span>
                            <span className="em-sb-group-hint">{group.guideHint}</span>
                        </div>

                        <div className="em-sb-track">
                            {group.items.map((item) => {
                                const Icon = item.icon;
                                return (
                                    <NavLink
                                        key={item.to}
                                        to={item.to}
                                        className={({ isActive }) =>
                                            `em-sb-link ${isActive ? 'is-active' : ''} ${item.danger ? 'is-danger' : ''}`
                                        }
                                    >
                                        {/* Animated Left Selection Bar & Guide Node */}
                                        <span className="em-sb-active-bar" aria-hidden="true" />
                                        <span className="em-sb-guide-dot" aria-hidden="true" />

                                        <span className="em-sb-ico-wrap">
                      <Icon size={18} strokeWidth={2.2} />
                    </span>

                                        <span className="em-sb-link-copy">
                      <span className="em-sb-link-title">{item.label}</span>
                      <span className="em-sb-link-sub">{item.sub}</span>
                    </span>
                                    </NavLink>
                                );
                            })}
                        </div>
                    </div>
                ))}
            </nav>
        </aside>
    );
}