import { useState } from 'react';
import { Phone, MessageCircle, Trash2, UserPlus } from 'lucide-react';
import useLocal from '../hooks/useLocal.js';
import { waNumber } from '../utils.js';

export default function Family() {
    const [list, setList] = useLocal('EverMate.contacts', []);
    const [f, setF] = useState({ name: '', relation: '', phone: '' });

    const add = (e) => {
        e.preventDefault();
        if (!f.name.trim() || f.phone.replace(/\D/g, '').length < 6) {
            return alert('Please type a name and a phone number.');
        }
        setList([...list, { ...f, id: Date.now() }]);
        setF({ name: '', relation: '', phone: '' });
    };

    const remove = (c) => {
        if (window.confirm('Remove ' + c.name + '?')) {
            setList(list.filter((x) => x.id !== c.id));
        }
    };

    const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

    return (
        <div className="standard-page">
            <div className="page-heading">
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <img
                        src="/images/woman-family.jpg"
                        alt="Family Connect"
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
                        <div className="eyebrow">TRUSTED CIRCLE · 1-TAP CALL &amp; WHATSAPP</div>
                        <h1>Family Connect</h1>
                        <p>Stay close to your loved ones with easy one-tap phone calls and WhatsApp messages.</p>
                    </div>
                </div>
            </div>

            {list.length === 0 && (
                <div className="card" style={{ marginBottom: '1rem' }}>
                    <p>No contacts yet. Add your son, daughter, or doctor below.</p>
                </div>
            )}

            <div className="grid">
                {list.map((c) => (
                    <div className="card em-card-interactive" key={c.id}>
                        <h2>{c.name}</h2>
                        <p className="soft">{c.relation}</p>
                        <p style={{ fontWeight: 700, color: '#6e4f3a', marginTop: '4px' }}>{c.phone}</p>
                        <div className="row" style={{ marginTop: '.85rem' }}>
                            <a className="btn btn-primary" href={'tel:' + c.phone}>
                                <Phone size={20} aria-hidden /> Call
                            </a>
                            <a
                                className="btn btn-outline"
                                href={'https://wa.me/' + waNumber(c.phone)}
                                target="_blank"
                                rel="noreferrer"
                            >
                                <MessageCircle size={20} aria-hidden /> WhatsApp
                            </a>
                            <button
                                type="button"
                                className="btn sm ghost"
                                onClick={() => remove(c)}
                                aria-label={'Remove ' + c.name}
                            >
                                <Trash2 size={18} />
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            <form className="card" onSubmit={add} style={{ marginTop: '1.25rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
                    <UserPlus size={22} color="#b5792b" />
                    <h2 style={{ margin: 0 }}>Add a contact</h2>
                </div>

                <label htmlFor="n">Name</label>
                <input id="n" value={f.name} onChange={set('name')} placeholder="Example: Amina" />

                <label htmlFor="r">Who are they? (Son, Daughter…)</label>
                <input id="r" value={f.relation} onChange={set('relation')} placeholder="Example: Daughter" />

                <label htmlFor="p">Phone number</label>
                <input id="p" type="tel" value={f.phone} onChange={set('phone')} placeholder="01XXXXXXXXX" />

                <button className="btn btn-primary" type="submit" style={{ marginTop: '1rem' }}>
                    Save contact
                </button>
                <p className="soft">Contacts are saved only in this browser.</p>
            </form>
        </div>
    );
}