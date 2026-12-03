import { useState } from 'react';
import {
    Sparkles, Plus, Home, Navigation, Users, History, Search,
    CheckCircle2, AlertTriangle, ShieldCheck, Volume2, UserPlus, Eye
} from 'lucide-react';
import useLocal from '../hooks/useLocal.js';
import {
    FM_DEFAULT_ROOMS as DEFAULT_ROOMS,
    FM_SEED_ITEMS as SEED_ITEMS,
    FM_SEED_HISTORY as SEED_HISTORY,
    FM_SEED_FAMILY as SEED_FAMILY,
    parseNaturalQuery,
} from '../utils.js';
import {
    ItemCard,
    ItemSearchBar,
    AddItemModal,
    EditItemModal,
    ItemDetailsModal,
    HomeMap,
    GuidedSearchStepper,
    MemoryTimeline,
    FamilyMemberCard,
    EmptyState,
    ConfirmationDialog,
} from '../components/FindMateComponents.jsx';

const UI_TEXT = {
    en: {
        eyebrow: 'FINDMATE AI · SMART HOME MEMORY & OBJECT FINDER',
        welcome: 'Welcome back to FindMate AI',
        subtitle: 'Save, find, and confirm where your everyday items are kept using voice, text, or photos.',
        addItem: 'Add New Item',
        guidedShortcut: 'Guided Search',
        timelineShortcut: 'Memory Timeline',
        searchPlaceholder: 'Ask in English or Bangla (e.g., "Where are my glasses?" or "Amar choshma kothay?")',
        searchBtn: 'Find Item',
        tryAsking: 'Try asking',
        recentSearches: 'Recent',
    },
    bn: {
        eyebrow: 'ফাইন্ডমেট এআই · স্মার্ট হোম মেমোরি ও জিনিস খোঁজার সহায়ক',
        welcome: 'ফাইন্ডমেট এআই-তে স্বাগতম',
        subtitle: 'ভয়েস, লেখা বা ছবির মাধ্যমে আপনার প্রয়োজনীয় জিনিস কোথায় রেখেছেন তা সহজেই মনে রাখুন ও খুঁজে নিন।',
        addItem: 'নতুন জিনিস যোগ করুন',
        guidedShortcut: 'ধাপে ধাপে খুঁজুন',
        timelineShortcut: 'লোকেশন ইতিহাস',
        searchPlaceholder: 'বাংলা বা ইংরেজিতে লিখুন (যেমন: "Amar choshma kothay?" বা "Where is my wallet?")',
        searchBtn: 'খুঁজুন',
        tryAsking: 'উদাহরণ',
        recentSearches: 'সাম্প্রতিক খোঁজ',
    },
};

export default function FindMate() {
    // Persistent Database State
    const [items, setItems] = useLocal('EverMate.findmate.items', SEED_ITEMS);
    const [rooms, setRooms] = useLocal('EverMate.findmate.rooms', DEFAULT_ROOMS);
    const [history, setHistory] = useLocal('EverMate.findmate.history', SEED_HISTORY);
    const [familyMembers, setFamilyMembers] = useLocal('EverMate.findmate.family', SEED_FAMILY);
    const [recentSearches, setRecentSearches] = useLocal('EverMate.findmate.searches', [
        'Where are my glasses?',
        'Amar choshma kothay?',
    ]);
    const [guidedSession, setGuidedSession] = useLocal('EverMate.findmate.guided', null);

    // Accessibility & Navigation State
    const [activeTab, setActiveTab] = useState('dashboard'); // 'dashboard' | 'homemap' | 'guided' | 'family' | 'timeline'
    const [lang, setLang] = useState('en');
    const [largeText, setLargeText] = useState(false);
    const [highContrast, setHighContrast] = useState(false);
    const [currentUserRole, setCurrentUserRole] = useState('Owner'); // 'Owner' | 'Contributor' | 'Viewer'

    // Search & Modals State
    const [searchQuery, setSearchQuery] = useState('');
    const [searchResult, setSearchResult] = useState(null);
    const [selectedRoomName, setSelectedRoomName] = useState('Bedroom');
    const [addOpen, setAddOpen] = useState(false);
    const [editingItem, setEditingItem] = useState(null);
    const [viewingItem, setViewingItem] = useState(null);
    const [deletingItem, setDeletingItem] = useState(null);
    const [toast, setToast] = useState('');

    // Family Invite Form State
    const [inviteName, setInviteName] = useState('');
    const [invitePhone, setInvitePhone] = useState('');
    const [inviteRole, setInviteRole] = useState('Contributor');

    const t = UI_TEXT[lang];
    const canEdit = currentUserRole === 'Owner' || currentUserRole === 'Contributor';
    const isOwner = currentUserRole === 'Owner';

    // Privacy filter: Viewers/Contributors only see shared items; Owner sees all
    const visibleItems = isOwner ? items : items.filter((it) => it.isShared);

    const notify = (msg) => {
        setToast(msg);
        setTimeout(() => setToast(''), 3200);
    };

    // Text-to-Speech (Accessibility)
    const speakLocation = (item) => {
        if (!('speechSynthesis' in window)) {
            notify(`${item.name} was last saved in ${item.room}, ${item.exactLocation}.`);
            return;
        }
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(
            `Your ${item.name} was last saved in the ${item.room}, at ${item.exactLocation}.`
        );
        window.speechSynthesis.speak(utter);
        notify(`Reading aloud: ${item.name} → ${item.room} (${item.exactLocation})`);
    };

    // Module 4 & 10: Natural-Language Search & Voice Command Execution
    const handleRunSearch = (raw) => {
        const clean = raw.trim();
        if (!clean) {
            setSearchResult(null);
            return;
        }
        if (!recentSearches.includes(clean)) {
            setRecentSearches([clean, ...recentSearches].slice(0, 8));
        }

        const parsed = parseNaturalQuery(clean, visibleItems, rooms);
        if (parsed.type === 'voice_update' && parsed.item && parsed.room && canEdit) {
            handleUpdateItem(
                parsed.item,
                {
                    ...parsed.item,
                    room: parsed.room,
                    exactLocation: parsed.subLocation || parsed.item.exactLocation,
                    outdated: false,
                    lastConfirmedAt: new Date().toISOString(),
                    updatedAt: new Date().toISOString(),
                },
                `Updated via voice command: "${clean}"`
            );
            setSearchResult({
                type: 'voice_updated',
                item: { ...parsed.item, room: parsed.room, exactLocation: parsed.subLocation || parsed.item.exactLocation },
            });
            return;
        }

        setSearchResult(parsed);
    };

    // CRUD: Create Item
    const handleCreateItem = (newItem) => {
        setItems([newItem, ...items]);
        setHistory([
            {
                id: 'hist-' + Date.now(),
                itemId: newItem.id,
                itemName: newItem.name,
                prevRoom: '',
                prevLocation: '',
                newRoom: newItem.room,
                newLocation: newItem.exactLocation,
                updatedBy: currentUserRole,
                note: 'Initial memory saved',
                timestamp: newItem.createdAt,
            },
            ...history,
        ]);
        notify(`Saved "${newItem.name}" in ${newItem.room} → ${newItem.exactLocation}`);
    };

    // CRUD: Update Item + Immutable Timeline Record
    const handleUpdateItem = (oldItem, updatedItem, noteText) => {
        setItems(items.map((it) => (it.id === oldItem.id ? updatedItem : it)));
        setHistory([
            {
                id: 'hist-' + Date.now(),
                itemId: oldItem.id,
                itemName: updatedItem.name,
                prevRoom: oldItem.room,
                prevLocation: oldItem.exactLocation,
                newRoom: updatedItem.room,
                newLocation: updatedItem.exactLocation,
                updatedBy: currentUserRole,
                note: noteText,
                timestamp: updatedItem.updatedAt,
            },
            ...history,
        ]);
        if (viewingItem?.id === oldItem.id) setViewingItem(updatedItem);
        notify(`Updated "${updatedItem.name}" to ${updatedItem.room} → ${updatedItem.exactLocation}`);
    };

    // CRUD: Delete Item
    const handleConfirmDelete = () => {
        if (!deletingItem) return;
        setItems(items.filter((it) => it.id !== deletingItem.id));
        notify(`Removed "${deletingItem.name}" from saved memories.`);
        setDeletingItem(null);
    };

    // Module 8: Confirm Location or Mark Outdated
    const handleConfirmStillHere = (item) => {
        const now = new Date().toISOString();
        const updated = { ...item, outdated: false, lastConfirmedAt: now, updatedAt: now };
        setItems(items.map((it) => (it.id === item.id ? updated : it)));
        if (viewingItem?.id === item.id) setViewingItem(updated);
        notify(`Confirmed: ${item.name} is still at ${item.room} → ${item.exactLocation}`);
    };

    const handleMarkOutdated = (item) => {
        const updated = { ...item, outdated: true, updatedAt: new Date().toISOString() };
        setItems(items.map((it) => (it.id === item.id ? updated : it)));
        if (viewingItem?.id === item.id) setViewingItem(updated);
        notify(`Marked "${item.name}" as needing location confirmation.`);
    };

    // Module 5: Guided Search Session Controls
    const startGuidedSearch = (item) => {
        setGuidedSession({ itemId: item.id, stepIndex: 0, outcome: 'searching' });
        setActiveTab('guided');
    };

    const guidedItem = guidedSession ? visibleItems.find((it) => it.id === guidedSession.itemId) : null;

    // Derived Dashboard Lists
    const recentlySaved = [...visibleItems].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 3);
    const frequentlyUsed = visibleItems.filter((it) => it.frequentlyUsed);
    const familyShared = items.filter((it) => it.isShared);
    const lastUpdated = [...visibleItems].sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt)).slice(0, 3);

    return (
        <div className={`standard-page fm-root ${largeText ? 'fm-large-text' : ''} ${highContrast ? 'fm-high-contrast' : ''}`}>
            {/* Toast Feedback Banner */}
            {toast && (
                <div className="fm-toast" role="status">
                    <CheckCircle2 size={18} />
                    <span>{toast}</span>
                </div>
            )}

            {/* Top Header + Elderly Accessibility Controls (Module 9) */}
            <div className="fm-hero-header">
                <div>
                    <div className="eyebrow">{t.eyebrow}</div>
                    <h1>{t.welcome}</h1>
                    <p>{t.subtitle}</p>
                </div>

                <div className="fm-access-bar">
                    {/* Role Switcher to test Owner / Contributor / Viewer RBAC */}
                    <select
                        value={currentUserRole}
                        onChange={(e) => setCurrentUserRole(e.target.value)}
                        aria-label="Active User Role"
                        title="Switch active user role"
                    >
                        <option value="Owner">Profile: Senior (Owner)</option>
                        <option value="Contributor">Profile: Amina (Contributor)</option>
                        <option value="Viewer">Profile: Rafiq (Viewer)</option>
                    </select>

                    <button type="button" className="btn btn-outline sm" onClick={() => setLang(lang === 'en' ? 'bn' : 'en')}>
                        {lang === 'en' ? 'বাংলা' : 'English'}
                    </button>
                    <button
                        type="button"
                        className={'btn sm ' + (largeText ? 'btn-primary' : 'btn-outline')}
                        onClick={() => setLargeText(!largeText)}
                    >
                        A+ Large Text
                    </button>
                    <button
                        type="button"
                        className={'btn sm ' + (highContrast ? 'btn-primary' : 'btn-outline')}
                        onClick={() => setHighContrast(!highContrast)}
                    >
                        High Contrast
                    </button>
                </div>
            </div>

            {/* Primary Action Shortcuts */}
            <div className="fm-shortcut-strip">
                {canEdit && (
                    <button type="button" className="btn btn-primary" onClick={() => setAddOpen(true)}>
                        <Plus size={20} /> {t.addItem}
                    </button>
                )}
                <button
                    type="button"
                    className={'btn ' + (activeTab === 'dashboard' ? 'btn-primary' : 'btn-outline')}
                    onClick={() => setActiveTab('dashboard')}
                >
                    <Sparkles size={18} /> Dashboard
                </button>
                <button
                    type="button"
                    className={'btn ' + (activeTab === 'homemap' ? 'btn-primary' : 'btn-outline')}
                    onClick={() => setActiveTab('homemap')}
                >
                    <Home size={18} /> My Home Map ({rooms.length})
                </button>
                <button
                    type="button"
                    className={'btn ' + (activeTab === 'guided' ? 'btn-primary' : 'btn-outline')}
                    onClick={() => {
                        if (!guidedSession && visibleItems[0]) {
                            setGuidedSession({ itemId: visibleItems[0].id, stepIndex: 0, outcome: 'searching' });
                        }
                        setActiveTab('guided');
                    }}
                >
                    <Navigation size={18} /> {t.guidedShortcut} {guidedSession ? '• Active' : ''}
                </button>
                <button
                    type="button"
                    className={'btn ' + (activeTab === 'family' ? 'btn-primary' : 'btn-outline')}
                    onClick={() => setActiveTab('family')}
                >
                    <Users size={18} /> Family Sharing ({familyMembers.length})
                </button>
                <button
                    type="button"
                    className={'btn ' + (activeTab === 'timeline' ? 'btn-primary' : 'btn-outline')}
                    onClick={() => setActiveTab('timeline')}
                >
                    <History size={18} /> {t.timelineShortcut}
                </button>
            </div>

            {/* Module 4: Smart Natural-Language Search Bar */}
            <section className="fm-panel-card">
                <ItemSearchBar
                    query={searchQuery}
                    setQuery={setSearchQuery}
                    onSearch={handleRunSearch}
                    recentSearches={recentSearches}
                    lang={lang}
                    onFeedback={notify}
                    t={t}
                />

                {/* Search Results Display */}
                {searchResult && (
                    <div className="fm-search-results">
                        {searchResult.type === 'voice_updated' && (
                            <div className="fm-result-found">
                                <CheckCircle2 size={22} />
                                <div>
                                    <strong>Voice Update Saved!</strong>
                                    <p>{searchResult.item.name} is now saved in <strong>{searchResult.item.room} → {searchResult.item.exactLocation}</strong>.</p>
                                </div>
                            </div>
                        )}

                        {searchResult.type === 'search' && searchResult.matches.length === 0 && (
                            <div className="fm-not-found-box">
                                <AlertTriangle size={24} />
                                <div>
                                    <strong>I couldn&apos;t find this item in your saved memories. Would you like to add it?</strong>
                                    <p className="soft">We never invent locations—add it now so FindMate AI remembers it next time.</p>
                                </div>
                                {canEdit && (
                                    <button type="button" className="btn btn-primary sm" onClick={() => setAddOpen(true)}>
                                        <Plus size={16} /> Add Item Now
                                    </button>
                                )}
                            </div>
                        )}

                        {searchResult.type === 'search' && searchResult.matches.length > 0 && (
                            <div className="fm-items-grid" style={{ marginTop: '14px' }}>
                                {searchResult.matches.map((item) => (
                                    <ItemCard
                                        key={item.id}
                                        item={item}
                                        canEdit={canEdit}
                                        onView={setViewingItem}
                                        onEdit={setEditingItem}
                                        onDelete={setDeletingItem}
                                        onStartGuided={startGuidedSearch}
                                        onConfirmHere={handleConfirmStillHere}
                                        onSpeak={speakLocation}
                                    />
                                ))}
                            </div>
                        )}
                    </div>
                )}
            </section>

            {/* TAB 1: MAIN DASHBOARD (Module 1) */}
            {activeTab === 'dashboard' && (
                <div className="fm-dashboard-sections">
                    {/* Resume Active Guided Search Banner */}
                    {guidedSession && guidedItem && (
                        <div className="fm-resume-banner">
                            <div>
                                <strong>Guided Search In Progress: {guidedItem.name}</strong>
                                <span>Step {guidedSession.stepIndex + 1} · {guidedItem.room} ({guidedItem.exactLocation})</span>
                            </div>
                            <button type="button" className="btn btn-primary sm" onClick={() => setActiveTab('guided')}>
                                Resume Search
                            </button>
                        </div>
                    )}

                    {/* Frequently Used Items */}
                    <section className="fm-panel-card">
                        <div className="fm-sec-head">
                            <h2>Frequently Used Items</h2>
                            <span className="fm-count-badge">{frequentlyUsed.length} pinned</span>
                        </div>
                        {frequentlyUsed.length === 0 ? (
                            <EmptyState
                                title="No frequently used items pinned"
                                description="Pin your glasses, keys, or wallet so they appear right at the top."
                                actionLabel={canEdit ? 'Add Item' : undefined}
                                onAction={() => setAddOpen(true)}
                            />
                        ) : (
                            <div className="fm-items-grid">
                                {frequentlyUsed.map((item) => (
                                    <ItemCard
                                        key={item.id}
                                        item={item}
                                        canEdit={canEdit}
                                        onView={setViewingItem}
                                        onEdit={setEditingItem}
                                        onDelete={setDeletingItem}
                                        onStartGuided={startGuidedSearch}
                                        onConfirmHere={handleConfirmStillHere}
                                        onSpeak={speakLocation}
                                    />
                                ))}
                            </div>
                        )}
                    </section>

                    {/* Recently Saved Items */}
                    <section className="fm-panel-card">
                        <div className="fm-sec-head">
                            <h2>Recently Saved Items</h2>
                            <span className="fm-count-badge">{visibleItems.length} total items</span>
                        </div>
                        {recentlySaved.length === 0 ? (
                            <EmptyState
                                title="No saved items yet"
                                description="Save your important household items using voice, text, or a photo."
                                actionLabel={canEdit ? 'Save First Item' : undefined}
                                onAction={() => setAddOpen(true)}
                            />
                        ) : (
                            <div className="fm-items-grid">
                                {recentlySaved.map((item) => (
                                    <ItemCard
                                        key={item.id}
                                        item={item}
                                        canEdit={canEdit}
                                        onView={setViewingItem}
                                        onEdit={setEditingItem}
                                        onDelete={setDeletingItem}
                                        onStartGuided={startGuidedSearch}
                                        onConfirmHere={handleConfirmStillHere}
                                        onSpeak={speakLocation}
                                    />
                                ))}
                            </div>
                        )}
                    </section>

                    {/* Family Shared & Last Updated Preview */}
                    <div className="fm-two-col">
                        <section className="fm-panel-card">
                            <div className="fm-sec-head">
                                <h2>Family Shared Items</h2>
                                <button type="button" className="btn ghost sm" onClick={() => setActiveTab('family')}>Manage</button>
                            </div>
                            {familyShared.length === 0 ? (
                                <p className="soft">No items shared with family yet.</p>
                            ) : (
                                <div className="fm-compact-list">
                                    {familyShared.map((it) => (
                                        <div key={it.id} className="fm-compact-row" onClick={() => setViewingItem(it)} role="button" tabIndex={0}>
                                            <div>
                                                <strong>{it.name}</strong>
                                                <small>{it.room} → {it.exactLocation}</small>
                                            </div>
                                            <Eye size={16} />
                                        </div>
                                    ))}
                                </div>
                            )}
                        </section>

                        <section className="fm-panel-card">
                            <div className="fm-sec-head">
                                <h2>Last Updated Items</h2>
                                <button type="button" className="btn ghost sm" onClick={() => setActiveTab('timeline')}>Full Timeline</button>
                            </div>
                            <div className="fm-compact-list">
                                {lastUpdated.map((it) => (
                                    <div key={it.id} className="fm-compact-row" onClick={() => setViewingItem(it)} role="button" tabIndex={0}>
                                        <div>
                                            <strong>{it.name}</strong>
                                            <small>{it.room} → {it.exactLocation}</small>
                                        </div>
                                        <Navigation size={16} />
                                    </div>
                                ))}
                            </div>
                        </section>
                    </div>
                </div>
            )}

            {/* TAB 2: SMART HOME LOCATION SYSTEM (Module 3) */}
            {activeTab === 'homemap' && (
                <section className="fm-panel-card">
                    <div className="fm-sec-head">
                        <div>
                            <span className="panel-eyebrow">INTERACTIVE VISUAL HOME MAP</span>
                            <h2>Rooms &amp; Sub-Locations</h2>
                        </div>
                    </div>
                    <HomeMap
                        rooms={rooms}
                        items={visibleItems}
                        selectedRoomName={selectedRoomName}
                        onSelectRoom={setSelectedRoomName}
                        onAddCustomRoom={(roomName) => {
                            if (rooms.some((r) => r.name.toLowerCase() === roomName.toLowerCase())) return;
                            setRooms([...rooms, { id: 'room-' + Date.now(), name: roomName, subLocations: ['Main Spot'] }]);
                            setSelectedRoomName(roomName);
                            notify(`Added room "${roomName}"`);
                        }}
                        onAddSubLocation={(roomName, spotName) => {
                            setRooms(
                                rooms.map((r) =>
                                    r.name === roomName && !r.subLocations.includes(spotName)
                                        ? { ...r, subLocations: [...r.subLocations, spotName] }
                                        : r
                                )
                            );
                            notify(`Added "${spotName}" to ${roomName}`);
                        }}
                        onSelectItem={setViewingItem}
                    />
                </section>
            )}

            {/* TAB 3: GUIDED SEARCH MODE (Module 5) */}
            {activeTab === 'guided' && (
                <section className="fm-panel-card">
                    <div className="fm-sec-head">
                        <div>
                            <span className="panel-eyebrow">GUIDED STEP-BY-STEP ASSISTANT</span>
                            <h2>Select an Item to Locate</h2>
                        </div>
                        <select
                            value={guidedItem?.id || ''}
                            onChange={(e) => setGuidedSession({ itemId: e.target.value, stepIndex: 0, outcome: 'searching' })}
                            style={{ maxWidth: '280px' }}
                        >
                            {visibleItems.map((it) => (
                                <option key={it.id} value={it.id}>{it.name} ({it.room})</option>
                            ))}
                        </select>
                    </div>

                    {guidedItem ? (
                        <GuidedSearchStepper
                            session={guidedSession}
                            item={guidedItem}
                            itemHistory={history.filter((h) => h.itemId === guidedItem.id)}
                            familyMembers={familyMembers}
                            onNextStep={() => setGuidedSession({ ...guidedSession, stepIndex: guidedSession.stepIndex + 1 })}
                            onFound={() => setGuidedSession({ ...guidedSession, outcome: 'found' })}
                            onNotFound={() => setGuidedSession({ ...guidedSession, outcome: 'not_found' })}
                            onConfirmLocation={(it) => {
                                handleConfirmStillHere(it);
                                setGuidedSession(null);
                                setActiveTab('dashboard');
                            }}
                            onOpenEdit={(it) => setEditingItem(it)}
                            onSwitchRoom={() => setActiveTab('homemap')}
                            onExit={() => setActiveTab('dashboard')}
                        />
                    ) : (
                        <EmptyState
                            title="No items available for Guided Search"
                            description="Add an item first to start a step-by-step search."
                            actionLabel={canEdit ? 'Add Item' : undefined}
                            onAction={() => setAddOpen(true)}
                        />
                    )}
                </section>
            )}

            {/* TAB 4: FAMILY MEMORY SHARING (Module 6) */}
            {activeTab === 'family' && (
                <section className="fm-panel-card">
                    <div className="fm-sec-head">
                        <div>
                            <span className="panel-eyebrow">SECURE FAMILY SHARING &amp; PERMISSIONS</span>
                            <h2>Trusted Family Circle</h2>
                        </div>
                        <span className="fm-count-badge"><ShieldCheck size={14} /> Private items stay hidden</span>
                    </div>

                    {isOwner && (
                        <form
                            className="fm-invite-form"
                            onSubmit={(e) => {
                                e.preventDefault();
                                if (!inviteName.trim() || !invitePhone.trim()) return;
                                setFamilyMembers([
                                    ...familyMembers,
                                    {
                                        id: 'fam-' + Date.now(),
                                        name: inviteName.trim(),
                                        phone: invitePhone.trim(),
                                        role: inviteRole,
                                        status: 'Invited',
                                    },
                                ]);
                                setInviteName('');
                                setInvitePhone('');
                                notify(`Invited ${inviteName.trim()} as ${inviteRole}`);
                            }}
                        >
                            <input value={inviteName} onChange={(e) => setInviteName(e.target.value)} placeholder="Family member name" required />
                            <input value={invitePhone} onChange={(e) => setInvitePhone(e.target.value)} placeholder="Phone number" required />
                            <select value={inviteRole} onChange={(e) => setInviteRole(e.target.value)}>
                                <option value="Viewer">Viewer (View shared items)</option>
                                <option value="Contributor">Contributor (Add &amp; update)</option>
                                <option value="Owner">Owner (Full control)</option>
                            </select>
                            <button type="submit" className="btn btn-primary sm"><UserPlus size={16} /> Invite</button>
                        </form>
                    )}

                    <div className="fm-family-list">
                        {familyMembers.map((m) => (
                            <FamilyMemberCard
                                key={m.id}
                                member={m}
                                isOwner={isOwner}
                                onChangeRole={(id, role) => {
                                    setFamilyMembers(familyMembers.map((mem) => (mem.id === id ? { ...mem, role } : mem)));
                                    notify(`Updated permission to ${role}`);
                                }}
                                onRevoke={(id) => {
                                    setFamilyMembers(familyMembers.filter((mem) => mem.id !== id));
                                    notify('Revoked family member access');
                                }}
                            />
                        ))}
                    </div>
                </section>
            )}

            {/* TAB 5: LAST SEEN TIMELINE (Module 7) */}
            {activeTab === 'timeline' && (
                <section className="fm-panel-card">
                    <div className="fm-sec-head">
                        <div>
                            <span className="panel-eyebrow">COMPLETE MOVEMENT AUDIT LOG</span>
                            <h2>Last Seen Timeline</h2>
                        </div>
                        <span className="fm-count-badge">{history.length} records preserved</span>
                    </div>
                    <MemoryTimeline records={history} />
                </section>
            )}

            {/* Modals */}
            <AddItemModal
                open={addOpen}
                rooms={rooms}
                currentUserRole={currentUserRole}
                onClose={() => setAddOpen(false)}
                onSave={handleCreateItem}
            />

            <EditItemModal
                item={editingItem}
                rooms={rooms}
                onClose={() => setEditingItem(null)}
                onUpdate={handleUpdateItem}
            />

            <ItemDetailsModal
                item={viewingItem}
                history={history}
                onClose={() => setViewingItem(null)}
                onConfirmHere={handleConfirmStillHere}
                onMarkOutdated={handleMarkOutdated}
                onStartGuided={startGuidedSearch}
            />

            <ConfirmationDialog
                open={Boolean(deletingItem)}
                title="Delete Saved Item?"
                message={`Are you sure you want to delete "${deletingItem?.name}"? Its past location history will remain preserved.`}
                onConfirm={handleConfirmDelete}
                onCancel={() => setDeletingItem(null)}
            />
        </div>
    );
}