import React, { useState } from 'react';
import { Plus, Trash2, CheckCircle2, Circle } from 'lucide-react';
import { useTranslation } from '../../i18n';
import { storage } from '../../services/storage';
import type { JournalEntry, PersonalDuaNote } from '../../types/app';

export function NotebooksScreen() {
  const { lang } = useTranslation();
  const [tab, setTab] = useState<'dua' | 'selam' | 'journal'>('dua');
  const [notes, setNotes] = useState<PersonalDuaNote[]>(() =>
    storage.get<PersonalDuaNote[]>('personal_duas', [])
  );
  const [journal, setJournal] = useState<JournalEntry[]>(() =>
    storage.get<JournalEntry[]>('umrah_journal', [])
  );
  const [person, setPerson] = useState('');
  const [text, setText] = useState('');
  const [jTitle, setJTitle] = useState('');
  const [jBody, setJBody] = useState('');
  const [jCity, setJCity] = useState<'mekke' | 'medine' | 'yol'>('mekke');

  const addNote = () => {
    if (!person.trim() && !text.trim()) return;
    const next: PersonalDuaNote[] = [
      {
        id: `pd-${Date.now()}`,
        kind: tab === 'selam' ? 'selam' : 'dua',
        personName: person.trim() || (lang === 'tr' ? 'Kişisel' : 'Personal'),
        text: text.trim(),
        done: false,
        createdAt: new Date().toISOString(),
      },
      ...notes,
    ];
    setNotes(next);
    storage.set('personal_duas', next);
    setPerson('');
    setText('');
  };

  const toggleNote = (id: string) => {
    const next = notes.map((n) => (n.id === id ? { ...n, done: !n.done } : n));
    setNotes(next);
    storage.set('personal_duas', next);
  };

  const deleteNote = (id: string) => {
    const next = notes.filter((n) => n.id !== id);
    setNotes(next);
    storage.set('personal_duas', next);
  };

  const addJournal = () => {
    if (!jTitle.trim() && !jBody.trim()) return;
    const next: JournalEntry[] = [
      {
        id: `j-${Date.now()}`,
        date: new Date().toLocaleDateString('tr-TR'),
        city: jCity,
        title: jTitle.trim() || (lang === 'tr' ? 'Umre Hatıram' : 'Umrah Memory'),
        body: jBody.trim(),
        tawafCount: 1,
      },
      ...journal,
    ];
    setJournal(next);
    storage.set('umrah_journal', next);
    setJTitle('');
    setJBody('');
  };

  const visibleNotes = notes.filter((n) => n.kind === (tab === 'selam' ? 'selam' : 'dua'));

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 rounded-2xl bg-[var(--bg-elevated)] p-1 text-xs font-bold">
        {[
          { id: 'dua' as const, tr: 'Dua Defteri', en: 'Dua List' },
          { id: 'selam' as const, tr: 'Ravza Selamları', en: 'Selam List' },
          { id: 'journal' as const, tr: 'Umre Günlüğü', en: 'Journal' },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`rounded-xl py-2 ${
              tab === t.id ? 'bg-[var(--bg-navy)] text-[var(--accent-gold)]' : ''
            }`}
          >
            {t[lang]}
          </button>
        ))}
      </div>

      {tab !== 'journal' ? (
        <>
          <section className="refik-card space-y-2.5 p-4">
            <input
              type="text"
              value={person}
              onChange={(e) => setPerson(e.target.value)}
              placeholder={
                tab === 'selam'
                  ? lang === 'tr'
                    ? 'Selam gönderen kişi (ör. Annem, Ahmet amca)'
                    : 'Sender name'
                  : lang === 'tr'
                  ? 'Kimin için dua edilecek?'
                  : 'Who to pray for?'
              }
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 py-2 text-sm outline-none"
            />
            <textarea
              rows={2}
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder={
                tab === 'selam'
                  ? lang === 'tr'
                    ? 'Emanet selam notu...'
                    : 'Entrusted Salam note...'
                  : lang === 'tr'
                  ? 'Özel dua isteği...'
                  : 'Supplication note...'
              }
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 py-2 text-xs outline-none"
            />
            <button
              type="button"
              onClick={addNote}
              className="refik-gold-btn flex w-full items-center justify-center gap-1.5 py-2.5 text-xs"
            >
              <Plus className="h-4 w-4" />
              <span>{lang === 'tr' ? 'Listeye Ekle' : 'Add to List'}</span>
            </button>
          </section>

          <div className="space-y-2">
            {visibleNotes.map((n) => (
              <div key={n.id} className="refik-card flex items-start justify-between gap-2 p-3">
                <button
                  type="button"
                  onClick={() => toggleNote(n.id)}
                  className="flex flex-1 items-start gap-2 text-left"
                >
                  {n.done ? (
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[var(--success)]" />
                  ) : (
                    <Circle className="mt-0.5 h-5 w-5 shrink-0 text-[var(--border-subtle)]" />
                  )}
                  <div>
                    <p className={`text-sm font-bold ${n.done ? 'line-through opacity-60' : ''}`}>
                      {n.personName}
                    </p>
                    {n.text && <p className="text-xs text-[var(--text-secondary)]">{n.text}</p>}
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => deleteNote(n.id)}
                  className="p-1.5 text-[var(--danger)]"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </>
      ) : (
        <>
          <section className="refik-card space-y-2.5 p-4">
            <div className="flex gap-1.5 text-xs font-bold">
              {(['mekke', 'medine', 'yol'] as const).map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setJCity(c)}
                  className={`rounded-full px-3 py-1 ${
                    jCity === c ? 'bg-[var(--bg-navy)] text-[var(--accent-gold)]' : 'bg-[var(--bg-elevated)]'
                  }`}
                >
                  {c === 'mekke' ? 'Mekke' : c === 'medine' ? 'Medine' : 'Yolculuk'}
                </button>
              ))}
            </div>
            <input
              type="text"
              value={jTitle}
              onChange={(e) => setJTitle(e.target.value)}
              placeholder={lang === 'tr' ? 'Günün başlığı...' : 'Entry title...'}
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 py-2 text-sm outline-none"
            />
            <textarea
              rows={3}
              value={jBody}
              onChange={(e) => setJBody(e.target.value)}
              placeholder={lang === 'tr' ? 'Bugün yaşadığınız manevi hatıraları yazın...' : 'Write your memories...'}
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 py-2 text-xs outline-none"
            />
            <button
              type="button"
              onClick={addJournal}
              className="refik-gold-btn flex w-full items-center justify-center gap-1.5 py-2.5 text-xs"
            >
              <Plus className="h-4 w-4" />
              <span>{lang === 'tr' ? 'Günlüğe Kaydet' : 'Save Entry'}</span>
            </button>
          </section>

          <div className="space-y-2.5">
            {journal.map((entry) => (
              <div key={entry.id} className="refik-card p-3.5">
                <div className="flex items-center justify-between text-[11px] text-[var(--accent-gold)]">
                  <span className="font-bold uppercase">{entry.city}</span>
                  <span>{entry.date}</span>
                </div>
                <h3 className="mt-1 text-sm font-bold">{entry.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">{entry.body}</p>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
