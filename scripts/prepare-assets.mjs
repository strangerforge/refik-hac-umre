import { mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

const root = process.cwd();
const quranDir = resolve(root, 'src/data/quran');
const fontsDir = resolve(root, 'public/fonts');
const audioDir = resolve(root, 'public/audio');

mkdirSync(quranDir, { recursive: true });
mkdirSync(fontsDir, { recursive: true });
mkdirSync(audioDir, { recursive: true });

async function downloadBinary(url, dest) {
  if (existsSync(dest)) return true;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Failed ${url}: ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  writeFileSync(dest, buf);
  return true;
}

async function prepareFonts() {
  const fonts = [
    {
      name: 'Amiri-Regular.ttf',
      url: 'https://github.com/google/fonts/raw/main/ofl/amiri/Amiri-Regular.ttf',
    },
    {
      name: 'NotoNaskhArabic-Regular.ttf',
      url: 'https://github.com/google/fonts/raw/main/ofl/notonaskharabic/NotoNaskhArabic%5Bwght%5D.ttf',
    },
  ];
  for (const f of fonts) {
    try {
      await downloadBinary(f.url, resolve(fontsDir, f.name));
      console.log('Font ready:', f.name);
    } catch (err) {
      console.warn('Font fallback warning:', f.name, String(err));
    }
  }
}

async function prepareCoreAudio() {
  // Authentic Arabic verse/supplication MP3 clips (Mishary Alafasy CDN / Google Translate TTS Arabic fallback)
  const clips = [
    { id: 'telbiye', text: 'لبيك اللهم لبيك، لبيك لا شريك لك لبيك، إن الحمد والنعمة لك والملك، لا شريك لك' },
    { id: 'kabe_ilk', text: 'اللهم زد هذا البيت تشريفا وتعظيما وتكريما ومهابة' },
    { id: 'tavaf_baslangic', text: 'بسم الله والله أكبر، ربنا آتنا في الدنيا حسنة وفي الآخرة حسنة وقنا عذاب النار' },
    { id: 'tavaf_1', text: 'سبحان الله والحمد لله ولا إله إلا الله والله أكبر' },
    { id: 'tavaf_2', text: 'اللهم إني أسألك العفو والعافية في الدنيا والآخرة' },
    { id: 'tavaf_3', text: 'اللهم اجعله حجا مبرورا وذنبا مغفورا وسعيا مشكورا' },
    { id: 'tavaf_4', text: 'اللهم اغفر وارحم واعف عما تعلم إنك أنت الأعز الأكرم' },
    { id: 'tavaf_5', text: 'اللهم أظلني تحت ظل عرشك يوم لا ظل إلا ظلك' },
    { id: 'tavaf_6', text: 'اللهم قنعني بما رزقتني وبارك لي فيه' },
    { id: 'tavaf_7', text: 'اللهم إني أسألك إيمانا كاملا ويقينا صادقا ورزقا واسعا' },
    { id: 'say_safa', url: 'https://cdn.islamic.network/quran/audio/64/ar.alafasy/165.mp3' }, // Bakara 158
    { id: 'zemzem', text: 'اللهم إني أسألك علما نافعا ورزقا واسعا وشفاء من كل داء' },
    { id: 'fatiha', url: 'https://cdn.islamic.network/quran/audio/64/ar.alafasy/1.mp3' },
  ];

  for (const clip of clips) {
    const dest = resolve(audioDir, `${clip.id}.mp3`);
    if (existsSync(dest)) continue;
    try {
      const url =
        clip.url ||
        `https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=ar&q=${encodeURIComponent(clip.text)}`;
      await downloadBinary(url, dest);
      console.log('Audio ready:', clip.id);
    } catch (err) {
      console.warn('Audio clip warning:', clip.id, String(err));
    }
  }
}

async function prepareQuran() {
  const indexDest = resolve(quranDir, 'index.json');
  const fullDest = resolve(quranDir, 'quran_full.json');
  if (existsSync(indexDest) && existsSync(fullDest)) {
    console.log('Quran already bundled.');
    return;
  }

  console.log('Downloading full 114-surah Quran (Uthmani + TR Diyanet + EN Sahih)...');
  const [arRes, trRes, enRes] = await Promise.all([
    fetch('https://api.alquran.cloud/v1/quran/quran-uthmani'),
    fetch('https://api.alquran.cloud/v1/quran/tr.diyanet'),
    fetch('https://api.alquran.cloud/v1/quran/en.sahih'),
  ]);
  if (!arRes.ok || !trRes.ok || !enRes.ok) {
    throw new Error(`Quran API status: ${arRes.status}/${trRes.status}/${enRes.status}`);
  }
  const [arJson, trJson, enJson] = await Promise.all([arRes.json(), trRes.json(), enRes.json()]);

  const index = [];
  const full = {};

  for (let i = 0; i < arJson.data.surahs.length; i++) {
    const arS = arJson.data.surahs[i];
    const trS = trJson.data.surahs[i];
    const enS = enJson.data.surahs[i];
    index.push({
      number: arS.number,
      nameAr: arS.name,
      nameEn: arS.englishName,
      revelationType: arS.revelationType,
      ayahCount: arS.ayahs.length,
    });
    full[arS.number] = arS.ayahs.map((a, idx) => ({
      n: a.numberInSurah,
      ar: a.text,
      tr: trS.ayahs[idx]?.text ?? '',
      en: enS.ayahs[idx]?.text ?? '',
    }));
  }

  writeFileSync(indexDest, JSON.stringify(index));
  writeFileSync(fullDest, JSON.stringify(full));
  console.log(`Bundled ${index.length} surahs successfully.`);
}

await prepareFonts();
await prepareCoreAudio();
await prepareQuran();
