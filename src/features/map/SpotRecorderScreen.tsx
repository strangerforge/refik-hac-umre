import React, { useEffect, useState } from 'react';
import { Camera, MapPin, Trash2, Plus } from 'lucide-react';
import { Geolocation } from '@capacitor/geolocation';
import { useTranslation } from '../../i18n';
import { storage } from '../../services/storage';
import type { SavedSpot } from '../../types/app';

export function SpotRecorderScreen() {
  const { lang } = useTranslation();
  const [spots, setSpots] = useState<SavedSpot[]>(() => storage.get<SavedSpot[]>('saved_spots', []));
  const [photos, setPhotos] = useState<Record<string, string>>({});
  const [kind, setKind] = useState<SavedSpot['kind']>('gate');
  const [title, setTitle] = useState('');
  const [note, setNote] = useState('');
  const [pendingPhoto, setPendingPhoto] = useState<string | null>(null);

  useEffect(() => {
    spots.forEach((s) => {
      if (s.photoBlobKey && !photos[s.photoBlobKey]) {
        void storage.getBlob(s.photoBlobKey).then((val) => {
          if (val) setPhotos((prev) => ({ ...prev, [s.photoBlobKey!]: val }));
        });
      }
    });
  }, [spots, photos]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') setPendingPhoto(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleAddSpot = async () => {
    if (!title.trim()) return;
    let lat: number | null = null;
    let lng: number | null = null;
    try {
      const pos = await Geolocation.getCurrentPosition({ timeout: 5000 });
      lat = pos.coords.latitude;
      lng = pos.coords.longitude;
    } catch {
      // Optional GPS
    }

    const id = `spot-${Date.now()}`;
    let photoBlobKey: string | undefined;
    if (pendingPhoto) {
      photoBlobKey = `photo_${id}`;
      await storage.setBlob(photoBlobKey, pendingPhoto);
      setPhotos((prev) => ({ ...prev, [photoBlobKey!]: pendingPhoto }));
    }

    const next: SavedSpot[] = [
      { id, kind, title: title.trim(), note: note.trim(), lat, lng, photoBlobKey, savedAt: new Date().toISOString() },
      ...spots,
    ];
    setSpots(next);
    storage.set('saved_spots', next);
    setTitle('');
    setNote('');
    setPendingPhoto(null);
  };

  const handleDelete = (spot: SavedSpot) => {
    const next = spots.filter((s) => s.id !== spot.id);
    setSpots(next);
    storage.set('saved_spots', next);
    if (spot.photoBlobKey) void storage.deleteBlob(spot.photoBlobKey);
  };

  return (
    <div className="space-y-4">
      <section className="refik-card space-y-3 p-4">
        <h2 className="font-serif-title text-base font-bold text-[var(--accent-gold)]">
          {lang === 'tr' ? 'Kapı, Otel & Ayakkabı Dolabı Kaydet' : 'Save Gate, Hotel & Shoe Locker'}
        </h2>
        <div className="grid grid-cols-4 gap-1.5 text-[11px] font-bold">
          {[
            { id: 'gate' as const, tr: 'Kapı', en: 'Gate' },
            { id: 'shoe_locker' as const, tr: 'Ayakkabı', en: 'Locker' },
            { id: 'hotel' as const, tr: 'Otel', en: 'Hotel' },
            { id: 'meeting' as const, tr: 'Buluşma', en: 'Meeting' },
          ].map((k) => (
            <button
              key={k.id}
              type="button"
              onClick={() => setKind(k.id)}
              className={`rounded-xl py-1.5 ${
                kind === k.id ? 'bg-[var(--bg-navy)] text-[var(--accent-gold)]' : 'bg-[var(--bg-elevated)]'
              }`}
            >
              {k[lang]}
            </button>
          ))}
        </div>

        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder={lang === 'tr' ? 'Ör: Kapı 79 · Raf 14 Ayakkabılık' : 'e.g. Gate 79 · Locker 14'}
          className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 py-2 text-sm outline-none"
        />
        <input
          type="text"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder={lang === 'tr' ? 'Kısa not (isteğe bağlı)...' : 'Short note (optional)...'}
          className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 py-2 text-xs outline-none"
        />

        <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-[var(--accent-gold)] p-3 text-xs font-bold text-[var(--accent-gold)]">
          <Camera className="h-4 w-4" />
          <span>
            {pendingPhoto
              ? lang === 'tr'
                ? 'Fotoğraf eklendi ✓'
                : 'Photo attached ✓'
              : lang === 'tr'
              ? 'Fotoğraf Çek / Seç (Telefon İçi)'
              : 'Take / Pick Photo (Local Only)'}
          </span>
          <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
        </label>

        <button
          type="button"
          onClick={handleAddSpot}
          className="refik-gold-btn flex w-full items-center justify-center gap-1.5 py-2.5 text-xs"
        >
          <Plus className="h-4 w-4" />
          <span>{lang === 'tr' ? 'Konum ve Fotoğrafla Kaydet' : 'Save Spot Locally'}</span>
        </button>
      </section>

      <div className="space-y-2.5">
        {spots.map((s) => (
          <div key={s.id} className="refik-card space-y-2 p-3.5">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-bold">{s.title}</p>
                {s.note && <p className="text-xs text-[var(--text-secondary)]">{s.note}</p>}
                {s.lat !== null && s.lng !== null && (
                  <p className="mt-1 flex items-center gap-1 text-[10px] text-[var(--accent-gold)]">
                    <MapPin className="h-3 w-3" />
                    {s.lat.toFixed(5)}, {s.lng.toFixed(5)}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => handleDelete(s)}
                aria-label="Sil"
                className="rounded-lg bg-[var(--danger)]/15 p-2 text-[var(--danger)]"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
            {s.photoBlobKey && photos[s.photoBlobKey] && (
              <img
                src={photos[s.photoBlobKey]}
                alt={s.title}
                className="max-h-48 w-full rounded-xl object-cover"
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
