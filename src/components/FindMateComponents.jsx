
import { useState, useRef } from 'react';
import {
    Search, Mic, MicOff, Plus, MapPin, Clock, CheckCircle2, AlertTriangle,
    Edit3, Trash2, Eye, Navigation, Volume2, Camera, Upload, X, Share2,
    ShieldCheck, Home, ArrowRight, RotateCcw, UserPlus, History, Sparkles, Phone
} from 'lucide-react';
import {
    FM_CATEGORIES as DEFAULT_CATEGORIES,
    getConfidenceStatus,
    suggestItemFromPhoto,
    formatReadableDate,
} from '../utils.js';

// 1. LocationStatusBadge
export function LocationStatusBadge({ item }) {
    const status = getConfidenceStatus(item);
    return (
        <span className={`fm-status-badge tone-${status.tone}`} title={status.message}>
      {status.tone === 'good' && <CheckCircle2 size={14} />}
            {status.tone !== 'good' && <AlertTriangle size={14} />}
            <span>{status.label}</span>
    </span>
    );
}

// 2. EmptyState
export function EmptyState({ icon: Icon = Search, title, description, actionLabel, onAction }) {
    return (
        <div className="fm-empty-state">
            <div className="fm-empty-icon"><Icon size={30} /></div>
            <h3>{title}</h3>
            <p>{description}</p>
            {actionLabel && onAction && (
                <button type="button" className="btn btn-primary" onClick={onAction}>
                    <Plus size={18} /> {actionLabel}
                </button>
            )}
        </div>
    );
}

// 3. ConfirmationDialog
export function ConfirmationDialog({ open, title, message, confirmText = 'Confirm Delete', onConfirm, onCancel }) {
    if (!open) return null;
    return (
        <div className="fm-modal-backdrop" role="dialog" aria-modal="true">
            <div className="fm-modal-box sm">
                <div className="fm-modal-head">
                    <h3>{title}</h3>
                    <button type="button" className="icon-button" onClick={onCancel} aria-label="Close"><X size={20} /></button>
                </div>
                <p style={{ margin: '10px 0 20px' }}>{message}</p>
                <div className="row" style={{ justifyContent: 'flex-end' }}>
                    <button type="button" className="btn btn-outline" onClick={onCancel}>Cancel</button>
                    <button type="button" className="btn danger" onClick={onConfirm}>{confirmText}</button>
                </div>
            </div>
        </div>
    );
}

// 4. LoadingSkeleton
export function LoadingSkeleton() {
    return (
        <div className="fm-skeleton-grid" aria-busy="true">
            {[1, 2, 3].map((n) => (
                <div key={n} className="fm-skeleton-card" />
            ))}
        </div>
    );
}

// 5. VoiceSearchButton (Bangla + English SpeechRecognition)
export function VoiceSearchButton({ lang = 'en-US', onTranscript, onFeedback }) {
    const [listening, setListening] = useState(false);

    const startListening = () => {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SpeechRecognition) {
            onFeedback?.('Voice recognition is not supported in this browser. Please type your search in the box.');
            return;
        }
        const recognition = new SpeechRecognition();
        recognition.lang = lang === 'bn' ? 'bn-BD' : 'en-US';
        recognition.interimResults = false;
        recognition.maxAlternatives = 1;

        recognition.onstart = () => setListening(true);
        recognition.onend = () => setListening(false);
        recognition.onerror = () => {
            setListening(false);
            onFeedback?.('Could not hear clearly. Please try again or type below.');
        };
        recognition.onresult = (event) => {
            const spoken = event.results[0][0].transcript;
            onTranscript(spoken);
        };
        recognition.start();
    };

    return (
        <button
            type="button"
            onClick={startListening}
            className={'btn fm-voice-btn ' + (listening ? 'listening' : 'btn-outline')}
            aria-label="Voice Search"
        >
            {listening ? <MicOff size={20} /> : <Mic size={20} />}
            <span>{listening ? 'Listening...' : 'Voice Search'}</span>
        </button>
    );
}

// 6. ItemSearchBar
export function ItemSearchBar({ query, setQuery, onSearch, recentSearches, lang, onFeedback, t }) {
    return (
        <div className="fm-search-wrapper">
            <form
                className="fm-search-bar"
                onSubmit={(e) => {
                    e.preventDefault();
                    onSearch(query);
                }}
            >
                <Search size={22} className="fm-search-icon" />
                <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={t.searchPlaceholder}
                    aria-label={t.searchPlaceholder}
                />
                {query && (
                    <button type="button" className="fm-clear-input" onClick={() => { setQuery(''); onSearch(''); }} aria-label="Clear search">
                        <X size={18} />
                    </button>
                )}
                <VoiceSearchButton
                    lang={lang}
                    onTranscript={(spoken) => {
                        setQuery(spoken);
                        onSearch(spoken);
                    }}
                    onFeedback={onFeedback}
                />
                <button type="submit" className="btn btn-primary">
                    {t.searchBtn}
                </button>
            </form>

            {/* Quick Bangla & English Example Prompts */}
            <div className="fm-quick-queries">
                <span>{t.tryAsking}:</span>
                {['Where are my glasses?', 'Amar choshma kothay?', 'Find my house keys', 'Amar important documents kothay?'].map((sample) => (
                    <button
                        type="button"
                        key={sample}
                        className="fm-chip-btn"
                        onClick={() => {
                            setQuery(sample);
                            onSearch(sample);
                        }}
                    >
                        {sample}
                    </button>
                ))}
            </div>

            {recentSearches.length > 0 && (
                <div className="fm-recent-searches">
                    <small><History size={13} /> {t.recentSearches}:</small>
                    {recentSearches.slice(0, 5).map((term, idx) => (
                        <button
                            type="button"
                            key={idx}
                            className="fm-history-pill"
                            onClick={() => {
                                setQuery(term);
                                onSearch(term);
                            }}
                        >
                            {term}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}

// 7. ItemCard
export function ItemCard({
                             item,
                             canEdit = true,
                             onView,
                             onEdit,
                             onDelete,
                             onStartGuided,
                             onConfirmHere,
                             onSpeak,
                         }) {
    const confidence = getConfidenceStatus(item);
    return (
        <article className="fm-item-card">
            <div className="fm-item-top">
                {item.photo ? (
                    <img src={item.photo} alt={item.name} className="fm-item-thumb" />
                ) : (
                    <div className="fm-item-placeholder">{item.category.slice(0, 2).toUpperCase()}</div>
                )}
                <div className="fm-item-title-block">
                    <span className="fm-cat-pill">{item.category}</span>
                    <h3>{item.name}</h3>
                    <LocationStatusBadge item={item} />
                </div>
            </div>

            <div className="fm-location-banner">
                <MapPin size={18} />
                <div>
                    <strong>{item.room} → {item.exactLocation}</strong>
                    <small>{confidence.message}</small>
                </div>
            </div>

            {item.notes && <p className="fm-item-notes">{item.notes}</p>}

            <div className="fm-item-meta">
                <span><Clock size={13} /> Updated {formatReadableDate(item.updatedAt)}</span>
                <span>By {item.savedBy}</span>
            </div>

            <div className="fm-item-actions">
                <button type="button" className="btn btn-primary sm" onClick={() => onStartGuided(item)}>
                    <Navigation size={15} /> Guide Me
                </button>
                <button type="button" className="btn btn-outline sm" onClick={() => onConfirmHere(item)} title="Confirm item is still here">
                    <CheckCircle2 size={15} /> Still Here
                </button>
                <button type="button" className="btn ghost sm" onClick={() => onSpeak(item)} title="Read location aloud">
                    <Volume2 size={15} />
                </button>
                <button type="button" className="btn ghost sm" onClick={() => onView(item)} title="View details & timeline">
                    <Eye size={15} />
                </button>
                {canEdit && (
                    <>
                        <button type="button" className="btn ghost sm" onClick={() => onEdit(item)} title="Edit location">
                            <Edit3 size={15} />
                        </button>
                        <button type="button" className="btn ghost sm" onClick={() => onDelete(item)} title="Delete item">
                            <Trash2 size={15} />
                        </button>
                    </>
                )}
            </div>
        </article>
    );
}

// 8. AddItemModal (Text, Voice, Photo Upload, Camera Capture + AI Vision Suggestion)
export function AddItemModal({ open, rooms, currentUserRole, onClose, onSave }) {
    const [name, setName] = useState('');
    const [category, setCategory] = useState('Glasses');
    const [photo, setPhoto] = useState('');
    const [aiSuggestion, setAiSuggestion] = useState(null);
    const [home] = useState('My Home');
    const [room, setRoom] = useState(rooms[0]?.name || 'Bedroom');
    const [exactLocation, setExactLocation] = useState(rooms[0]?.subLocations[0] || 'Bedside Table');
    const [notes, setNotes] = useState('');
    const [isShared, setIsShared] = useState(true);
    const [frequentlyUsed, setFrequentlyUsed] = useState(false);
    const [error, setError] = useState('');
    const fileRef = useRef(null);
    const cameraRef = useRef(null);

    if (!open) return null;

    const selectedRoomObj = rooms.find((r) => r.name === room) || rooms[0];

    const handleRoomChange = (newRoom) => {
        setRoom(newRoom);
        const found = rooms.find((r) => r.name === newRoom);
        setExactLocation(found?.subLocations[0] || 'Main Area');
    };

    const handlePhotoFile = (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        if (!file.type.startsWith('image/')) {
            setError('Please upload a valid image file.');
            return;
        }
        setError('');
        const suggestion = suggestItemFromPhoto(file.name);
        setAiSuggestion(suggestion);
        if (!name.trim()) {
            setName(suggestion.suggestedName);
            setCategory(suggestion.suggestedCategory);
        }
        const reader = new FileReader();
        reader.onload = () => setPhoto(String(reader.result || ''));
        reader.readAsDataURL(file);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!name.trim()) {
            setError('Please enter or confirm the item name.');
            return;
        }
        const now = new Date().toISOString();
        onSave({
            id: 'fm-' + Date.now(),
            name: name.trim(),
            category,
            photo,
            home,
            room,
            exactLocation: exactLocation.trim() || 'General Spot',
            notes: notes.trim(),
            savedBy: currentUserRole,
            isShared,
            frequentlyUsed,
            outdated: false,
            lastConfirmedAt: now,
            createdAt: now,
            updatedAt: now,
        });
        setName('');
        setPhoto('');
        setAiSuggestion(null);
        setNotes('');
        onClose();
    };

    return (
        <div className="fm-modal-backdrop" role="dialog" aria-modal="true">
            <div className="fm-modal-box">
                <div className="fm-modal-head">
                    <div>
                        <span className="panel-eyebrow">AI OBJECT MEMORY</span>
                        <h2>Save New Household Item</h2>
                    </div>
                    <button type="button" className="icon-button" onClick={onClose} aria-label="Close"><X size={20} /></button>
                </div>

                <form onSubmit={handleSubmit} className="fm-form-grid">
                    {/* Photo Upload & Camera Capture */}
                    <div className="fm-photo-upload-box">
                        {photo ? (
                            <div className="fm-preview-wrap">
                                <img src={photo} alt="Preview" className="fm-upload-preview" />
                                <button type="button" className="btn ghost sm" onClick={() => { setPhoto(''); setAiSuggestion(null); }}>
                                    Remove Photo
                                </button>
                            </div>
                        ) : (
                            <div className="fm-upload-actions">
                                <button type="button" className="btn btn-outline sm" onClick={() => fileRef.current?.click()}>
                                    <Upload size={16} /> Upload Photo
                                </button>
                                <button type="button" className="btn btn-outline sm" onClick={() => cameraRef.current?.click()}>
                                    <Camera size={16} /> Camera Capture
                                </button>
                            </div>
                        )}
                        <input ref={fileRef} type="file" accept="image/*" hidden onChange={handlePhotoFile} />
                        <input ref={cameraRef} type="file" accept="image/*" capture="environment" hidden onChange={handlePhotoFile} />

                        {aiSuggestion && (
                            <div className="fm-ai-banner">
                                <Sparkles size={16} />
                                <div>
                                    <strong>{aiSuggestion.confidence}</strong>
                                    <small>Suggested: &ldquo;{aiSuggestion.suggestedName}&rdquo; ({aiSuggestion.suggestedCategory}) — You can edit below.</small>
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="fm-two-col">
                        <div>
                            <label>Item Name (Edit &amp; Confirm) *</label>
                            <div className="row">
                                <input
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    placeholder="e.g., Reading Glasses, House Keys"
                                    required
                                />
                                <VoiceSearchButton lang="en-US" onTranscript={(txt) => setName(txt)} />
                            </div>
                        </div>

                        <div>
                            <label>Category</label>
                            <select value={category} onChange={(e) => setCategory(e.target.value)}>
                                {DEFAULT_CATEGORIES.map((c) => (
                                    <option key={c} value={c}>{c}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div className="fm-two-col">
                        <div>
                            <label>Room *</label>
                            <select value={room} onChange={(e) => handleRoomChange(e.target.value)}>
                                {rooms.map((r) => (
                                    <option key={r.id} value={r.name}>{r.name}</option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label>Exact Sub-Location *</label>
                            <select value={exactLocation} onChange={(e) => setExactLocation(e.target.value)}>
                                {selectedRoomObj?.subLocations.map((sub) => (
                                    <option key={sub} value={sub}>{sub}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div>
                        <label>Helpful Notes (Color, Box, Pouch, etc.)</label>
                        <input
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                            placeholder="e.g., Inside brown hard case next to lamp"
                        />
                    </div>

                    <div className="fm-checkbox-row">
                        <label className="fm-check-label">
                            <input type="checkbox" checked={isShared} onChange={(e) => setIsShared(e.target.checked)} />
                            <span>Share with trusted family members</span>
                        </label>
                        <label className="fm-check-label">
                            <input type="checkbox" checked={frequentlyUsed} onChange={(e) => setFrequentlyUsed(e.target.checked)} />
                            <span>Pin to Frequently Used Items</span>
                        </label>
                    </div>

                    {error && <p className="fm-error-text">{error}</p>}

                    <div className="row" style={{ justifyContent: 'flex-end', marginTop: '8px' }}>
                        <button type="button" className="btn btn-outline" onClick={onClose}>Cancel</button>
                        <button type="submit" className="btn btn-primary">Save Item Memory</button>
                    </div>
                </form>
            </div>
        </div>
    );
}

// 9. EditItemModal
export function EditItemModal({ item, rooms, onClose, onUpdate }) {
    const [name, setName] = useState(item?.name || '');
    const [category, setCategory] = useState(item?.category || 'Other');
    const [room, setRoom] = useState(item?.room || 'Bedroom');
    const [exactLocation, setExactLocation] = useState(item?.exactLocation || '');
    const [notes, setNotes] = useState(item?.notes || '');
    const [moveNote, setMoveNote] = useState('');
    const [isShared, setIsShared] = useState(Boolean(item?.isShared));
    const [frequentlyUsed, setFrequentlyUsed] = useState(Boolean(item?.frequentlyUsed));

    if (!item) return null;

    const selectedRoomObj = rooms.find((r) => r.name === room) || rooms[0];

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!name.trim()) return;
        onUpdate(
            item,
            {
                ...item,
                name: name.trim(),
                category,
                room,
                exactLocation: exactLocation.trim() || 'General Spot',
                notes: notes.trim(),
                isShared,
                frequentlyUsed,
                outdated: false,
                lastConfirmedAt: new Date().toISOString(),
                updatedAt: new Date().toISOString(),
            },
            moveNote.trim() || 'Updated item location'
        );
        onClose();
    };

    return (
        <div className="fm-modal-backdrop" role="dialog" aria-modal="true">
            <div className="fm-modal-box">
                <div className="fm-modal-head">
                    <div>
                        <span className="panel-eyebrow">UPDATE LOCATION &amp; DETAILS</span>
                        <h2>Edit {item.name}</h2>
                    </div>
                    <button type="button" className="icon-button" onClick={onClose} aria-label="Close"><X size={20} /></button>
                </div>

                <form onSubmit={handleSubmit} className="fm-form-grid">
                    <div className="fm-two-col">
                        <div>
                            <label>Item Name *</label>
                            <input value={name} onChange={(e) => setName(e.target.value)} required />
                        </div>
                        <div>
                            <label>Category</label>
                            <select value={category} onChange={(e) => setCategory(e.target.value)}>
                                {DEFAULT_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                            </select>
                        </div>
                    </div>

                    <div className="fm-two-col">
                        <div>
                            <label>New Room</label>
                            <select
                                value={room}
                                onChange={(e) => {
                                    setRoom(e.target.value);
                                    const found = rooms.find((r) => r.name === e.target.value);
                                    setExactLocation(found?.subLocations[0] || 'General Spot');
                                }}
                            >
                                {rooms.map((r) => <option key={r.id} value={r.name}>{r.name}</option>)}
                            </select>
                        </div>
                        <div>
                            <label>Exact Sub-Location</label>
                            <select value={exactLocation} onChange={(e) => setExactLocation(e.target.value)}>
                                {selectedRoomObj?.subLocations.map((sub) => <option key={sub} value={sub}>{sub}</option>)}
                            </select>
                        </div>
                    </div>

                    <div>
                        <label>Timeline Update Note (Optional)</label>
                        <input
                            value={moveNote}
                            onChange={(e) => setMoveNote(e.target.value)}
                            placeholder="e.g., Moved after reading newspaper"
                        />
                    </div>

                    <div>
                        <label>Item Notes</label>
                        <input value={notes} onChange={(e) => setNotes(e.target.value)} />
                    </div>

                    <div className="fm-checkbox-row">
                        <label className="fm-check-label">
                            <input type="checkbox" checked={isShared} onChange={(e) => setIsShared(e.target.checked)} />
                            <span>Share with family members</span>
                        </label>
                        <label className="fm-check-label">
                            <input type="checkbox" checked={frequentlyUsed} onChange={(e) => setFrequentlyUsed(e.target.checked)} />
                            <span>Frequently Used Item</span>
                        </label>
                    </div>

                    <div className="row" style={{ justifyContent: 'flex-end' }}>
                        <button type="button" className="btn btn-outline" onClick={onClose}>Cancel</button>
                        <button type="submit" className="btn btn-primary">Save Changes</button>
                    </div>
                </form>
            </div>
        </div>
    );
}

// 10. MemoryTimeline
export function MemoryTimeline({ records }) {
    if (!records || records.length === 0) {
        return <p className="soft">No movement history recorded yet.</p>;
    }
    return (
        <div className="fm-timeline-list">
            {records.map((rec) => (
                <div key={rec.id} className="fm-timeline-entry">
                    <div className="fm-tl-dot" />
                    <div className="fm-tl-body">
                        <div className="fm-tl-head">
                            <strong>{rec.itemName}</strong>
                            <small>{formatReadableDate(rec.timestamp)}</small>
                        </div>
                        <p className="fm-tl-route">
                            {rec.prevRoom ? (
                                <>Moved from <span>{rec.prevRoom} → {rec.prevLocation}</span> to <strong>{rec.newRoom} → {rec.newLocation}</strong></>
                            ) : (
                                <>Saved at <strong>{rec.newRoom} → {rec.newLocation}</strong></>
                            )}
                        </p>
                        <small className="soft">Updated by {rec.updatedBy}{rec.note ? ` · "${rec.note}"` : ''}</small>
                    </div>
                </div>
            ))}
        </div>
    );
}

// 11. ItemDetailsModal
export function ItemDetailsModal({ item, history, onClose, onConfirmHere, onMarkOutdated, onStartGuided }) {
    if (!item) return null;
    const itemHistory = history.filter((h) => h.itemId === item.id);
    const status = getConfidenceStatus(item);

    return (
        <div className="fm-modal-backdrop" role="dialog" aria-modal="true">
            <div className="fm-modal-box">
                <div className="fm-modal-head">
                    <div>
                        <span className="fm-cat-pill">{item.category}</span>
                        <h2>{item.name}</h2>
                    </div>
                    <button type="button" className="icon-button" onClick={onClose} aria-label="Close"><X size={20} /></button>
                </div>

                {item.photo && <img src={item.photo} alt={item.name} className="fm-detail-photo" />}

                <div className="fm-detail-grid">
                    <div><small>CURRENT LOCATION</small><strong>{item.room} → {item.exactLocation}</strong></div>
                    <div><small>RELIABILITY STATUS</small><LocationStatusBadge item={item} /></div>
                    <div><small>LAST CONFIRMED</small><strong>{formatReadableDate(item.lastConfirmedAt)}</strong></div>
                    <div><small>SAVED BY</small><strong>{item.savedBy}</strong></div>
                </div>

                <p className="fm-detail-note">{status.message} {item.notes && `Notes: ${item.notes}`}</p>

                <div className="row" style={{ margin: '14px 0' }}>
                    <button type="button" className="btn btn-primary sm" onClick={() => { onClose(); onStartGuided(item); }}>
                        <Navigation size={15} /> Start Guided Search
                    </button>
                    <button type="button" className="btn btn-outline sm" onClick={() => onConfirmHere(item)}>
                        <CheckCircle2 size={15} /> Confirm Still Here
                    </button>
                    <button type="button" className="btn ghost sm" onClick={() => onMarkOutdated(item)}>
                        <AlertTriangle size={15} /> Mark Outdated
                    </button>
                </div>

                <h4 style={{ margin: '16px 0 10px' }}>Last Seen Timeline</h4>
                <MemoryTimeline records={itemHistory} />
            </div>
        </div>
    );
}

// 12. HomeMap (Interactive Virtual Home & Custom Room/Location Builder)
export function HomeMap({ rooms, items, selectedRoomName, onSelectRoom, onAddCustomRoom, onAddSubLocation, onSelectItem }) {
    const [newRoomName, setNewRoomName] = useState('');
    const [newSubName, setNewSubName] = useState('');

    const activeRoom = rooms.find((r) => r.name === selectedRoomName) || rooms[0];
    const roomItems = items.filter((it) => it.room === activeRoom?.name);

    return (
        <div className="fm-homemap-wrap">
            <div className="fm-room-grid">
                {rooms.map((r) => {
                    const count = items.filter((i) => i.room === r.name).length;
                    const isSelected = r.name === activeRoom?.name;
                    return (
                        <button
                            type="button"
                            key={r.id}
                            onClick={() => onSelectRoom(r.name)}
                            className={'fm-room-card ' + (isSelected ? 'active' : '')}
                        >
                            <div className="fm-room-card-top">
                                <Home size={20} />
                                <span className="fm-count-badge">{count} item{count !== 1 ? 's' : ''}</span>
                            </div>
                            <strong>{r.name}</strong>
                            <small>{r.subLocations.length} spots</small>
                        </button>
                    );
                })}
            </div>

            {/* Add Custom Room */}
            <form
                className="fm-inline-add"
                onSubmit={(e) => {
                    e.preventDefault();
                    if (!newRoomName.trim()) return;
                    onAddCustomRoom(newRoomName.trim());
                    setNewRoomName('');
                }}
            >
                <input
                    value={newRoomName}
                    onChange={(e) => setNewRoomName(e.target.value)}
                    placeholder="Add custom room (e.g., Prayer Room, Balcony)..."
                />
                <button type="submit" className="btn btn-outline sm"><Plus size={15} /> Add Room</button>
            </form>

            {/* Selected Room Sub-Locations & Stored Items */}
            {activeRoom && (
                <div className="fm-room-inspector">
                    <div className="fm-inspector-head">
                        <div>
                            <span className="panel-eyebrow">SELECTED ROOM</span>
                            <h3>{activeRoom.name} ({roomItems.length} saved items)</h3>
                        </div>
                        <form
                            className="row"
                            onSubmit={(e) => {
                                e.preventDefault();
                                if (!newSubName.trim()) return;
                                onAddSubLocation(activeRoom.name, newSubName.trim());
                                setNewSubName('');
                            }}
                        >
                            <input
                                value={newSubName}
                                onChange={(e) => setNewSubName(e.target.value)}
                                placeholder="New spot (e.g., Top Drawer)"
                                style={{ maxWidth: '210px' }}
                            />
                            <button type="submit" className="btn btn-outline sm"><Plus size={14} /> Add Spot</button>
                        </form>
                    </div>

                    <div className="fm-sub-pills">
                        {activeRoom.subLocations.map((sub) => (
                            <span key={sub} className="fm-spot-chip"><MapPin size={13} /> {sub}</span>
                        ))}
                    </div>

                    {roomItems.length === 0 ? (
                        <p className="soft" style={{ marginTop: '12px' }}>No items saved in {activeRoom.name} yet.</p>
                    ) : (
                        <div className="fm-room-items-list">
                            {roomItems.map((it) => (
                                <button
                                    type="button"
                                    key={it.id}
                                    className="fm-room-item-row"
                                    onClick={() => onSelectItem(it)}
                                >
                                    <div>
                                        <strong>{it.name}</strong>
                                        <small>{it.room} → {it.exactLocation}</small>
                                    </div>
                                    <div className="row">
                                        <LocationStatusBadge item={it} />
                                        <ArrowRight size={16} />
                                    </div>
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}

// 13. GuidedSearchStepper
export function GuidedSearchStepper({
                                        session,
                                        item,
                                        itemHistory,
                                        familyMembers,
                                        onNextStep,
                                        onFound,
                                        onNotFound,
                                        onConfirmLocation,
                                        onOpenEdit,
                                        onSwitchRoom,
                                        onExit,
                                    }) {
    if (!session || !item) return null;

    const steps = [
        `Please go to the ${item.room}.`,
        `Look at or inside the ${item.exactLocation}.`,
        `Check carefully around ${item.exactLocation}${item.notes ? ` (${item.notes})` : ''}.`,
        `Did you find your ${item.name}?`,
    ];

    const currentIdx = session.stepIndex;

    return (
        <div className="fm-guided-card">
            <div className="fm-guided-top">
                <div>
                    <span className="panel-eyebrow">STEP-BY-STEP GUIDED SEARCH</span>
                    <h2>Finding: {item.name}</h2>
                </div>
                <button type="button" className="btn ghost sm" onClick={onExit}>
                    Pause &amp; Exit
                </button>
            </div>

            {/* Progress Bar */}
            <div className="fm-step-progress">
                {steps.map((_, i) => (
                    <div key={i} className={'fm-step-bar ' + (i <= currentIdx ? 'done' : '')} />
                ))}
            </div>

            {item.photo && <img src={item.photo} alt={item.name} className="fm-guided-photo" />}

            {session.outcome === 'searching' && (
                <div className="fm-step-body">
                    <span className="fm-step-badge">STEP {currentIdx + 1} OF {steps.length}</span>
                    <h3>{steps[currentIdx]}</h3>
                    <p className="soft">Last saved spot: <strong>{item.room} → {item.exactLocation}</strong></p>

                    {currentIdx < steps.length - 1 ? (
                        <button type="button" className="btn btn-primary" onClick={onNextStep}>
                            I Am There · Next Step <ArrowRight size={18} />
                        </button>
                    ) : (
                        <div className="fm-guided-verdict-btns">
                            <button type="button" className="btn btn-primary" onClick={onFound}>
                                <CheckCircle2 size={20} /> Yes, I Found It
                            </button>
                            <button type="button" className="btn danger" onClick={onNotFound}>
                                <AlertTriangle size={20} /> No, I Didn&apos;t Find It
                            </button>
                        </div>
                    )}
                </div>
            )}

            {session.outcome === 'found' && (
                <div className="fm-step-body success">
                    <CheckCircle2 size={42} />
                    <h3>Wonderful! You found your {item.name}.</h3>
                    <p>Would you like to confirm it is still in {item.room} ({item.exactLocation}) or update to a new spot?</p>
                    <div className="row" style={{ justifyContent: 'center', flexWrap: 'wrap' }}>
                        <button type="button" className="btn btn-primary" onClick={() => onConfirmLocation(item)}>
                            Confirm Location &amp; Finish
                        </button>
                        <button type="button" className="btn btn-outline" onClick={() => onOpenEdit(item)}>
                            Update New Location
                        </button>
                    </div>
                </div>
            )}

            {session.outcome === 'not_found' && (
                <div className="fm-step-body warn">
                    <AlertTriangle size={38} />
                    <h3>Let&apos;s check other places for your {item.name}</h3>

                    {itemHistory.length > 0 && (
                        <div className="fm-alt-box">
                            <strong>Previous Saved Locations:</strong>
                            {itemHistory.slice(0, 3).map((h) => (
                                <div key={h.id} className="fm-alt-row">
                                    <span>{h.prevRoom || h.newRoom} → {h.prevLocation || h.newLocation}</span>
                                    <small>{formatReadableDate(h.timestamp)}</small>
                                </div>
                            ))}
                        </div>
                    )}

                    <div className="row" style={{ justifyContent: 'center', flexWrap: 'wrap', marginTop: '12px' }}>
                        <button type="button" className="btn btn-outline" onClick={onSwitchRoom}>
                            <Home size={16} /> Search Another Room
                        </button>
                        <button type="button" className="btn btn-outline" onClick={() => onOpenEdit(item)}>
                            <Edit3 size={16} /> Update Location
                        </button>
                        {familyMembers[0] && (
                            <a href={`tel:${familyMembers[0].phone}`} className="btn btn-primary">
                                <Phone size={16} /> Call {familyMembers[0].name}
                            </a>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}

// 14. FamilyMemberCard
export function FamilyMemberCard({ member, isOwner, onChangeRole, onRevoke }) {
    return (
        <div className="fm-family-card">
            <div>
                <strong>{member.name}</strong>
                <small style={{ display: 'block' }}>{member.phone} · {member.status}</small>
            </div>
            <div className="row">
                {isOwner ? (
                    <>
                        <select
                            value={member.role}
                            onChange={(e) => onChangeRole(member.id, e.target.value)}
                            aria-label={`Role for ${member.name}`}
                        >
                            <option value="Viewer">Viewer</option>
                            <option value="Contributor">Contributor</option>
                            <option value="Owner">Owner</option>
                        </select>
                        <button type="button" className="btn ghost sm" onClick={() => onRevoke(member.id)}>
                            Revoke
                        </button>
                    </>
                ) : (
                    <span className="fm-cat-pill">{member.role}</span>
                )}
            </div>
        </div>
    );
}