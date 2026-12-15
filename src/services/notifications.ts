import { LocalNotifications } from '@capacitor/local-notifications';
import type { NotificationPrefs } from '../types/app';
import type { DailyPrayerSchedule } from './prayerTimes';

const PRAYER_IDS: Record<keyof Pick<NotificationPrefs, 'imsak' | 'gunes' | 'ogle' | 'ikindi' | 'aksam' | 'yatsi'>, { id: number; tr: string; en: string }> = {
  imsak: { id: 101, tr: 'İmsak Vakti', en: 'Fajr Time' },
  gunes: { id: 102, tr: 'Güneş Vakti', en: 'Sunrise Time' },
  ogle: { id: 103, tr: 'Öğle Vakti', en: 'Dhuhr Time' },
  ikindi: { id: 104, tr: 'İkindi Vakti', en: 'Asr Time' },
  aksam: { id: 105, tr: 'Akşam Vakti', en: 'Maghrib Time' },
  yatsi: { id: 106, tr: 'Yatsı Vakti', en: 'Isha Time' },
};

export async function scheduleOptInNotifications(
  prefs: NotificationPrefs,
  schedule: DailyPrayerSchedule,
  lang: 'tr' | 'en',
  ravzaDateTime?: string
): Promise<{ scheduled: number; permissionDenied: boolean }> {
  const anyEnabled =
    prefs.imsak !== 'off' ||
    prefs.gunes !== 'off' ||
    prefs.ogle !== 'off' ||
    prefs.ikindi !== 'off' ||
    prefs.aksam !== 'off' ||
    prefs.yatsi !== 'off' ||
    prefs.hydrationReminder ||
    prefs.ravzaReminder;

  try {
    // Ensure distinct Android 8+ notification channels so Silent truly plays no sound
    await LocalNotifications.createChannel({
      id: 'refik_sound',
      name: 'Refik Sesli Vakit Bildirimleri',
      importance: 4,
      sound: 'default',
      vibration: true,
    }).catch(() => undefined);
    await LocalNotifications.createChannel({
      id: 'refik_silent',
      name: 'Refik Sessiz Vakit Bildirimleri',
      importance: 2,
      vibration: false,
    }).catch(() => undefined);

    // Cancel previous pending notifications first
    await LocalNotifications.cancel({
      notifications: [101, 102, 103, 104, 105, 106, 201, 202, 203, 204, 205, 206].map((id) => ({ id })),
    }).catch(() => undefined);

    if (!anyEnabled) return { scheduled: 0, permissionDenied: false };

    const perm = await LocalNotifications.requestPermissions();
    if (perm.display !== 'granted') {
      return { scheduled: 0, permissionDenied: true };
    }

    const notifications: Array<{
      id: number;
      title: string;
      body: string;
      channelId: string;
      schedule: { at: Date };
      sound?: string;
    }> = [];

    const now = Date.now();
    (Object.keys(PRAYER_IDS) as Array<keyof typeof PRAYER_IDS>).forEach((key) => {
      const mode = prefs[key];
      if (mode === 'off') return;
      const target = schedule[key];
      if (target.getTime() <= now) return;
      notifications.push({
        id: PRAYER_IDS[key].id,
        title: `Refik · ${lang === 'tr' ? PRAYER_IDS[key].tr : PRAYER_IDS[key].en}`,
        body:
          lang === 'tr'
            ? `${PRAYER_IDS[key].tr} girdi.`
            : `${PRAYER_IDS[key].en} has started.`,
        channelId: mode === 'sound' ? 'refik_sound' : 'refik_silent',
        schedule: { at: target },
        sound: mode === 'sound' ? 'default' : undefined,
      });
    });

    if (prefs.hydrationReminder) {
      // Schedule 4 repeating 2-hour daytime reminders
      for (let slot = 1; slot <= 4; slot++) {
        notifications.push({
          id: 200 + slot,
          title: lang === 'tr' ? 'Refik · Su İçme Hatırlatıcısı' : 'Refik · Hydration Reminder',
          body:
            lang === 'tr'
              ? 'Sıcak havada ibadet sağlığınız için bir bardak Zemzem veya su içmeyi unutmayın.'
              : 'Stay hydrated during worship in warm weather — drink water or Zamzam.',
          channelId: 'refik_silent',
          schedule: { at: new Date(now + slot * 2 * 3600_000) },
        });
      }
    }

    if (prefs.ravzaReminder && ravzaDateTime) {
      const ravzaDate = new Date(ravzaDateTime);
      const alertAt = new Date(ravzaDate.getTime() - 45 * 60_000);
      if (!Number.isNaN(alertAt.getTime()) && alertAt.getTime() > now) {
        notifications.push({
          id: 206,
          title: lang === 'tr' ? 'Refik · Ravza Randevusu (45 dk kaldı)' : 'Refik · Rawdah Appointment (45m left)',
          body:
            lang === 'tr'
              ? 'Nusuk QR kodunuzu hazırlayıp kapıya doğru yola çıkabilirsiniz.'
              : 'Prepare your Nusuk QR code and head to the entrance gate.',
          channelId: 'refik_sound',
          schedule: { at: alertAt },
          sound: 'default',
        });
      }
    }

    if (notifications.length > 0) {
      await LocalNotifications.schedule({ notifications });
    }
    return { scheduled: notifications.length, permissionDenied: false };
  } catch {
    return { scheduled: 0, permissionDenied: false };
  }
}
