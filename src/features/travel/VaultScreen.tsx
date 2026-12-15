import React, { useEffect, useState } from 'react';
import { FolderLock, Upload, Trash2, Eye, ExternalLink } from 'lucide-react';
import { Filesystem, Directory } from '@capacitor/filesystem';
import { Share } from '@capacitor/share';
import { useTranslation } from '../../i18n';
import { storage } from '../../services/storage';
import type { VaultDocument } from '../../types/app';

export function VaultScreen() {
  const { lang } = useTranslation();
  const [docs, setDocs] = useState<VaultDocument[]>(() =>
    storage.get<VaultDocument[]>('vault_docs', [])
  );
  const [cat, setCat] = useState<VaultDocument['category']>('passport');
  const [title, setTitle] = useState('');
  const [previewData, setPreviewData] = useState<{ title: string; url: string; mime: string } | null>(null);

  useEffect(() => {
    storage.set('vault_docs', docs);
  }, [docs]);

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      if (typeof reader.result !== 'string') return;
      const id = `doc-${Date.now()}`;
      const blobKey = `vault_${id}`;
      await storage.setBlob(blobKey, reader.result);
      setDocs((prev) => [
        {
          id,
          category: cat,
          title: title.trim() || file.name,
          mimeType: file.type || 'image/jpeg',
          blobKey,
          addedAt: new Date().toISOString(),
        },
        ...prev,
      ]);
      setTitle('');
    };
    reader.readAsDataURL(file);
  };

  const handlePreview = async (doc: VaultDocument) => {
    const url = await storage.getBlob(doc.blobKey);
    if (!url) return;
    setPreviewData({ title: doc.title, url, mime: doc.mimeType });
  };

  const handleOpenPdfNatively = async (titleStr: string, dataUrl: string) => {
    try {
      const base64 = dataUrl.includes(',') ? dataUrl.split(',')[1] : dataUrl;
      const safeName = `${titleStr.replace(/[^a-zA-Z0-9_-]/g, '_') || 'belge'}.pdf`;
      const saved = await Filesystem.writeFile({
        path: safeName,
        data: base64,
        directory: Directory.Cache,
      });
      await Share.share({ title: titleStr, url: saved.uri });
    } catch {
      const a = document.createElement('a');
      a.href = dataUrl;
      a.download = `${titleStr || 'belge'}.pdf`;
      a.click();
    }
  };

  const handleDelete = (doc: VaultDocument) => {
    setDocs((prev) => prev.filter((d) => d.id !== doc.id));
    void storage.deleteBlob(doc.blobKey);
  };

  return (
    <div className="space-y-4">
      <section className="refik-navy-card p-4">
        <div className="flex items-center gap-2">
          <FolderLock className="h-5 w-5 text-[var(--accent-gold)]" />
          <h2 className="font-serif-title text-lg font-bold text-[var(--accent-gold)]">
            {lang === 'tr' ? 'Çevrimdışı Belge Kasası' : 'Offline Document Vault'}
          </h2>
        </div>
        <p className="mt-1 text-xs opacity-85">
          {lang === 'tr'
            ? 'Pasaport, vize, uçak bileti, otel ve Nusuk QR kodlarınız yalnızca telefonunuzun içinde saklanır; internet yokken kapıda anında açılır.'
            : 'Stored strictly on your phone for instant offline access at airports and gates.'}
        </p>
      </section>

      <section className="refik-card space-y-2.5 p-4">
        <div className="flex flex-wrap gap-1.5 text-[11px] font-bold">
          {[
            { id: 'passport' as const, tr: 'Pasaport', en: 'Passport' },
            { id: 'visa' as const, tr: 'Vize', en: 'Visa' },
            { id: 'ticket' as const, tr: 'Uçak Bileti', en: 'Ticket' },
            { id: 'hotel' as const, tr: 'Otel', en: 'Hotel' },
            { id: 'nusuk_qr' as const, tr: 'Nusuk QR', en: 'Nusuk QR' },
          ].map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setCat(c.id)}
              className={`rounded-full px-2.5 py-1 ${
                cat === c.id ? 'bg-[var(--bg-navy)] text-[var(--accent-gold)]' : 'bg-[var(--bg-elevated)]'
              }`}
            >
              {c[lang]}
            </button>
          ))}
        </div>

        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder={lang === 'tr' ? 'Belge başlığı (ör. Ravza QR Kodum)' : 'Document title'}
          className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 py-2 text-sm outline-none"
        />

        <label className="refik-gold-btn flex cursor-pointer items-center justify-center gap-2 py-2.5 text-xs">
          <Upload className="h-4 w-4" />
          <span>{lang === 'tr' ? 'Fotoğraf veya PDF Ekle (Yalnızca Telefon)' : 'Add Photo or PDF (Local)'}</span>
          <input type="file" accept="image/*,application/pdf" onChange={handleUpload} className="hidden" />
        </label>
      </section>

      <div className="space-y-2">
        {docs.length === 0 ? (
          <div className="refik-card p-5 text-center text-xs text-[var(--text-secondary)]">
            {lang === 'tr' ? 'Henüz belge eklenmedi.' : 'No documents saved yet.'}
          </div>
        ) : (
          docs.map((doc) => (
            <div key={doc.id} className="refik-card flex items-center justify-between p-3">
              <div>
                <p className="text-sm font-bold">{doc.title}</p>
                <p className="text-[11px] text-[var(--text-secondary)]">{doc.category.toUpperCase()}</p>
              </div>
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={() => void handlePreview(doc)}
                  className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--bg-navy)] text-[var(--accent-gold)]"
                >
                  <Eye className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(doc)}
                  className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--danger)]/15 text-[var(--danger)]"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {previewData && (
        <div className="fixed inset-0 z-50 flex flex-col bg-black/90 p-4">
          <div className="mb-2 flex items-center justify-between text-white">
            <span className="text-sm font-bold">{previewData.title}</span>
            <button
              type="button"
              onClick={() => setPreviewData(null)}
              className="rounded-lg bg-white/15 px-3 py-1 text-xs font-bold"
            >
              ✕
            </button>
          </div>
          <div className="flex flex-1 items-center justify-center overflow-auto">
            {previewData.mime.startsWith('image/') ? (
              <img src={previewData.url} alt={previewData.title} className="max-h-full max-w-full rounded-xl" />
            ) : (
              <div className="refik-navy-card max-w-sm space-y-3 p-5 text-center">
                <p className="text-sm font-bold text-[var(--accent-gold)]">{previewData.title}</p>
                <p className="text-xs opacity-85">
                  {lang === 'tr'
                    ? 'Bu PDF dosyası telefonunuzda çevrimdışı saklanmaktadır. Cihazınızın PDF görüntüleyicisiyle açmak için aşağıdaki düğmeye dokunun.'
                    : 'This PDF is stored offline on your device. Tap below to open it with your device PDF viewer.'}
                </p>
                <button
                  type="button"
                  onClick={() => void handleOpenPdfNatively(previewData.title, previewData.url)}
                  className="refik-gold-btn mx-auto flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs"
                >
                  <ExternalLink className="h-4 w-4" />
                  <span>{lang === 'tr' ? 'PDF’i Cihazda Aç' : 'Open PDF on Device'}</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
