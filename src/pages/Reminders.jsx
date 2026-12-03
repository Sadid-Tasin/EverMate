import { useState } from 'react';
import { Check, Trash2, Pencil, BellRing } from 'lucide-react';
import useLocal from '../hooks/useLocal.js';
import { todayStr, sortReminders } from '../utils.js';

const CATS = ['Daily Activities', 'Appointments', 'Family Events', 'Personal Tasks', 'Other'];
const blank = () => ({ title: '', date: todayStr(), time: '09:00', repeat: 'none', category: CATS[0] });

export default function Reminders() {
  const [list, setList] = useLocal('EverMate.reminders', []);
  const [f, setF] = useState(blank());
  const [editId, setEditId] = useState(null);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const save = (e) => {
    e.preventDefault();
    if (!f.title.trim()) return;
    if (editId) setList(list.map((r) => (r.id === editId ? { ...r, ...f } : r)));
    else setList([...list, { ...f, id: Date.now(), done: false }]);
    setEditId(null);
    setF(blank());
  };

  const complete = (r) =>
      setList(
          list.map((x) => {
            if (x.id !== r.id) return x;
            if (x.repeat === 'daily') {
              const d = new Date(x.date + 'T00:00');
              d.setDate(d.getDate() + 1);
              return { ...x, date: d.toLocaleDateString('en-CA') };
            }
            return { ...x, done: true };
          })
      );

  const remove = (r) => {
    if (window.confirm('Delete "' + r.title + '"?')) {
      setList(list.filter((x) => x.id !== r.id));
    }
  };

  const edit = (r) => {
    setEditId(r.id);
    setF({ title: r.title, date: r.date, time: r.time, repeat: r.repeat, category: r.category });
    window.scrollTo(0, 0);
  };

  const upcoming = sortReminders(list.filter((r) => !r.done));
  const done = list.filter((r) => r.done);
  const enableNotif = () =>
      'Notification' in window
          ? Notification.requestPermission()
          : alert('This browser does not support notifications. Reminders will still show inside EverMate.');

  return (
      <div className="standard-page">
        <div className="page-heading">
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div
                style={{
                  width: '54px',
                  height: '54px',
                  borderRadius: '16px',
                  background: '#fbf1dc',
                  color: '#b0741c',
                  display: 'grid',
                  placeItems: 'center',
                }}
            >
              <BellRing size={26} />
            </div>
            <div>
              <div className="eyebrow">DAILY SCHEDULE &amp; GENTLE ALERTS</div>
              <h1>My Reminders</h1>
              <p>Never miss important medicines, doctor appointments, or family calls.</p>
            </div>
          </div>
          <button type="button" className="btn btn-outline sm" onClick={enableNotif}>
            Turn on notifications
          </button>
        </div>

        <form className="card" onSubmit={save}>
          <h2>{editId ? 'Edit reminder' : 'New reminder'}</h2>
          <label htmlFor="ti">What do you want to remember?</label>
          <input id="ti" value={f.title} onChange={set('title')} placeholder="Example: Call my son" required />

          <div className="grid">
            <div>
              <label htmlFor="da">Date</label>
              <input id="da" type="date" value={f.date} onChange={set('date')} />
            </div>
            <div>
              <label htmlFor="tm">Time</label>
              <input id="tm" type="time" value={f.time} onChange={set('time')} />
            </div>
          </div>

          <div className="grid">
            <div>
              <label htmlFor="ca">Type</label>
              <select id="ca" value={f.category} onChange={set('category')}>
                {CATS.map((c) => (
                    <option key={c}>{c}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="re">Repeat</label>
              <select id="re" value={f.repeat} onChange={set('repeat')}>
                <option value="none">Only once</option>
                <option value="daily">Every day</option>
              </select>
            </div>
          </div>

          <div className="row" style={{ marginTop: '1rem' }}>
            <button className="btn btn-primary" type="submit">
              Save reminder
            </button>
            {editId && (
                <button
                    type="button"
                    className="btn ghost"
                    onClick={() => {
                      setEditId(null);
                      setF(blank());
                    }}
                >
                  Cancel
                </button>
            )}
          </div>
          <p className="soft">Reminders show inside EverMate while it is open. Browser notifications work only if you allow them.</p>
        </form>

        <section className="card" style={{ marginTop: '1.25rem' }}>
          <h2>Coming up ({upcoming.length})</h2>
          {upcoming.length === 0 && <p className="soft">No reminders yet. Fill the form above to add one.</p>}
          {upcoming.map((r) => (
              <div className="item" key={r.id}>
                <div>
                  <strong>{r.title}</strong>
                  <br />
                  <span className="soft">
                {r.date === todayStr() ? 'Today' : r.date}, {r.time}
                    {r.repeat === 'daily' ? ' · every day' : ''} · {r.category}
              </span>
                </div>
                <div className="row">
                  <button className="btn btn-primary sm" onClick={() => complete(r)}>
                    <Check size={18} aria-hidden /> Done
                  </button>
                  <button className="btn sm ghost" onClick={() => edit(r)} aria-label={'Edit ' + r.title}>
                    <Pencil size={18} />
                  </button>
                  <button className="btn sm ghost" onClick={() => remove(r)} aria-label={'Delete ' + r.title}>
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
          ))}
        </section>

        {done.length > 0 && (
            <section className="card" style={{ marginTop: '1.25rem' }}>
              <h2>Completed ({done.length})</h2>
              {done.map((r) => (
                  <div className="item" key={r.id}>
                    <span className="soft">✓ {r.title}</span>
                    <button className="btn sm ghost" onClick={() => remove(r)} aria-label={'Delete ' + r.title}>
                      <Trash2 size={18} />
                    </button>
                  </div>
              ))}
            </section>
        )}
      </div>
  );
}