import type { Gender, Madhhab, RulingType } from '../types/app';

export type FlowId = 'umre' | 'temettu' | 'kiran' | 'ifrad' | 'medine';

export interface GuideStep {
  id: string;
  order: number;
  titleTr: string;
  titleEn: string;
  subtitleTr: string;
  subtitleEn: string;
  illustration: 'prep' | 'ihram' | 'kaaba' | 'tawaf' | 'prayer' | 'say' | 'shave' | 'arafat' | 'mina' | 'medina';
  rulingByMadhhab: Record<Madhhab, RulingType>;
  locationTagTr: string;
  locationTagEn: string;
  summaryTr: string;
  summaryEn: string;
  detailsTr: string[];
  detailsEn: string[];
  maleNoteTr?: string;
  femaleNoteTr?: string;
  femaleSpecialNoteTr?: string;
  femaleSpecialNoteEn?: string;
  madhhabDiffTr?: Partial<Record<Madhhab, string>>;
  dua?: {
    titleTr: string;
    titleEn: string;
    arabic: string;
    trPronunciation: string;
    trMeaning: string;
    enPronunciation: string;
    enMeaning: string;
    embeddedAudioId?: string;
  };
  source: string;
}

export interface WorshipFlow {
  id: FlowId;
  titleTr: string;
  titleEn: string;
  descTr: string;
  descEn: string;
  badgeTr: string;
  badgeEn: string;
  steps: GuideStep[];
}

const ALL_FARZ: Record<Madhhab, RulingType> = { hanefi: 'farz', safii: 'rukun', maliki: 'rukun', hanbeli: 'rukun' };
const ALL_SUNNET: Record<Madhhab, RulingType> = { hanefi: 'sunnet', safii: 'sunnet', maliki: 'sunnet', hanbeli: 'sunnet' };
const ALL_VACIP: Record<Madhhab, RulingType> = { hanefi: 'vacip', safii: 'vacip', maliki: 'vacip', hanbeli: 'vacip' };
const ALL_MUSTEHAP: Record<Madhhab, RulingType> = { hanefi: 'mustehap', safii: 'mustehap', maliki: 'mustehap', hanbeli: 'mustehap' };
const SAY_RULING: Record<Madhhab, RulingType> = { hanefi: 'vacip', safii: 'rukun', maliki: 'rukun', hanbeli: 'rukun' };
const SHAVE_RULING: Record<Madhhab, RulingType> = { hanefi: 'vacip', safii: 'rukun', maliki: 'vacip', hanbeli: 'vacip' };

export const WORSHIP_FLOWS: WorshipFlow[] = [
  {
    id: 'umre',
    titleTr: 'Umre Adım Adım',
    titleEn: 'Umrah Step by Step',
    descTr: 'Hazırlık, ihram, tavaf, tavaf namazı, zemzem, sa’y ve tıraş aşamaları.',
    descEn: 'Preparation, Ihram, Tawaf, Tawaf prayer, Zamzam, Sa’y, and shaving/trimming.',
    badgeTr: '8 Adım',
    badgeEn: '8 Steps',
    steps: [
      {
        id: 'umre-1',
        order: 1,
        titleTr: 'İhrama Hazırlık (Temizlik ve Gusül)',
        titleEn: 'Preparation for Ihram (Ghusl & Grooming)',
        subtitleTr: 'Mikat sınırına gelmeden önce bedeni temizlik ve ihram kıyafeti.',
        subtitleEn: 'Physical cleansing and wearing Ihram garments before Miqat.',
        illustration: 'prep',
        rulingByMadhhab: ALL_SUNNET,
        locationTagTr: 'Ev / Otel / Mikat',
        locationTagEn: 'Home / Hotel / Miqat',
        summaryTr: 'Tırnaklar kesilir, beden temizliği yapılır, mümkünse gusül abdesti alınır.',
        summaryEn: 'Trim nails, perform bodily grooming, and take a ritual bath (ghusl) if possible.',
        detailsTr: [
          'İhrama girmeden önce tırnak kesmek, koltuk altı ve kasık temizliği yapmak sünnettir.',
          'Gusül abdesti almak müekked sünnettir; imkân yoksa normal abdest alınır.',
          'İhram niyetinden önce vücuda (ihram bezine bulaştırmadan) hafif güzel koku sürülebilir.',
        ],
        detailsEn: [
          'Trimming nails and grooming before entering Ihram is Sunnah.',
          'Taking ghusl is emphasized Sunnah; otherwise perform wudu.',
          'Light perfume may be applied to the body before making the Ihram intention.',
        ],
        maleNoteTr: 'Erkekler dikişli tüm iç ve dış kıyafetleri çıkarıp izar ve rida adı verilen iki parça ihram örtüsüne sarınır, üstü ve topuğu açık terlik giyer.',
        femaleNoteTr: 'Kadınlar normal tesettür kıyafetleriyle ihrama girerler; yüzlerini peçe ile kapatmaz ve eldiven giymezler.',
        femaleSpecialNoteTr: 'Özel hâlindeki kadınlar da temizlik amaçlı gusül alıp ihrama girer, niyet ve telbiye getirir; sadece tavafı temizleninceye kadar erteler.',
        femaleSpecialNoteEn: 'Women in menstruation still perform ghusl, enter Ihram, and recite Talbiyah; only Tawaf is postponed until purified.',
        source: 'Diyanet İşleri Başkanlığı Hac ve Umre İlmihali, İhram Bölümü',
      },
      {
        id: 'umre-2',
        order: 2,
        titleTr: 'Mikat Sınırında Niyet ve Telbiye (İhrama Girmek)',
        titleEn: 'Intention & Talbiyah at Miqat (Entering Ihram)',
        subtitleTr: 'Umreye niyet edip telbiye getirerek ihrama girilir.',
        subtitleEn: 'Enter Ihram by making the intention for Umrah and reciting Talbiyah.',
        illustration: 'ihram',
        rulingByMadhhab: { hanefi: 'sart', safii: 'rukun', maliki: 'rukun', hanbeli: 'rukun' },
        locationTagTr: 'Mikat Sınırı',
        locationTagEn: 'Miqat Boundary',
        summaryTr: 'Kerahat vakti değilse iki rekât ihram namazı kılınır, umreye niyet edilir ve telbiye getirilir.',
        summaryEn: 'Pray two rak’ahs of Ihram prayer (outside disliked times), make Umrah intention, and recite Talbiyah.',
        detailsTr: [
          'İki rekât ihram namazında ilk rekâtta Kâfirûn, ikinci rekâtta İhlâs suresi okunması sünnettir.',
          'Niyet kalben yapılır, dil ile söylenmesi müstehaptır.',
          'Hanefî mezhebine göre ihramın geçerli olması için niyetle birlikte telbiyenin dil ile söylenmesi şarttır.',
          'Niyet ve telbiye ile birlikte ihram yasakları başlar.',
        ],
        detailsEn: [
          'Reciting Surah Al-Kafirun in the 1st rak’ah and Al-Ikhlas in the 2nd is Sunnah.',
          'Make the intention in the heart; uttering it verbally is recommended.',
          'Recite the Talbiyah aloud (men) or softly (women); Ihram prohibitions start immediately.',
        ],
        femaleSpecialNoteTr: 'Özel hâldeki hanımlar ihram namazı kılmaz; doğrudan niyet edip telbiye getirerek ihrama girerler.',
        femaleSpecialNoteEn: 'Women in menstruation skip the two rak’ah Ihram prayer and directly make intention and recite Talbiyah.',
        madhhabDiffTr: {
          hanefi: 'Niyet + telbiye (veya benzeri zikir) ihrama girmenin şartıdır.',
          safii: 'Kalben niyet etmekle ihram gerçekleşir; telbiye sünnettir.',
          maliki: 'Niyet rükündür; telbiye veya harekete geçmekle ihram pekişir.',
          hanbeli: 'Niyet rükündür; telbiye müekked sünnettir.',
        },
        dua: {
          titleTr: 'Umre Niyeti ve Telbiye',
          titleEn: 'Umrah Intention & Talbiyah',
          arabic: 'اللَّهُمَّ إِنِّي أُرِيدُ الْعُمْرَةَ فَيَسِّرْهَا لِي وَتَقَبَّلْهَا مِنِّي ۝ لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ، لَبَّيْكَ لَا شَرِيكَ لَكَ لَبَّيْكَ، إِنَّ الْحَمْدَ وَالنِّعْمَةَ لَكَ وَالْمُلْكَ، لَا شَرِيكَ لَكَ',
          trPronunciation: 'Allâhümme innî ürîdül-umrete fe yessirhâ lî ve tekabbelhâ minnî. Lebbeyk Allâhümme lebbeyk, lebbeyke lâ şerîke leke lebbeyk. İnnel-hamde ven-ni’mete leke vel-mülk, lâ şerîke lek.',
          trMeaning: 'Allah’ım! Umre yapmak istiyorum; onu bana kolaylaştır ve benden kabul eyle. Buyur Allah’ım, buyur! Senin ortağın yoktur. Hamd, nimet ve mülk yalnız senindir.',
          enPronunciation: 'Allahumma inni uridul-umrata fa yassirha li wa taqabbalha minni. Labbayk Allahumma labbayk, labbayka la sharika laka labbayk. Innal-hamda wan-ni’mata laka wal-mulk, la sharika lak.',
          enMeaning: 'O Allah, I intend to perform Umrah; make it easy for me and accept it from me. Here I am at Your service, O Allah.',
          embeddedAudioId: 'telbiye',
        },
        source: 'Diyanet İşleri Başkanlığı Hac ve Umre İlmihali; Din İşleri Yüksek Kurulu',
      },
      {
        id: 'umre-3',
        order: 3,
        titleTr: 'Mescid-i Haram’a Giriş ve Kâbe’yi İlk Görüş',
        titleEn: 'Entering Masjid al-Haram & First Sight of the Kaaba',
        subtitleTr: 'Sağ ayakla giriş, salavat ve Kâbe’yi ilk görünce yapılan dua.',
        subtitleEn: 'Enter with the right foot, send salawat, and make dua upon seeing the Kaaba.',
        illustration: 'kaaba',
        rulingByMadhhab: ALL_MUSTEHAP,
        locationTagTr: 'Mescid-i Haram',
        locationTagEn: 'Masjid al-Haram',
        summaryTr: 'Mescid-i Haram’a sükûnet ve huşu içinde sağ ayakla girilir; Kâbe ilk görüldüğünde tekbir, tehlil ve dua yapılır.',
        summaryEn: 'Enter Masjid al-Haram calmly with the right foot; upon seeing the Kaaba, recite takbir and supplicate.',
        detailsTr: [
          'Mescide girerken sağ ayakla girilir ve "Bismillâhi ves-salâtü ves-selâmü alâ Rasûlillâh, Allâhümmeftah lî ebvâbe rahmetik" okunur.',
          'Kâbe ilk görüldüğünde yapılan duaların kabul olacağı ümit edilir; kalpten dua edilir.',
          'Tavafa başlamak üzere Hacerülesved hizasına gelindiğinde telbiye kesilir.',
        ],
        detailsEn: [
          'Enter with the right foot reciting the mosque entry supplication.',
          'Supplicate sincerely upon first beholding the Kaaba.',
          'Stop reciting Talbiyah as you begin Tawaf at the Hajar al-Aswad line.',
        ],
        dua: {
          titleTr: 'Kâbe’yi İlk Görünce Dua',
          titleEn: 'Dua Upon First Seeing the Kaaba',
          arabic: 'اللَّهُمَّ زِدْ هَذَا الْبَيْتَ تَشْرِيفًا وَتَعْظِيمًا وَتَكْرِيمًا وَمَهَابَةً',
          trPronunciation: 'Allâhümme zid hâzel-beyte teşrîfen ve ta’zîmen ve tekrîmen ve mehâbeh.',
          trMeaning: 'Allah’ım! Bu Beyt’in şerefini, yüceliğini, keremini ve heybetini artır.',
          enPronunciation: 'Allahumma zid hadhal-bayta tashrifan wa ta’ziman wa takriman wa mahabah.',
          enMeaning: 'O Allah, increase this House in honor, greatness, nobility, and awe.',
          embeddedAudioId: 'kabe_ilk',
        },
        source: 'Diyanet Hac ve Umre İlmihali',
      },
      {
        id: 'umre-4',
        order: 4,
        titleTr: 'Umre Tavafı (7 Şavt)',
        titleEn: 'Umrah Tawaf (7 Circuits)',
        subtitleTr: 'Kâbe’yi sola alarak Hacerülesved hizasından 7 tam tur dönmek.',
        subtitleEn: 'Circumambulate the Kaaba 7 times counter-clockwise starting from Hajar al-Aswad.',
        illustration: 'tawaf',
        rulingByMadhhab: ALL_FARZ,
        locationTagTr: 'Kâbe / Mataf',
        locationTagEn: 'Kaaba / Mataf',
        summaryTr: 'Abdestli olarak Hacerülesved hizasından başlanır; Kâbe sol tarafta kalacak şekilde 7 şavt tamamlanır.',
        summaryEn: 'With wudu, start from the Hajar al-Aswad line keeping the Kaaba on your left for 7 full circuits.',
        detailsTr: [
          'Tavafa niyet edilir ve Hacerülesved’e dönerek "Bismillâhi Allâhü ekber" denilip uzaktan istilâm (selamlama) yapılır.',
          'Erkekler umre tavafı boyunca sağ omuzlarını açık bırakır (ıztıba) ve ilk 3 şavtta imkan varsa kısa adımlarla hızlıca yürür (remel).',
          'Hicr-i İsmail (Hatîm) Kâbe’nin bir parçası olduğu için dışından dönülür.',
          'Rükn-i Yemânî ile Hacerülesved arasında "Rabbenâ âtinâ..." duası okunur.',
          'Tavaf sırasında abdest bozulursa hemen durulur, abdest tazelenip kalınan şavttan devam edilir.',
        ],
        detailsEn: [
          'Make Tawaf intention and greet Hajar al-Aswad saying "Bismillahi Allahu Akbar".',
          'Men uncover the right shoulder (Idtiba) and briskly walk the first 3 circuits (Ramal) if space allows.',
          'Walk outside the Hijr Ismail (Hatim) semicircular wall.',
          'Between Rukn al-Yamani and Hajar al-Aswad recite "Rabbana atina...".',
          'If wudu breaks during Tawaf, pause, renew wudu, and resume.',
        ],
        maleNoteTr: 'Sağ omuz açık (Iztıba) ve ilk 3 şavtta Remel sünnettir; tavaf bitince sağ omuz örtülür.',
        femaleNoteTr: 'Kadınlar ıztıba ve remel yapmaz; normal yürüyüşle sakin biçimde tavaf ederler.',
        femaleSpecialNoteTr: 'Özel hâldeki kadın tavaf yapamaz; temizlenip gusül aldıktan sonra tavafını yapar.',
        femaleSpecialNoteEn: 'Tawaf cannot be performed during menstruation; wait until purified and after ghusl.',
        madhhabDiffTr: {
          hanefi: 'İlk 4 şavt farz, son 3 şavt vaciptir; abdest vaciptir.',
          safii: '7 şavtın tamamı ve abdest rükün/şarttır.',
          maliki: '7 şavtın tamamı ve abdest şarttır.',
          hanbeli: '7 şavtın tamamı ve abdest şarttır.',
        },
        dua: {
          titleTr: 'Tavaf Başlangıç ve Rükn-i Yemânî Duası',
          titleEn: 'Tawaf Start & Rukn al-Yamani Dua',
          arabic: 'بِسْمِ اللَّهِ وَاللَّهُ أَكْبَرُ ۝ رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',
          trPronunciation: 'Bismillâhi vallâhü ekber. Rabbenâ âtinâ fid-dünyâ haseneten ve fil-âhireti haseneten ve kınâ azâben-nâr.',
          trMeaning: 'Allah’ın adıyla, Allah en büyüktür. Rabbimiz! Bize dünyada ve ahirette iyilik ver ve bizi ateş azabından koru.',
          enPronunciation: 'Bismillahi wallahu akbar. Rabbana atina fid-dunya hasanatan wa fil-akhirati hasanatan wa qina adhaban-nar.',
          enMeaning: 'In the name of Allah, Allah is the Greatest. Our Lord, grant us good in this world and the Hereafter.',
          embeddedAudioId: 'tavaf_baslangic',
        },
        source: 'Diyanet Hac ve Umre İlmihali, Tavaf Bölümü',
      },
      {
        id: 'umre-5',
        order: 5,
        titleTr: 'Tavaf Namazı (2 Rekât)',
        titleEn: 'Two Rak’ahs of Tawaf Prayer',
        subtitleTr: 'Makam-ı İbrahim arkasında veya Mescid-i Haram’da iki rekât namaz.',
        subtitleEn: 'Pray two rak’ahs behind Maqam Ibrahim or anywhere in Masjid al-Haram.',
        illustration: 'prayer',
        rulingByMadhhab: { hanefi: 'vacip', safii: 'sunnet', maliki: 'vacip', hanbeli: 'sunnet' },
        locationTagTr: 'Makam-ı İbrahim / Harem',
        locationTagEn: 'Maqam Ibrahim / Haram',
        summaryTr: 'Tavaf bittikten sonra erkekler sağ omuzlarını örter ve iki rekât tavaf namazı kılınır.',
        summaryEn: 'After Tawaf, men cover both shoulders and pray two rak’ahs of Tawaf prayer.',
        detailsTr: [
          'Kalabalık yoksa Makam-ı İbrahim arkasında, kalabalıksa Mescid-i Haram’ın uygun bir yerinde kılınır.',
          'İlk rekâtta Kâfirûn, ikinci rekâtta İhlâs suresi okunması sünnettir.',
          'Kerahat vakti ise namaz kerahat çıkıncaya kadar ertelenir (Şafiî mezhebinde Harem’de her vakit kılınabilir).',
        ],
        detailsEn: [
          'Pray behind Maqam Ibrahim if space permits, or anywhere inside Masjid al-Haram.',
          'Reciting Al-Kafirun in the 1st rak’ah and Al-Ikhlas in the 2nd is Sunnah.',
        ],
        source: 'Diyanet Hac ve Umre İlmihali',
      },
      {
        id: 'umre-6',
        order: 6,
        titleTr: 'Zemzem İçmek ve Dua Etmek',
        titleEn: 'Drinking Zamzam & Making Dua',
        subtitleTr: 'Kıbleye dönerek üç nefeste Zemzem içmek.',
        subtitleEn: 'Face the Qibla and drink Zamzam in three breaths with supplication.',
        illustration: 'prayer',
        rulingByMadhhab: ALL_MUSTEHAP,
        locationTagTr: 'Mescid-i Haram Zemzem Noktaları',
        locationTagEn: 'Zamzam Stations',
        summaryTr: 'Tavaf namazından sonra kıbleye dönüp besmele ile doyasıya Zemzem içilir ve dua edilir.',
        summaryEn: 'Face the Qibla, say Bismillah, drink Zamzam heartily, and supplicate.',
        detailsTr: [
          'Zemzem hangi hayırlı niyetle içilirse ona şifa ve vesile olur.',
          'İçerken besmele çekmek, üç nefeste içmek ve bitince elhamdülillah demek sünnettir.',
        ],
        detailsEn: [
          'Drink Zamzam with sincere good intentions for knowledge, sustenance, and healing.',
        ],
        dua: {
          titleTr: 'Zemzem Duası',
          titleEn: 'Zamzam Supplication',
          arabic: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا وَرِزْقًا وَاسِعًا وَشِفَاءً مِنْ كُلِّ دَاءٍ',
          trPronunciation: 'Allâhümme innî es’elüke ilmen nâfian ve rızkan vâsian ve şifâen min külli dâin.',
          trMeaning: 'Allah’ım! Senden faydalı ilim, geniş rızık ve her türlü hastalıktan şifa dilerim.',
          enPronunciation: 'Allahumma inni as’aluka ilman nafi’an wa rizqan wasi’an wa shifa’an min kulli da’.',
          enMeaning: 'O Allah, I ask You for beneficial knowledge, abundant sustenance, and healing from all illness.',
          embeddedAudioId: 'zemzem',
        },
        source: 'Diyanet Hac ve Umre İlmihali',
      },
      {
        id: 'umre-7',
        order: 7,
        titleTr: 'Sa’y İbadeti (Safâ – Merve 7 Şavt)',
        titleEn: 'Sa’y Between Safa and Marwa (7 Laps)',
        subtitleTr: 'Safâ’dan başlayıp Merve’de biten 4 gidiş, 3 dönüş toplam 7 şavt.',
        subtitleEn: '4 trips from Safa to Marwa and 3 from Marwa to Safa (7 total).',
        illustration: 'say',
        rulingByMadhhab: SAY_RULING,
        locationTagTr: 'Mes’a (Safâ – Merve)',
        locationTagEn: 'Mas’a (Safa – Marwa)',
        summaryTr: 'Safâ tepesinden başlayarak Merve’ye yürünür (1. şavt); Merve’den Safâ’ya dönüş 2. şavttır ve 7. şavt Merve’de tamamlanır.',
        summaryEn: 'Start at Safa walking to Marwa (Lap 1), return to Safa (Lap 2), ending Lap 7 at Marwa.',
        detailsTr: [
          'Safâ tepesinde Kâbe’ye dönerek tekbir, tehlil ve dua yapılır.',
          'Erkekler iki yeşil ışıklı sütun (Mil-i Ahdar) arasında hafifçe hızlanır (hervele); kadınlar normal yürür.',
          'Sa’y için abdestli olmak sünnettir; abdest bozulsa da sa’y geçerlidir ancak abdestli olmak faziletlidir.',
        ],
        detailsEn: [
          'Face the Kaaba on Safa and recite takbir, tahlil, and supplications.',
          'Men briskly jog between the green lights (Harwalah); women walk at a normal pace.',
          'Wudu is Sunnah for Sa’y, though Sa’y remains valid without it.',
        ],
        dua: {
          titleTr: 'Safâ Tepesi Ayeti',
          titleEn: 'Verse at Mount Safa',
          arabic: 'إِنَّ الصَّفَا وَالْمَرْوَةَ مِنْ شَعَائِرِ اللَّهِ',
          trPronunciation: 'İnnes-Safâ vel-Mervete min şeâirillâh.',
          trMeaning: 'Şüphesiz Safâ ile Merve, Allah’ın nişanelerindendir.',
          enPronunciation: 'Innas-Safa wal-Marwata min sha’a’irillah.',
          enMeaning: 'Indeed, as-Safa and al-Marwah are among the symbols of Allah.',
          embeddedAudioId: 'say_safa',
        },
        source: 'Diyanet Hac ve Umre İlmihali, Sa’y Bölümü',
      },
      {
        id: 'umre-8',
        order: 8,
        titleTr: 'Tıraş (Halk / Taksîr) ve İhramdan Çıkış',
        titleEn: 'Shaving / Trimming & Exiting Ihram',
        subtitleTr: 'Saç kesilerek umre tamamlanır ve ihram yasakları sona erer.',
        subtitleEn: 'Cut or shave hair to complete Umrah and end Ihram prohibitions.',
        illustration: 'shave',
        rulingByMadhhab: SHAVE_RULING,
        locationTagTr: 'Merve Çıkışı / Berber / Otel',
        locationTagEn: 'Marwa Exit / Barber / Hotel',
        summaryTr: 'Sa’y bittikten sonra saç tıraşı veya kısaltması yapılır; bununla umre tamamlanır ve ihramdan çıkılır.',
        summaryEn: 'After completing Sa’y, shave or trim hair to complete Umrah and leave Ihram.',
        detailsTr: [
          'Erkekler saçlarının tamamını ustura/makine ile kazıtabilir (halk — daha faziletli) veya en az başın dörtte birinden bir parmak ucu kadar kısaltabilir (taksîr).',
          'Kadınlar saçlarını kazıtmaz; yalnızca saç uçlarından bir parmak ucu (yaklaşık 1–2 cm) kadar keserler.',
          'Tıraşla birlikte tüm ihram yasakları kalkar; Allah kabul etsin!',
        ],
        detailsEn: [
          'Men either shave the entire head (preferred) or trim hair evenly.',
          'Women trim only a fingertip length (~1–2 cm) from the ends of their hair.',
          'All Ihram prohibitions end upon trimming.',
        ],
        source: 'Diyanet Hac ve Umre İlmihali, Tıraş Bölümü',
      },
    ],
  },
  {
    id: 'temettu',
    titleTr: 'Temettu Haccı',
    titleEn: 'Tamattu Hajj',
    descTr: 'Önce umre yapıp ihramdan çıkılan, ardından 8 Zilhicce’de hac için tekrar ihrama girilen hac türü.',
    descEn: 'Performing Umrah first, exiting Ihram, then entering Ihram again for Hajj on 8 Dhul-Hijjah.',
    badgeTr: '8 Adım',
    badgeEn: '8 Steps',
    steps: [
      {
        id: 'tem-1', order: 1, titleTr: 'Umre İhramı ve Umrenin Tamamlanması', titleEn: 'Umrah Ihram & Completing Umrah',
        subtitleTr: 'Hac aylarında umre niyetiyle ihrama girip umre tamamlanır ve tıraşla ihramdan çıkılır.',
        subtitleEn: 'Perform a complete Umrah during Hajj months and exit Ihram.',
        illustration: 'ihram', rulingByMadhhab: ALL_FARZ, locationTagTr: 'Mikat → Mekke', locationTagEn: 'Miqat → Mecca',
        summaryTr: 'Mikat sınırında umre için ihrama girilir; tavaf, sa’y ve tıraş yapılıp ihramdan çıkılır.',
        summaryEn: 'Enter Ihram for Umrah at Miqat, complete Tawaf, Sa’y, and trimming, then exit Ihram.',
        detailsTr: ['Türkiye’den giden hacıların büyük çoğunluğu Temettu Haccı yapar.', 'Umreden sonra 8 Zilhicce’ye kadar Mekke’de ihramsız kalınır.'],
        detailsEn: ['Complete Umrah and remain out of Ihram in Mecca until 8 Dhul-Hijjah.'],
        source: 'Diyanet Hac ve Umre İlmihali, Temettu Haccı',
      },
      {
        id: 'tem-2', order: 2, titleTr: 'Terviye Günü (8 Zilhicce) Hac İhramı ve Mina', titleEn: '8 Dhul-Hijjah: Hajj Ihram & Mina',
        subtitleTr: 'Mekke’de kaldığınız yerden hac niyetiyle tekrar ihrama girip Mina’ya geçilir.',
        subtitleEn: 'Re-enter Ihram for Hajj from your residence in Mecca and proceed to Mina.',
        illustration: 'mina', rulingByMadhhab: ALL_SUNNET, locationTagTr: 'Mekke → Mina', locationTagEn: 'Mecca → Mina',
        summaryTr: '8 Zilhicce’de hac için ihrama girilir ve gece Mina’da geçirilir.',
        summaryEn: 'Enter Ihram for Hajj on 8 Dhul-Hijjah and stay in Mina.',
        detailsTr: ['Hac niyeti ve telbiye ile ihram yasakları yeniden başlar.', 'Mina’da öğle, ikindi, akşam, yatsı ve ertesi gün sabah namazı kılınır.'],
        detailsEn: ['Make Hajj intention and recite Talbiyah; spend the night in Mina.'],
        source: 'Diyanet Hac ve Umre İlmihali',
      },
      {
        id: 'tem-3', order: 3, titleTr: 'Arefe Günü (9 Zilhicce) Arafat Vakfesi', titleEn: '9 Dhul-Hijjah: Standing at Arafat',
        subtitleTr: 'Haccın en büyük rüknü: Arafat’ta vakfe ve Cem-i Takdim.',
        subtitleEn: 'The core pillar of Hajj: Wuquf at Arafat and combining Dhuhr & Asr.',
        illustration: 'arafat', rulingByMadhhab: ALL_FARZ, locationTagTr: 'Arafat', locationTagEn: 'Arafat',
        summaryTr: '9 Zilhicce zeval vaktinden bayram sabahı fecre kadar Arafat sınırları içinde bir an dahi bulunmak farzdır.',
        summaryEn: 'Being within Arafat boundaries between noon on 9 Dhul-Hijjah and Fajr on 10 Dhul-Hijjah is an essential pillar.',
        detailsTr: ['Öğle ve ikindi namazları öğle vaktinde birleştirilerek (Cem-i Takdim) kılınır.', 'Güneş batıncaya kadar dua, istiğfar, telbiye ve tekbirlerle meşgul olunur.', 'Güneş batmadan Arafat sınırından çıkılmaz (Hanefî’de vacip).'],
        detailsEn: ['Combine Dhuhr and Asr at Dhuhr time; stay in dua and dhikr until sunset.'],
        source: 'Diyanet Hac ve Umre İlmihali, Arafat Vakfesi',
      },
      {
        id: 'tem-4', order: 4, titleTr: 'Müzdelife Vakfesi ve Taş Toplama', titleEn: 'Muzdalifah Stay & Collecting Pebbles',
        subtitleTr: 'Akşam ve yatsıyı Cem-i Tehir ile kılmak, Müzdelife vakfesi ve taş toplamak.',
        subtitleEn: 'Combine Maghrib & Isha, stay at Muzdalifah, and collect pebbles.',
        illustration: 'arafat', rulingByMadhhab: ALL_VACIP, locationTagTr: 'Müzdelife', locationTagEn: 'Muzdalifah',
        summaryTr: 'Arafat’tan sonra Müzdelife’ye geçilir; akşam ve yatsı yatsı vaktinde birleştirilir ve vakfe yapılır.',
        summaryEn: 'Proceed to Muzdalifah after sunset, combine Maghrib and Isha, perform Wuquf, and collect pebbles.',
        detailsTr: ['Bayramın 1. günü için 7, toplam 49 (veya 70) nohut büyüklüğünde taş toplanır.', 'Sabah namazı erken kılınıp dua edilir ve güneş doğmadan Mina’ya hareket edilir.'],
        detailsEn: ['Collect 49 (or 70) pea-sized pebbles for Jamarat; depart for Mina before sunrise.'],
        source: 'Diyanet Hac ve Umre İlmihali, Müzdelife',
      },
      {
        id: 'tem-5', order: 5, titleTr: 'Bayramın 1. Günü: Akabe Cemresi (Büyük Şeytan Taşlama)', titleEn: '10 Dhul-Hijjah: Stoning Jamrat al-Aqabah',
        subtitleTr: 'Büyük şeytana 7 taş atılır ve ilk taşla telbiye kesilir.',
        subtitleEn: 'Throw 7 pebbles at Jamrat al-Aqabah and stop reciting Talbiyah.',
        illustration: 'mina', rulingByMadhhab: ALL_VACIP, locationTagTr: 'Mina / Cemerat', locationTagEn: 'Mina / Jamarat',
        summaryTr: 'Her taşta "Bismillâhi Allâhü ekber" denilerek Büyük Şeytan’a 7 taş atılır.',
        summaryEn: 'Throw 7 pebbles saying "Bismillahi Allahu Akbar" at each throw.',
        detailsTr: ['İlk taşı atınca telbiye kesilir, yerine teşrik tekbirleri getirilir.', 'Taşlar nohut büyüklüğünde olur, büyük taş veya ayakkabı atılmaz.'],
        detailsEn: ['Stop Talbiyah upon the first pebble and recite Takbir.'],
        source: 'Diyanet Hac ve Umre İlmihali, Şeytan Taşlama',
      },
      {
        id: 'tem-6', order: 6, titleTr: 'Şükür Kurbanı (Hedy) ve Tıraş (İlk Tehellül)', titleEn: 'Hady Sacrifice & Shaving/Trimming',
        subtitleTr: 'Temettu kurbanı kesilir, ardından tıraş olunup ihramdan çıkılır.',
        subtitleEn: 'Offer the Tamattu Hady sacrifice, then shave/trim to exit primary Ihram.',
        illustration: 'shave', rulingByMadhhab: ALL_VACIP, locationTagTr: 'Mina / Mekke', locationTagEn: 'Mina / Mecca',
        summaryTr: 'Hanefî’de sıraya riayet (taşlama → kurban → tıraş) vaciptir; tıraşla eşler arası ilişki dışındaki ihram yasakları kalkar.',
        summaryEn: 'Offer the Hady sacrifice and trim/shave hair to complete the first release from Ihram.',
        detailsTr: ['Kurban vekâletle veya yetkili kurum (Diyanet / Adahi) aracılığıyla kesilebilir.', 'Tıraş olduktan sonra normal kıyafetler giyilir.'],
        detailsEn: ['Sacrifice may be done via authorized voucher; put on regular clothes after shaving/trimming.'],
        source: 'Diyanet Hac ve Umre İlmihali, Kurban ve Tıraş',
      },
      {
        id: 'tem-7', order: 7, titleTr: 'Ziyaret Tavafı (Farz) ve Hac Sa’yi', titleEn: 'Tawaf al-Ifadah & Hajj Sa’y',
        subtitleTr: 'Haccın ikinci temel rüknü olan Ziyaret Tavafı ve 7 şavt Hac Sa’yi.',
        subtitleEn: 'Perform the obligatory Tawaf al-Ifadah and 7 laps of Hajj Sa’y.',
        illustration: 'tawaf', rulingByMadhhab: ALL_FARZ, locationTagTr: 'Mescid-i Haram', locationTagEn: 'Masjid al-Haram',
        summaryTr: 'Bayramın 1., 2. veya 3. günü Ziyaret Tavafı ve ardından Hac Sa’yi yapılır.',
        summaryEn: 'Perform Tawaf al-Ifadah followed by Hajj Sa’y during Eid days.',
        detailsTr: ['Ziyaret Tavafı yapılmadan hac tamamlanmış olmaz.', 'Kadın özel hâlindeyse temizleninceye kadar Ziyaret Tavafını erteler.'],
        detailsEn: ['Hajj is incomplete without Tawaf al-Ifadah; menstruating women wait until purified.'],
        femaleSpecialNoteTr: 'Özel hâldeki kadın Ziyaret Tavafını temizleninceye kadar geciktirir; ceza gerekmez.',
        source: 'Diyanet Hac ve Umre İlmihali, Ziyaret Tavafı',
      },
      {
        id: 'tem-8', order: 8, titleTr: 'Teşrik Günleri Taşlama ve Veda Tavafı', titleEn: 'Tashriq Stoning & Farewell Tawaf',
        subtitleTr: 'Bayramın 2. ve 3. günleri üç şeytana 7’şer taş ve Mekke’den ayrılırken Veda Tavafı.',
        subtitleEn: 'Stone all three Jamarat on days 11–12 and perform Tawaf al-Wada before leaving Mecca.',
        illustration: 'kaaba', rulingByMadhhab: ALL_VACIP, locationTagTr: 'Mina → Mescid-i Haram', locationTagEn: 'Mina → Masjid al-Haram',
        summaryTr: 'Küçük, orta ve büyük şeytana sırayla 7’şer taş atılır; Mekke’den ayrılmadan önce Veda Tavafı yapılır.',
        summaryEn: 'Stone the small, medium, and large Jamarat (7 pebbles each) and perform Farewell Tawaf before departing Mecca.',
        detailsTr: ['Veda Tavafında sa’y yapılmaz; 7 şavt tavaf ve 2 rekât namaz yeterlidir.'],
        detailsEn: ['Farewell Tawaf has 7 circuits and 2 rak’ahs prayer, with no Sa’y.'],
        femaleSpecialNoteTr: 'Özel hâldeki kadınlardan Veda Tavafı düşer; Mescid-i Haram kapısından dua ederek ayrılabilirler.',
        source: 'Diyanet Hac ve Umre İlmihali, Veda Tavafı',
      },
    ],
  },
  {
    id: 'kiran',
    titleTr: 'Kıran Haccı',
    titleEn: 'Qiran Hajj',
    descTr: 'Tek ihramla hem umre hem haccın birlikte yapıldığı, arada ihramdan çıkılmayan hac türü.',
    descEn: 'Combining both Umrah and Hajj in a single continuous state of Ihram.',
    badgeTr: '5 Adım',
    badgeEn: '5 Steps',
    steps: [
      {
        id: 'kir-1', order: 1, titleTr: 'Hac ve Umreye Birlikte Niyet (Tek İhram)', titleEn: 'Combined Intention for Hajj & Umrah',
        subtitleTr: 'Mikat’ta hem umre hem hac için birlikte niyet edilir.',
        subtitleEn: 'Enter a single Ihram at Miqat for both Umrah and Hajj.',
        illustration: 'ihram', rulingByMadhhab: ALL_FARZ, locationTagTr: 'Mikat', locationTagEn: 'Miqat',
        summaryTr: 'Mikat’ta "Allah’ım senin rızan için hac ve umre yapmaya niyet ettim" diyerek ihrama girilir.',
        summaryEn: 'Declare intention for both Hajj and Umrah together and remain in Ihram until Eid Day.',
        detailsTr: ['Umre bitince tıraş olunmaz ve ihramdan çıkılmaz; bayram gününe kadar ihramlı kalınır.'],
        detailsEn: ['Do not shave or exit Ihram after Umrah; stay in Ihram until 10 Dhul-Hijjah.'],
        source: 'Diyanet Hac ve Umre İlmihali, Kıran Haccı',
      },
      {
        id: 'kir-2', order: 2, titleTr: 'Umre Tavafı, Umre Sa’yi ve Kudüm Tavafı', titleEn: 'Umrah Tawaf, Sa’y & Tawaf al-Qudum',
        subtitleTr: 'Mekke’ye varınca umre tavafı ve sa’yi, ardından kudüm tavafı yapılır.',
        subtitleEn: 'Perform Umrah Tawaf & Sa’y upon arrival, then Tawaf al-Qudum.',
        illustration: 'tawaf', rulingByMadhhab: ALL_FARZ, locationTagTr: 'Mescid-i Haram', locationTagEn: 'Masjid al-Haram',
        summaryTr: 'Umre tavafı ve sa’yi tamamlanır; dilenirse hac sa’yi de kudüm tavafının peşinden öne alınabilir.',
        summaryEn: 'Complete Umrah Tawaf and Sa’y while remaining in Ihram.',
        detailsTr: ['Hanefî mezhebinde umre tavafı+sa’yinden sonra kudüm tavafı ve hac sa’yi yapılabilir; tıraş olunmaz.'],
        detailsEn: ['Remain in Ihram after completing arrival rituals.'],
        source: 'Diyanet Hac ve Umre İlmihali',
      },
      {
        id: 'kir-3', order: 3, titleTr: 'Mina, Arafat ve Müzdelife Vakfeleri', titleEn: 'Mina, Arafat & Muzdalifah',
        subtitleTr: '8–9 Zilhicce hac menasiki ihramlı olarak yerine getirilir.',
        subtitleEn: 'Perform Mina stay, Arafat standing, and Muzdalifah stay.',
        illustration: 'arafat', rulingByMadhhab: ALL_FARZ, locationTagTr: 'Mina → Arafat → Müzdelife', locationTagEn: 'Mina → Arafat → Muzdalifah',
        summaryTr: 'Arafat vakfesi (farz) ve Müzdelife vakfesi (vacip) yerine getirilir.',
        summaryEn: 'Stand at Arafat (pillar) and stay at Muzdalifah (wajib).',
        detailsTr: ['Temettu Haccındaki vakfe ve namaz kurallarıyla aynıdır.'],
        detailsEn: ['Follows the exact same Arafat and Muzdalifah rites as Tamattu.'],
        source: 'Diyanet Hac ve Umre İlmihali',
      },
      {
        id: 'kir-4', order: 4, titleTr: 'Şeytan Taşlama, Şükür Kurbanı ve Tıraş', titleEn: 'Stoning, Hady Sacrifice & Shaving',
        subtitleTr: 'Bayramın 1. günü taşlama, şükür kurbanı ve tıraşla ihramdan çıkılır.',
        subtitleEn: 'Stone Jamrat al-Aqabah, offer Hady sacrifice, and shave/trim to exit Ihram.',
        illustration: 'shave', rulingByMadhhab: ALL_VACIP, locationTagTr: 'Mina', locationTagEn: 'Mina',
        summaryTr: 'Kıran Haccında da Temettu gibi şükür kurbanı (hedy) kesmek vaciptir.',
        summaryEn: 'Offering the Hady sacrifice is wajib in Qiran Hajj, followed by shaving/trimming.',
        detailsTr: ['Sıralama: Akabe Cemresi taşlama → Şükür Kurbanı → Tıraş.'],
        detailsEn: ['Sequence: Stoning → Hady sacrifice → Shaving/trimming.'],
        source: 'Diyanet Hac ve Umre İlmihali',
      },
      {
        id: 'kir-5', order: 5, titleTr: 'Ziyaret Tavafı, Teşrik Taşlaması ve Veda Tavafı', titleEn: 'Tawaf al-Ifadah, Tashriq & Farewell Tawaf',
        subtitleTr: 'Ziyaret Tavafı, 2.–3. gün taşlamaları ve Veda Tavafı ile hac tamamlanır.',
        subtitleEn: 'Complete Tawaf al-Ifadah, remaining stoning days, and Farewell Tawaf.',
        illustration: 'kaaba', rulingByMadhhab: ALL_FARZ, locationTagTr: 'Mescid-i Haram / Mina', locationTagEn: 'Masjid al-Haram / Mina',
        summaryTr: 'Ziyaret Tavafı (ve önceden yapılmadıysa Hac Sa’yi) ile Veda Tavafı tamamlanır.',
        summaryEn: 'Complete Tawaf al-Ifadah and Farewell Tawaf before departing Mecca.',
        detailsTr: ['Önceden Kudüm Tavafı peşinde hac sa’yi yapıldıysa yeniden sa’y gerekmez.'],
        detailsEn: ['No second Hajj Sa’y is needed if already performed after Tawaf al-Qudum.'],
        source: 'Diyanet Hac ve Umre İlmihali',
      },
    ],
  },
  {
    id: 'ifrad',
    titleTr: 'İfrad Haccı',
    titleEn: 'Ifrad Hajj',
    descTr: 'Umresiz olarak yalnızca hac ibadetinin yapıldığı ve şükür kurbanı gerekmeyen hac türü.',
    descEn: 'Performing Hajj alone without Umrah; no Hady sacrifice is required.',
    badgeTr: '5 Adım',
    badgeEn: '5 Steps',
    steps: [
      {
        id: 'ifr-1', order: 1, titleTr: 'Sadece Hac İçin İhrama Girmek', titleEn: 'Enter Ihram for Hajj Only',
        subtitleTr: 'Mikat’ta yalnızca hac niyeti ve telbiye ile ihrama girilir.',
        subtitleEn: 'Enter Ihram at Miqat intending Hajj only.',
        illustration: 'ihram', rulingByMadhhab: ALL_FARZ, locationTagTr: 'Mikat', locationTagEn: 'Miqat',
        summaryTr: 'Yalnızca hac niyetiyle ihrama girilir; Mekke’ye varınca sünnet olan Kudüm Tavafı yapılır.',
        summaryEn: 'Make intention solely for Hajj and perform Tawaf al-Qudum upon arriving in Mecca.',
        detailsTr: ['İfrad Haccında şükür kurbanı (hedy) vacip değildir; isteyen nafile kesebilir.'],
        detailsEn: ['Hady sacrifice is not obligatory in Ifrad Hajj.'],
        source: 'Diyanet Hac ve Umre İlmihali, İfrad Haccı',
      },
      {
        id: 'ifr-2', order: 2, titleTr: 'Kudüm Tavafı (Sünnet)', titleEn: 'Tawaf al-Qudum (Arrival Tawaf)',
        subtitleTr: 'Mekke dışından gelenler için Kâbe’yi selamlama tavafı.',
        subtitleEn: 'Greeting Tawaf for pilgrims arriving from outside Mecca.',
        illustration: 'tawaf', rulingByMadhhab: ALL_SUNNET, locationTagTr: 'Mescid-i Haram', locationTagEn: 'Masjid al-Haram',
        summaryTr: '7 şavt Kudüm Tavafı yapılır; istenirse hac sa’yi bu tavaftan sonra yapılabilir.',
        summaryEn: 'Perform 7 circuits of Tawaf al-Qudum; Hajj Sa’y may optionally follow.',
        detailsTr: ['Tavaftan sonra bayram gününe kadar ihramlı kalınır.'],
        detailsEn: ['Remain in Ihram until 10 Dhul-Hijjah.'],
        source: 'Diyanet Hac ve Umre İlmihali',
      },
      {
        id: 'ifr-3', order: 3, titleTr: 'Mina, Arafat ve Müzdelife', titleEn: 'Mina, Arafat & Muzdalifah',
        subtitleTr: 'Arafat vakfesi (farz) ve Müzdelife vakfesi (vacip).',
        subtitleEn: 'Standing at Arafat and staying at Muzdalifah.',
        illustration: 'arafat', rulingByMadhhab: ALL_FARZ, locationTagTr: 'Arafat / Müzdelife', locationTagEn: 'Arafat / Muzdalifah',
        summaryTr: '9 Zilhicce Arafat vakfesi ve gecesinde Müzdelife vakfesi yerine getirilir.',
        summaryEn: 'Perform Wuquf at Arafat on 9 Dhul-Hijjah and stay in Muzdalifah.',
        detailsTr: ['Cem-i Takdim ve Cem-i Tehir uygulamaları diğer hac türleriyle aynıdır.'],
        detailsEn: ['Same prayer combining and Wuquf rules apply.'],
        source: 'Diyanet Hac ve Umre İlmihali',
      },
      {
        id: 'ifr-4', order: 4, titleTr: 'Akabe Cemresi Taşlama ve Tıraş', titleEn: 'Stoning Aqabah & Shaving/Trimming',
        subtitleTr: 'Kurban zorunluluğu olmadan taşlama sonrası doğrudan tıraş olunur.',
        subtitleEn: 'Stone Jamrat al-Aqabah and shave/trim directly without mandatory Hady.',
        illustration: 'shave', rulingByMadhhab: ALL_VACIP, locationTagTr: 'Mina', locationTagEn: 'Mina',
        summaryTr: 'Bayramın 1. günü 7 taş atıldıktan sonra kurban beklemeden tıraş olunup ihramdan çıkılır.',
        summaryEn: 'After throwing 7 pebbles on 10 Dhul-Hijjah, shave or trim to exit primary Ihram.',
        detailsTr: ['Tıraşla ihram yasakları (eşler arası ilişki hariç) kalkar.'],
        detailsEn: ['Regular clothing may be worn after trimming.'],
        source: 'Diyanet Hac ve Umre İlmihali',
      },
      {
        id: 'ifr-5', order: 5, titleTr: 'Ziyaret Tavafı, Teşrik Taşlaması ve Veda Tavafı', titleEn: 'Tawaf al-Ifadah, Tashriq & Farewell Tawaf',
        subtitleTr: 'Farz Ziyaret Tavafı, 2.–3. gün taşlamaları ve Veda Tavafı.',
        subtitleEn: 'Perform Tawaf al-Ifadah, days 11–12 stoning, and Farewell Tawaf.',
        illustration: 'kaaba', rulingByMadhhab: ALL_FARZ, locationTagTr: 'Mescid-i Haram', locationTagEn: 'Masjid al-Haram',
        summaryTr: 'Ziyaret Tavafı (ve önceden yapılmadıysa Hac Sa’yi) tamamlanır; ayrılırken Veda Tavafı yapılır.',
        summaryEn: 'Complete Tawaf al-Ifadah and Farewell Tawaf before departing Mecca.',
        detailsTr: ['Böylece İfrad Haccı tamamlanmış olur.'],
        detailsEn: ['Ifrad Hajj is now complete.'],
        source: 'Diyanet Hac ve Umre İlmihali',
      },
    ],
  },
  {
    id: 'medine',
    titleTr: 'Medine-i Münevvere Ziyareti',
    titleEn: 'Medina & Rawdah Visit Guide',
    descTr: 'Mescid-i Nebevî, Ravza-i Mutahhara ziyareti, selamlama adabı ve Medine mekânları.',
    descEn: 'Masjid al-Nabawi, Rawdah etiquette, sending Salams, and sacred sites in Medina.',
    badgeTr: '5 Adım',
    badgeEn: '5 Steps',
    steps: [
      {
        id: 'med-1', order: 1, titleTr: 'Medine’ye Varış ve Salavatla Giriş', titleEn: 'Arriving in Medina with Salawat',
        subtitleTr: 'Temiz kıyafetlerle, bol salavat ve edep ile Peygamber şehrine giriş.',
        subtitleEn: 'Enter the Prophet’s city cleanly with abundant Salawat and humility.',
        illustration: 'medina', rulingByMadhhab: ALL_MUSTEHAP, locationTagTr: 'Medine', locationTagEn: 'Medina',
        summaryTr: 'Medine’ye yaklaşırken bolca salât-ü selâm getirilir; otele yerleşip gusül veya abdestle mescide gidilir.',
        summaryEn: 'Recite Salawat when approaching Medina; freshen up and head calmly to Masjid al-Nabawi.',
        detailsTr: ['Medine’de yüksek sesle konuşmamaya, kalp kırmamaya ve yüksek edebe özen gösterilir.'],
        detailsEn: ['Maintain calm speech, respect, and serenity throughout Medina.'],
        source: 'Diyanet Hac ve Umre İlmihali, Medine Ziyareti',
      },
      {
        id: 'med-2', order: 2, titleTr: 'Mescid-i Nebevî ve Ravza-i Mutahhara Ziyareti', titleEn: 'Masjid al-Nabawi & Rawdah Visit',
        subtitleTr: 'Nusuk randevusuyla Cennet Bahçesi Ravza’da 2 rekât tahiyyetü’l-mescid namazı.',
        subtitleEn: 'Enter Rawdah via Nusuk permit and pray two rak’ahs.',
        illustration: 'medina', rulingByMadhhab: ALL_MUSTEHAP, locationTagTr: 'Ravza-i Mutahhara', locationTagEn: 'Rawdah al-Sharifah',
        summaryTr: 'Nusuk uygulamasından alınan randevu saatinden 45 dakika önce kapıda olunur; Ravza’da iki rekât namaz kılınıp dua edilir.',
        summaryEn: 'Arrive 45 minutes before your Nusuk permit time and pray two rak’ahs inside the Rawdah.',
        detailsTr: ['Nusuk QR kodunuzu çevrimdışı belge kasanızda hazır bulundurun.', 'Başkalarının hakkına girmeden sakin şekilde ibadet edilir.'],
        detailsEn: ['Keep your Nusuk QR ready in your Offline Document Vault.'],
        source: 'Buhârî, Fadlü’s-Salât, 5; Diyanet Medine Rehberi',
      },
      {
        id: 'med-3', order: 3, titleTr: 'Rasûlullah’ı (s.a.s.), Hz. Ebû Bekir ve Hz. Ömer’i Selamlama', titleEn: 'Sending Salam at the Sacred Chamber',
        subtitleTr: 'Hücre-i Saadet önünde vakar içinde selam vermek ve emanet selamları iletmek.',
        subtitleEn: 'Greet the Prophet ﷺ, Abu Bakr (ra), and Umar (ra) calmly and convey entrusted Salams.',
        illustration: 'medina', rulingByMadhhab: ALL_MUSTEHAP, locationTagTr: 'Hücre-i Saadet / Bâbü’s-Selâm', locationTagEn: 'Bab al-Salam',
        summaryTr: 'Alçak sesle ve yüksek edeple Peygamber Efendimiz (s.a.s.) ve iki dostu selamlanır; yakınlarınızın emanet selamları iletilir.',
        summaryEn: 'Quietly greet the Prophet ﷺ and his two companions, and convey the Salams from your Selam List.',
        detailsTr: ['Selam verirken şebekeye el sürülmez, bağırılmaz; kıbleye dönerek dua edilir.', 'Uygulamadaki "Selam Listem" bölümünden emanet selamları tek tek okuyabilirsiniz.'],
        detailsEn: ['Use your personal Selam List in Refik so no loved one’s greeting is forgotten.'],
        dua: {
          titleTr: 'Rasûlullah’a Selam',
          titleEn: 'Greeting to the Prophet ﷺ',
          arabic: 'السَّلَامُ عَلَيْكَ يَا رَسُولَ اللَّهِ، السَّلَامُ عَلَيْكَ يَا نَبِيَّ اللَّهِ، السَّلَامُ عَلَيْكَ يَا خَيْرَ خَلْقِ اللَّهِ',
          trPronunciation: 'Es-selâmü aleyke yâ Rasûlallâh, es-selâmü aleyke yâ Nebiyyallâh, es-selâmü aleyke yâ hayra halkıllâh.',
          trMeaning: 'Selam sana olsun ey Allah’ın Rasûlü! Selam sana olsun ey Allah’ın Nebisi! Selam sana olsun ey yaratılmışların en hayırlısı!',
          enPronunciation: 'As-salamu alayka ya Rasulallah, as-salamu alayka ya Nabiyyallah, as-salamu alayka ya khayra khalqillah.',
          enMeaning: 'Peace be upon you, O Messenger of Allah! Peace be upon you, O Prophet of Allah!',
        },
        source: 'Diyanet Hac ve Umre İlmihali, Medine Ziyareti',
      },
      {
        id: 'med-4', order: 4, titleTr: 'Kuba Mescidi, Uhud Şehitliği ve Cennetü’l-Bakî', titleEn: 'Quba Mosque, Uhud & Jannat al-Baqi',
        subtitleTr: 'Abdestli olarak Kuba’da iki rekât namaz kılmak ve şehitleri ziyaret etmek.',
        subtitleEn: 'Pray two rak’ahs at Quba Mosque with wudu and visit Uhud & Al-Baqi.',
        illustration: 'medina', rulingByMadhhab: ALL_SUNNET, locationTagTr: 'Kuba / Uhud / Bakî', locationTagEn: 'Quba / Uhud / Baqi',
        summaryTr: 'Kaldığı yerden abdestli çıkıp Kuba Mescidinde iki rekât namaz kılan kimseye bir umre sevabı müjdelenmiştir.',
        summaryEn: 'Leaving one’s lodging with wudu to pray two rak’ahs at Quba carries the reward of an Umrah.',
        detailsTr: ['Uhud’da Hz. Hamza (r.a.) ve şehitlere selam verilir, Fatiha okunur.', 'Cennetü’l-Bakî’de sahâbe-i kirâma dua edilir.'],
        detailsEn: ['Send prayers for Hamza (ra) and the martyrs of Uhud and companions in Al-Baqi.'],
        source: 'İbn Mâce, İkâmet, 198; Diyanet Medine Rehberi',
      },
      {
        id: 'med-5', order: 5, titleTr: 'Medine’den Veda ve Zülhuleyfe Mikatı', titleEn: 'Farewell to Medina & Dhul-Hulayfah Miqat',
        subtitleTr: 'Mescid-i Nebevî’ye veda ve Mekke’ye geçecekler için Zülhuleyfe’de ihram.',
        subtitleEn: 'Bid farewell to Masjid al-Nabawi and enter Ihram at Dhul-Hulayfah if heading to Mecca.',
        illustration: 'ihram', rulingByMadhhab: ALL_MUSTEHAP, locationTagTr: 'Mescid-i Nebevî → Zülhuleyfe', locationTagEn: 'Medina → Abyar Ali',
        summaryTr: 'Medine’den ayrılmadan iki rekât namaz kılınıp tekrar gelmeyi nasip etmesi için dua edilir; Mekke’ye umre için geçecekler Zülhuleyfe’de (Âbâr-ı Ali) ihrama girer.',
        summaryEn: 'Pray two farewell rak’ahs; if traveling to Mecca for Umrah, enter Ihram at Dhul-Hulayfah (Abyar Ali).',
        detailsTr: ['Zülhuleyfe Medine’ye yaklaşık 11 km mesafededir ve Peygamber Efendimizin ihrama girdiği mikat yeridir.'],
        detailsEn: ['Dhul-Hulayfah (Abyar Ali) is ~11 km from Masjid al-Nabawi.'],
        source: 'Diyanet Hac ve Umre İlmihali',
      },
    ],
  },
];

export function filterStepsByPreferences(
  flowId: FlowId,
  madhhab: Madhhab,
  _gender: Gender,
  _femaleSpecialMode: boolean,
  showSunnahNafl: boolean
): GuideStep[] {
  const flow = WORSHIP_FLOWS.find((f) => f.id === flowId) ?? WORSHIP_FLOWS[0];
  if (showSunnahNafl) return flow.steps;
  const essential = flow.steps.filter((step) => {
    const ruling = step.rulingByMadhhab[madhhab];
    return ruling === 'farz' || ruling === 'rukun' || ruling === 'sart' || ruling === 'vacip';
  });
  // Flows made entirely of Sunnah/Mustahab visits (like Medina) stay visible so screens never empty/crash
  return essential.length > 0 ? essential : flow.steps;
}
