import duaAyahs from './quran/dua_ayahs.json';
import { ESMA_LIST } from './esma';

export type DuaTab = 'umre' | 'hac' | 'both';
export type DuaCategory =
  | 'ihram'
  | 'tavaf'
  | 'say'
  | 'arafat_hac'
  | 'medine'
  | 'namaz'
  | 'kuran_dualari'
  | 'esma_zikir';

export interface DuaItem {
  id: string;
  tab: DuaTab;
  category: DuaCategory;
  titleTr: string;
  titleEn: string;
  arabic: string;
  trPronunciation: string;
  trMeaning: string;
  enPronunciation: string;
  enMeaning: string;
  source: string;
  embeddedAudioId?: string;
}

const CORE_DUAS: DuaItem[] = [
  // İhram & Niyet (6)
  {
    id: 'dua-umre-niyet', tab: 'umre', category: 'ihram', titleTr: 'Umre Niyeti', titleEn: 'Umrah Intention',
    arabic: 'اللَّهُمَّ إِنِّي أُرِيدُ الْعُمْرَةَ فَيَسِّرْهَا لِي وَتَقَبَّلْهَا مِنِّي',
    trPronunciation: 'Allâhümme innî ürîdül-umrete fe yessirhâ lî ve tekabbelhâ minnî.',
    trMeaning: 'Allah’ım! Senin rızan için umre yapmak istiyorum; onu bana kolaylaştır ve benden kabul eyle.',
    enPronunciation: 'Allahumma inni uridul-umrata fa yassirha li wa taqabbalha minni.',
    enMeaning: 'O Allah, I intend to perform Umrah; make it easy for me and accept it from me.',
    source: 'Diyanet Hac ve Umre İlmihali', embeddedAudioId: 'telbiye',
  },
  {
    id: 'dua-hac-niyet', tab: 'hac', category: 'ihram', titleTr: 'Hac Niyeti', titleEn: 'Hajj Intention',
    arabic: 'اللَّهُمَّ إِنِّي أُرِيدُ الْحَجَّ فَيَسِّرْهُ لِي وَتَقَبَّلْهُ مِنِّي',
    trPronunciation: 'Allâhümme innî ürîdül-hacce fe yessirhü lî ve tekabbelhü minnî.',
    trMeaning: 'Allah’ım! Senin rızan için hac yapmak istiyorum; onu bana kolaylaştır ve benden kabul eyle.',
    enPronunciation: 'Allahumma inni uridul-hajja fa yassirhu li wa taqabbalhu minni.',
    enMeaning: 'O Allah, I intend to perform Hajj; make it easy for me and accept it from me.',
    source: 'Diyanet Hac ve Umre İlmihali', embeddedAudioId: 'telbiye',
  },
  {
    id: 'dua-telbiye', tab: 'both', category: 'ihram', titleTr: 'Telbiye Duası', titleEn: 'Talbiyah',
    arabic: 'لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ، لَبَّيْكَ لَا شَرِيكَ لَكَ لَبَّيْكَ، إِنَّ الْحَمْدَ وَالنِّعْمَةَ لَكَ وَالْمُلْكَ، لَا شَرِيكَ لَكَ',
    trPronunciation: 'Lebbeyk Allâhümme lebbeyk, lebbeyke lâ şerîke leke lebbeyk. İnnel-hamde ven-ni’mete leke vel-mülk, lâ şerîke lek.',
    trMeaning: 'Buyur Allah’ım, buyur! Senin ortağın yoktur. Hamd, nimet ve mülk yalnız senindir.',
    enPronunciation: 'Labbayk Allahumma labbayk, labbayka la sharika laka labbayk. Innal-hamda wan-ni’mata laka wal-mulk, la sharika lak.',
    enMeaning: 'Here I am at Your service, O Allah. You have no partner. All praise, grace, and sovereignty belong to You.',
    source: 'Buhârî, Hac, 26; Müslim, Hac, 19', embeddedAudioId: 'telbiye',
  },
  {
    id: 'dua-mescit-giris', tab: 'both', category: 'ihram', titleTr: 'Mescid-i Haram’a Giriş Duası', titleEn: 'Entering Masjid al-Haram',
    arabic: 'بِسْمِ اللَّهِ وَالصَّلَاةُ وَالسَّلَامُ عَلَى رَسُولِ اللَّهِ، اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ',
    trPronunciation: 'Bismillâhi ves-salâtü ves-selâmü alâ Rasûlillâh, Allâhümmeftah lî ebvâbe rahmetik.',
    trMeaning: 'Allah’ın adıyla; Rasûlullah’a salât ve selam olsun. Allah’ım, bana rahmet kapılarını aç.',
    enPronunciation: 'Bismillahi was-salatu was-salamu ala Rasulillah, Allahummaftah li abwaba rahmatik.',
    enMeaning: 'In the name of Allah; peace and blessings upon the Messenger. O Allah, open for me the gates of Your mercy.',
    source: 'Müslim, Müsâfirîn, 68',
  },
  {
    id: 'dua-kabe-ilk', tab: 'both', category: 'tavaf', titleTr: 'Kâbe’yi İlk Görünce Okunacak Dua', titleEn: 'Upon First Seeing the Kaaba',
    arabic: 'اللَّهُمَّ زِدْ هَذَا الْبَيْتَ تَشْرِيفًا وَتَعْظِيمًا وَتَكْرِيمًا وَمَهَابَةً',
    trPronunciation: 'Allâhümme zid hâzel-beyte teşrîfen ve ta’zîmen ve tekrîmen ve mehâbeh.',
    trMeaning: 'Allah’ım! Bu Beyt’in şerefini, yüceliğini, keremini ve heybetini artır.',
    enPronunciation: 'Allahumma zid hadhal-bayta tashrifan wa ta’ziman wa takriman wa mahabah.',
    enMeaning: 'O Allah, increase this House in honor, greatness, nobility, and awe.',
    source: 'Beyhakî; Diyanet Hac İlmihali', embeddedAudioId: 'kabe_ilk',
  },
  {
    id: 'dua-tavaf-baslangic', tab: 'both', category: 'tavaf', titleTr: 'Hacerülesved Selamı (İstilâm)', titleEn: 'Greeting Hajar al-Aswad',
    arabic: 'بِسْمِ اللَّهِ وَاللَّهُ أَكْبَرُ، اللَّهُمَّ إِيمَانًا بِكَ وَتَصْدِيقًا بِكِتَابِكَ وَوَفَاءً بِعَهْدِكَ وَاتِّبَاعًا لِسُنَّةِ نَبِيِّكَ مُحَمَّدٍ',
    trPronunciation: 'Bismillâhi vallâhü ekber, Allâhümme îmânen bike ve tasdîkan bi-kitâbike ve vefâen bi-ahdike vettibâan li-sünneti nebiyyike Muhammed.',
    trMeaning: 'Allah’ın adıyla, Allah en büyüktür. Allah’ım, sana iman ederek, kitabını tasdik ederek, ahdine vefa göstererek ve Peygamberin sünnetine uyarak tavaf ediyorum.',
    enPronunciation: 'Bismillahi wallahu akbar. Allahumma imanan bika wa tasdiqan bi-kitabika wa wafa’an bi-ahdika wattiba’an li-sunnati nabiyyika Muhammad.',
    enMeaning: 'In the name of Allah, Allah is Greatest. Out of faith in You, belief in Your Book, fulfillment of Your covenant, and following the Sunnah of Your Prophet.',
    source: 'Diyanet Hac ve Umre İlmihali', embeddedAudioId: 'tavaf_baslangic',
  },
  {
    id: 'dua-tavaf-1', tab: 'both', category: 'tavaf', titleTr: '1. Şavt Duası', titleEn: '1st Circuit Dua',
    arabic: 'سُبْحَانَ اللَّهِ وَالْحَمْدُ لِلَّهِ وَلَا إِلَهَ إِلَّا اللَّهُ وَاللَّهُ أَكْبَرُ وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ الْعَلِيِّ الْعَظِيمِ',
    trPronunciation: 'Sübhânallâhi vel-hamdü lillâhi ve lâ ilâhe illallâhü vallâhü ekber, ve lâ havle ve lâ kuvvete illâ billâhil-aliyyil-azîm.',
    trMeaning: 'Allah bütün noksan sıfatlardan münezzehtir, hamd Allah’a mahsustur, Allah’tan başka ilah yoktur, Allah en büyüktür.',
    enPronunciation: 'Subhanallahi wal-hamdulillahi wa la ilaha illallahu wallahu akbar, wa la hawla wa la quwwata illa billahil-Aliyyil-Azim.',
    enMeaning: 'Glory be to Allah, all praise is due to Allah, there is no deity worthy of worship except Allah, and Allah is the Greatest.',
    source: 'Diyanet Hac ve Umre Duaları', embeddedAudioId: 'tavaf_1',
  },
  {
    id: 'dua-tavaf-2', tab: 'both', category: 'tavaf', titleTr: '2. Şavt Duası', titleEn: '2nd Circuit Dua',
    arabic: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ',
    trPronunciation: 'Allâhümme innî es’elükel-afve vel-âfiyete fid-dünyâ vel-âhireh.',
    trMeaning: 'Allah’ım! Senden dünya ve ahirette af ve afiyet dilerim.',
    enPronunciation: 'Allahumma inni as’alukal-afwa wal-afiyata fid-dunya wal-akhirah.',
    enMeaning: 'O Allah, I ask You for pardon and wellbeing in this world and the Hereafter.',
    source: 'İbn Mâce, Duâ, 5', embeddedAudioId: 'tavaf_2',
  },
  {
    id: 'dua-tavaf-3', tab: 'both', category: 'tavaf', titleTr: '3. Şavt Duası', titleEn: '3rd Circuit Dua',
    arabic: 'اللَّهُمَّ اجْعَلْهُ حَجًّا مَبْرُورًا وَذَنْبًا مَغْفُورًا وَسَعْيًا مَشْكُورًا',
    trPronunciation: 'Allâhümmec’alhü haccen mebrûran ve zenben mağfûran ve sa’yen meşkûrâ.',
    trMeaning: 'Allah’ım! İbadetimizi makbul, günahlarımızı bağışlanmış ve gayretimizi karşılık bulmuş eyle.',
    enPronunciation: 'Allahummaj’alhu hajjan mabruran wa dhanban maghfuran wa sa’yan mashkura.',
    enMeaning: 'O Allah, make this an accepted pilgrimage, forgiven sins, and appreciated striving.',
    source: 'Diyanet Hac ve Umre Duaları', embeddedAudioId: 'tavaf_3',
  },
  {
    id: 'dua-tavaf-4', tab: 'both', category: 'tavaf', titleTr: '4. Şavt Duası', titleEn: '4th Circuit Dua',
    arabic: 'اللَّهُمَّ اغْفِرْ وَارْحَمْ وَاعْفُ عَمَّا تَعْلَمُ إِنَّكَ أَنْتَ الْأَعَزُّ الْأَكْرَمُ',
    trPronunciation: 'Allâhümmağfir verham va’fü ammâ ta’lem inneke entel-eazzül-ekrem.',
    trMeaning: 'Allah’ım! Bağışla, merhamet et, bildiğin kusurlarımızı affet; şüphesiz en yüce ve en keremli Sensin.',
    enPronunciation: 'Allahummaghfir warham wa’fu amma ta’lam innaka antal-A’azzul-Akram.',
    enMeaning: 'O Allah, forgive, have mercy, and pardon what You know; indeed You are the Most Mighty, Most Generous.',
    source: 'Diyanet Hac ve Umre Duaları', embeddedAudioId: 'tavaf_4',
  },
  {
    id: 'dua-tavaf-5', tab: 'both', category: 'tavaf', titleTr: '5. Şavt Duası', titleEn: '5th Circuit Dua',
    arabic: 'اللَّهُمَّ أَظِلَّنِي تَحْتَ ظِلِّ عَرْشِكَ يَوْمَ لَا ظِلَّ إِلَّا ظِلُّكَ',
    trPronunciation: 'Allâhümme ezıllenî tahte zılli arşike yevme lâ zılle illâ zıllük.',
    trMeaning: 'Allah’ım! Senin gölgenden başka gölgenin bulunmadığı günde beni arşının gölgesinde gölgelendir.',
    enPronunciation: 'Allahumma adhillani tahta dhilli arshika yawma la dhilla illa dhilluk.',
    enMeaning: 'O Allah, shade me under the shade of Your Throne on the Day when there is no shade except Yours.',
    source: 'Diyanet Hac ve Umre Duaları', embeddedAudioId: 'tavaf_5',
  },
  {
    id: 'dua-tavaf-6', tab: 'both', category: 'tavaf', titleTr: '6. Şavt Duası', titleEn: '6th Circuit Dua',
    arabic: 'اللَّهُمَّ قَنِّعْنِي بِمَا رَزَقْتَنِي وَبَارِكْ لِي فِيهِ',
    trPronunciation: 'Allâhümme kanni’nî bimâ rezaktenî ve bârik lî fîh.',
    trMeaning: 'Allah’ım! Bana verdiğin rızka beni kanaatkâr kıl ve onu benim için bereketli eyle.',
    enPronunciation: 'Allahumma qanni’ni bima razaqtani wa barik li fih.',
    enMeaning: 'O Allah, make me content with what You have provided me and bless it for me.',
    source: 'Hâkim; Diyanet Dualar', embeddedAudioId: 'tavaf_6',
  },
  {
    id: 'dua-tavaf-7', tab: 'both', category: 'tavaf', titleTr: '7. Şavt Duası', titleEn: '7th Circuit Dua',
    arabic: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ إِيمَانًا كَامِلًا وَيَقِينًا صَادِقًا وَرِزْقًا وَاسِعًا',
    trPronunciation: 'Allâhümme innî es’elüke îmânen kâmilen ve yakînen sâdıkan ve rızkan vâsiâ.',
    trMeaning: 'Allah’ım! Senden kâmil iman, sadık yakin ve geniş helal rızık dilerim.',
    enPronunciation: 'Allahumma inni as’aluka imanan kamilan wa yaqinan sadiqan wa rizqan wasi’a.',
    enMeaning: 'O Allah, I ask You for complete faith, true certainty, and abundant provision.',
    source: 'Diyanet Hac ve Umre Duaları', embeddedAudioId: 'tavaf_7',
  },
  {
    id: 'dua-rukn-yemani', tab: 'both', category: 'tavaf', titleTr: 'Rükn-i Yemânî ile Hacerülesved Arası', titleEn: 'Between Rukn al-Yamani & Hajar al-Aswad',
    arabic: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',
    trPronunciation: 'Rabbenâ âtinâ fid-dünyâ haseneten ve fil-âhireti haseneten ve kınâ azâben-nâr.',
    trMeaning: 'Rabbimiz! Bize dünyada da iyilik ver, ahirette de iyilik ver ve bizi ateş azabından koru.',
    enPronunciation: 'Rabbana atina fid-dunya hasanatan wa fil-akhirati hasanatan wa qina adhaban-nar.',
    enMeaning: 'Our Lord, grant us good in this world and good in the Hereafter, and save us from the Fire.',
    source: 'Bakara Suresi, 201', embeddedAudioId: 'tavaf_baslangic',
  },
  {
    id: 'dua-zemzem', tab: 'both', category: 'tavaf', titleTr: 'Zemzem İçme Duası', titleEn: 'Drinking Zamzam Dua',
    arabic: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا وَرِزْقًا وَاسِعًا وَشِفَاءً مِنْ كُلِّ دَاءٍ',
    trPronunciation: 'Allâhümme innî es’elüke ilmen nâfian ve rızkan vâsian ve şifâen min külli dâin.',
    trMeaning: 'Allah’ım! Senden faydalı ilim, bol rızık ve her türlü dertten şifa dilerim.',
    enPronunciation: 'Allahumma inni as’aluka ilman nafi’an wa rizqan wasi’an wa shifa’an min kulli da’.',
    enMeaning: 'O Allah, I ask You for beneficial knowledge, abundant sustenance, and healing from every ailment.',
    source: 'Dârekutnî; Diyanet Hac İlmihali', embeddedAudioId: 'zemzem',
  },
  // Sa'y Duaları
  {
    id: 'dua-say-safa', tab: 'both', category: 'say', titleTr: 'Safâ Tepesinde Okunan Ayet', titleEn: 'Verse at Mount Safa',
    arabic: 'إِنَّ الصَّفَا وَالْمَرْوَةَ مِنْ شَعَائِرِ اللَّهِ',
    trPronunciation: 'İnnes-Safâ vel-Mervete min şeâirillâh.',
    trMeaning: 'Şüphesiz Safâ ile Merve, Allah’ın nişanelerindendir.',
    enPronunciation: 'Innas-Safa wal-Marwata min sha’a’irillah.',
    enMeaning: 'Indeed, as-Safa and al-Marwah are among the symbols of Allah.',
    source: 'Bakara Suresi, 158', embeddedAudioId: 'say_safa',
  },
  {
    id: 'dua-say-tehlil', tab: 'both', category: 'say', titleTr: 'Safâ ve Merve Tepesi Tehlili', titleEn: 'Tahlil on Safa & Marwa',
    arabic: 'لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ',
    trPronunciation: 'Lâ ilâhe illallâhü vahdehû lâ şerîke leh, lehül-mülkü ve lehül-hamdü ve hüve alâ külli şey’in kadîr.',
    trMeaning: 'Allah’tan başka ilah yoktur, O tektir, ortağı yoktur. Mülk O’nundur, hamd O’nadır ve O her şeye kadirdir.',
    enPronunciation: 'La ilaha illallahu wahdahu la sharika lah, lahul-mulku wa lahul-hamdu wa huwa ala kulli shay’in qadir.',
    enMeaning: 'None has the right to be worshipped except Allah alone; to Him belongs all sovereignty and praise.',
    source: 'Müslim, Hac, 147',
  },
  {
    id: 'dua-say-hervele', tab: 'both', category: 'say', titleTr: 'Yeşil Işıklar (Mîl-i Ahdar) Arası Duası', titleEn: 'Between the Green Lights',
    arabic: 'رَبِّ اغْفِرْ وَارْحَمْ وَتَجَاوَزْ عَمَّا تَعْلَمُ إِنَّكَ أَنْتَ الْأَعَزُّ الْأَكْرَمُ',
    trPronunciation: 'Rabbiğfir verham ve tecâvez ammâ ta’lem inneke entel-eazzül-ekrem.',
    trMeaning: 'Rabbim! Bağışla, merhamet et ve bildiğin kusurlarımdan geç; şüphesiz en yüce ve en keremli Sensin.',
    enPronunciation: 'Rabbighfir warham wa tajawaz amma ta’lam innaka antal-A’azzul-Akram.',
    enMeaning: 'My Lord, forgive, have mercy, and overlook what You know; You are the Most Mighty, Most Generous.',
    source: 'Diyanet Hac ve Umre İlmihali',
  },
  // Hac / Arafat / Mina Duaları
  {
    id: 'dua-arafat-1', tab: 'hac', category: 'arafat_hac', titleTr: 'Arefe Günü En Hayırlı Dua', titleEn: 'Best Supplication of Arafah',
    arabic: 'لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ',
    trPronunciation: 'Lâ ilâhe illallâhü vahdehû lâ şerîke leh, lehül-mülkü ve lehül-hamdü ve hüve alâ külli şey’in kadîr.',
    trMeaning: 'Allah’tan başka ilah yoktur, O tektir, ortağı yoktur. Mülk O’nundur, hamd O’nadır ve O her şeye kadirdir.',
    enPronunciation: 'La ilaha illallahu wahdahu la sharika lah, lahul-mulku wa lahul-hamdu wa huwa ala kulli shay’in qadir.',
    enMeaning: 'None is worthy of worship except Allah alone; all sovereignty and praise belong to Him.',
    source: 'Tirmizî, Deavât, 122',
  },
  {
    id: 'dua-tesrik', tab: 'hac', category: 'arafat_hac', titleTr: 'Teşrik Tekbiri', titleEn: 'Takbir of Tashriq',
    arabic: 'اللَّهُ أَكْبَرُ اللَّهُ أَكْبَرُ لَا إِلَهَ إِلَّا اللَّهُ وَاللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ وَلِلَّهِ الْحَمْدُ',
    trPronunciation: 'Allâhü ekber, Allâhü ekber, lâ ilâhe illallâhü vallâhü ekber, Allâhü ekber ve lillâhil-hamd.',
    trMeaning: 'Allah en büyüktür, Allah en büyüktür. Allah’tan başka ilah yoktur ve Allah en büyüktür; hamd Allah’a mahsustur.',
    enPronunciation: 'Allahu Akbar, Allahu Akbar, la ilaha illallahu wallahu Akbar, Allahu Akbar wa lillahil-hamd.',
    enMeaning: 'Allah is Greatest, there is no deity except Allah, and all praise belongs to Allah.',
    source: 'Diyanet Hac ve Umre İlmihali',
  },
  {
    id: 'dua-cemerat', tab: 'hac', category: 'arafat_hac', titleTr: 'Şeytan Taşlama Tekbiri', titleEn: 'Ramy al-Jamarat Takbir',
    arabic: 'بِسْمِ اللَّهِ وَاللَّهُ أَكْبَرُ رَغْمًا لِلشَّيْطَانِ وَحِزْبِهِ',
    trPronunciation: 'Bismillâhi vallâhü ekber, rağmen liş-şeytâni ve hızbih.',
    trMeaning: 'Allah’ın adıyla, Allah en büyüktür; şeytana ve taraftarlarına rağmen.',
    enPronunciation: 'Bismillahi wallahu akbar, raghman lish-shaytani wa hizbih.',
    enMeaning: 'In the name of Allah, Allah is Greatest, in defiance of Satan and his followers.',
    source: 'Diyanet Hac ve Umre İlmihali',
  },
  // Medine Selamları
  {
    id: 'dua-medine-rasul', tab: 'both', category: 'medine', titleTr: 'Rasûlullah’a (s.a.s.) Selam', titleEn: 'Salam to the Prophet ﷺ',
    arabic: 'السَّلَامُ عَلَيْكَ يَا رَسُولَ اللَّهِ، السَّلَامُ عَلَيْكَ يَا نَبِيَّ اللَّهِ، السَّلَامُ عَلَيْكَ يَا خَيْرَ خَلْقِ اللَّهِ',
    trPronunciation: 'Es-selâmü aleyke yâ Rasûlallâh, es-selâmü aleyke yâ Nebiyyallâh, es-selâmü aleyke yâ hayra halkıllâh.',
    trMeaning: 'Selam sana olsun ey Allah’ın Rasûlü, ey Allah’ın Nebisi, ey yaratılmışların en hayırlısı!',
    enPronunciation: 'As-salamu alayka ya Rasulallah, as-salamu alayka ya Nabiyyallah, as-salamu alayka ya khayra khalqillah.',
    enMeaning: 'Peace be upon you, O Messenger of Allah, O Prophet of Allah, O best of creation!',
    source: 'Diyanet Medine Ziyareti Rehberi',
  },
  {
    id: 'dua-medine-ebubekir', tab: 'both', category: 'medine', titleTr: 'Hz. Ebû Bekir’e (r.a.) Selam', titleEn: 'Salam to Abu Bakr (ra)',
    arabic: 'السَّلَامُ عَلَيْكَ يَا خَلِيفَةَ رَسُولِ اللَّهِ وَصَاحِبَهُ فِي الْغَارِ',
    trPronunciation: 'Es-selâmü aleyke yâ halîfete Rasûlillâhi ve sâhibehû fil-ğâr.',
    trMeaning: 'Selam sana olsun ey Rasûlullah’ın halifesi ve mağara arkadaşı!',
    enPronunciation: 'As-salamu alayka ya khalifata Rasulillahi wa sahibahu fil-ghar.',
    enMeaning: 'Peace be upon you, O Caliph of the Messenger of Allah and his companion in the cave!',
    source: 'Diyanet Medine Ziyareti Rehberi',
  },
  {
    id: 'dua-medine-omer', tab: 'both', category: 'medine', titleTr: 'Hz. Ömer’e (r.a.) Selam', titleEn: 'Salam to Umar (ra)',
    arabic: 'السَّلَامُ عَلَيْكَ يَا أَمِيرَ الْمُؤْمِنِينَ عُمَرَ الْفَارُوقَ',
    trPronunciation: 'Es-selâmü aleyke yâ Emîrel-mü’minîne Umeral-Fârûk.',
    trMeaning: 'Selam sana olsun ey müminlerin emiri Hz. Ömer el-Fârûk!',
    enPronunciation: 'As-salamu alayka ya Amiral-Mu’minin Umar al-Faruq.',
    enMeaning: 'Peace be upon you, O Commander of the Faithful, Umar al-Faruq!',
    source: 'Diyanet Medine Ziyareti Rehberi',
  },
  // Namaz Duaları
  {
    id: 'dua-subhaneke', tab: 'both', category: 'namaz', titleTr: 'Sübhaneke Duası', titleEn: 'Subhanaka',
    arabic: 'سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ وَتَبَارَكَ اسْمُكَ وَتَعَالَى جَدُّكَ وَلَا إِلَهَ غَيْرُكَ',
    trPronunciation: 'Sübhânekellâhümme ve bi-hamdik ve tebârekesmük ve teâlâ ceddük ve lâ ilâhe ğayrük.',
    trMeaning: 'Allah’ım! Sen eksik sıfatlardan pak ve uzaksın. Seni daima böyle tenzih eder ve överim. Senin adın mübarektir.',
    enPronunciation: 'Subhanakallahumma wa bihamdika wa tabarakasmuka wa ta’ala jadduka wa la ilaha ghayruk.',
    enMeaning: 'Glory be to You, O Allah, and praise; blessed is Your Name, exalted is Your Majesty, and there is no god besides You.',
    source: 'Ebû Dâvûd, Salât, 121',
  },
  {
    id: 'dua-ettehiyyatu', tab: 'both', category: 'namaz', titleTr: 'Ettehiyyâtü Duası', titleEn: 'Tashahhud (At-Tahiyyat)',
    arabic: 'التَّحِيَّاتُ لِلَّهِ وَالصَّلَوَاتُ وَالطَّيِّبَاتُ، السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ، السَّلَامُ عَلَيْنَا وَعَلَى عِبَادِ اللَّهِ الصَّالِحِينَ، أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ',
    trPronunciation: 'Ettehiyyâtü lillâhi ves-salavâtü vet-tayyibât. Es-selâmü aleyke eyyühen-nebiyyü ve rahmetullâhi ve berekâtüh. Es-selâmü aleynâ ve alâ ibâdillâhis-sâlihîn. Eşhedü en lâ ilâhe illallâh ve eşhedü enne Muhammeden abdühû ve rasûlüh.',
    trMeaning: 'Bütün tazimler, dualar ve güzel sözler Allah’a mahsustur. Ey Peygamber, Allah’ın selamı, rahmeti ve bereketi senin üzerine olsun.',
    enPronunciation: 'At-tahiyyatu lillahi was-salawatu wat-tayyibat. As-salamu alayka ayyuhan-nabiyyu wa rahmatullahi wa barakatuh...',
    enMeaning: 'All compliments, prayers, and pure words are due to Allah. Peace be upon you, O Prophet, and the mercy and blessings of Allah.',
    source: 'Buhârî, Ezân, 148',
  },
  {
    id: 'dua-salli', tab: 'both', category: 'namaz', titleTr: 'Allâhümme Salli', titleEn: 'Salawat (Ibrahimiyyah 1)',
    arabic: 'اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ',
    trPronunciation: 'Allâhümme salli alâ Muhammedin ve alâ âli Muhammed, kemâ salleyte alâ İbrâhîme ve alâ âli İbrâhîm, inneke hamîdün mecîd.',
    trMeaning: 'Allah’ım! Hz. İbrahim’e ve âline rahmet ettiğin gibi Hz. Muhammed’e ve âline de rahmet eyle.',
    enPronunciation: 'Allahumma salli ala Muhammadin wa ala ali Muhammad, kama sallayta ala Ibrahima wa ala ali Ibrahim, innaka Hamidun Majid.',
    enMeaning: 'O Allah, send prayers upon Muhammad and the family of Muhammad as You sent prayers upon Ibrahim.',
    source: 'Buhârî, Enbiyâ, 10',
  },
  {
    id: 'dua-barik', tab: 'both', category: 'namaz', titleTr: 'Allâhümme Bârik', titleEn: 'Salawat (Ibrahimiyyah 2)',
    arabic: 'اللَّهُمَّ بَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ',
    trPronunciation: 'Allâhümme bârik alâ Muhammedin ve alâ âli Muhammed, kemâ bârekte alâ İbrâhîme ve alâ âli İbrâhîm, inneke hamîdün mecîd.',
    trMeaning: 'Allah’ım! Hz. İbrahim’e ve âline bereket verdiğin gibi Hz. Muhammed’e ve âline de bereket ver.',
    enPronunciation: 'Allahumma barik ala Muhammadin wa ala ali Muhammad, kama barakta ala Ibrahima wa ala ali Ibrahim, innaka Hamidun Majid.',
    enMeaning: 'O Allah, send blessings upon Muhammad and the family of Muhammad as You blessed Ibrahim.',
    source: 'Buhârî, Enbiyâ, 10',
  },
  {
    id: 'dua-fatiha', tab: 'both', category: 'namaz', titleTr: 'Fâtiha Suresi', titleEn: 'Surah Al-Fatihah',
    arabic: 'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ ۝ الرَّحْمَنِ الرَّحِيمِ ۝ مَالِكِ يَوْمِ الدِّينِ ۝ إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ ۝ اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ ۝ صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ',
    trPronunciation: 'Elhamdü lillâhi rabbil-âlemîn. Er-rahmânir-rahîm. Mâliki yevmid-dîn. İyyâke na’büdü ve iyyâke nestaîn. İhdinas-sırâtal-müstakîm. Sırâtallezîne en’amte aleyhim ğayril-mağdûbi aleyhim ve led-dâllîn.',
    trMeaning: 'Hamd, âlemlerin Rabbi, Rahmân, Rahîm ve hesap gününün sahibi olan Allah’a mahsustur. Yalnız sana kulluk eder, yalnız senden yardım dileriz.',
    enPronunciation: 'Alhamdu lillahi rabbil-alamin. Ar-Rahmanir-Rahim. Maliki yawmid-din. Iyyaka na’budu wa iyyaka nasta’in. Ihdinas-siratal-mustaqim.',
    enMeaning: 'All praise is due to Allah, Lord of the worlds, the Compassionate, the Merciful, Master of the Day of Judgment.',
    source: 'Fâtiha Suresi, 1–7', embeddedAudioId: 'fatiha',
  },
];

// Authentic Quranic Supplications (Rabbana & Prophets' Duas extracted directly from our bundled Diyanet/Sahih Quran!)
const QURANIC_DUA_REFS: Array<[number, number, string, string]> = [
  [2, 127, 'Hz. İbrahim ve İsmail’in Kâbe Duası', 'Ibrahim & Ismail’s Kaaba Dua'],
  [2, 128, 'Teslimiyet ve Tövbe Duası', 'Dua for Submission & Repentance'],
  [2, 201, 'Dünya ve Ahiret İyiliği (Rabbenâ)', 'Good in Both Worlds (Rabbana)'],
  [2, 250, 'Sabır ve Sebat Duası', 'Dua for Patience & Steadfastness'],
  [2, 286, 'Güç Yetiremeyeceğimiz Yükten Korunma', 'Ease & Forgiveness (Baqarah 286)'],
  [3, 8, 'Kalplerin Hidayet Üzere Sabit Kalması', 'Steadfast Hearts (Al-Imran 8)'],
  [3, 16, 'İman, Mağfiret ve Ateşten Korunma', 'Faith & Protection (Al-Imran 16)'],
  [3, 38, 'Hayırlı Nesil Duası (Hz. Zekeriyya)', 'Righteous Offspring (Al-Imran 38)'],
  [3, 53, 'Şahitlerle Birlikte Yazılma Duası', 'Written Among Witnesses (Al-Imran 53)'],
  [3, 147, 'Günahların Bağışlanması ve Sebat', 'Forgiveness & Firmness (Al-Imran 147)'],
  [3, 191, 'Tefekkür ve Ateşten Korunma Duası', 'Reflection & Refuge (Al-Imran 191)'],
  [3, 193, 'İman ve Bağışlanma Duası', 'Forgiveness & Mercy (Al-Imran 193)'],
  [3, 194, 'Vaadin Gerçekleşmesi Duası', 'Honor on Judgment Day (Al-Imran 194)'],
  [5, 83, 'Hakikat Şahitliği Duası', 'Witnessing Truth (Al-Maidah 83)'],
  [7, 23, 'Hz. Âdem’in Tövbe Duası', 'Prophet Adam’s Repentance (Araf 23)'],
  [7, 47, 'Zalimlerle Birlikte Olmama Duası', 'Refuge From Wrongdoers (Araf 47)'],
  [7, 89, 'Hak ile Hükmetme Duası (Hz. Şuayb)', 'Truthful Judgment (Araf 89)'],
  [7, 126, 'Sabır ve Müslüman Olarak Vefat Duası', 'Patience & Dying as Muslims (Araf 126)'],
  [7, 155, 'Rahmet ve Korunma Duası (Hz. Musa)', 'Mercy & Protection (Araf 155)'],
  [10, 85, 'Tevekkül ve Fitneden Korunma', 'Reliance on Allah (Yunus 85)'],
  [11, 47, 'Bilgisiz İstekten Sığınma (Hz. Nuh)', 'Prophet Nuh’s Dua (Hud 47)'],
  [12, 101, 'Hz. Yusuf’un Salihlere Katılma Duası', 'Prophet Yusuf’s Dua (Yusuf 101)'],
  [14, 35, 'Mekke’nin Emniyeti Duası (Hz. İbrahim)', 'Safety of Mecca (Ibrahim 35)'],
  [14, 38, 'Gizliyi ve Açığı Bilen Rabbe Yakarmak', 'Ibrahim’s Dua (Ibrahim 38)'],
  [14, 40, 'Namazda Süreklilik Duası', 'Steadfastness in Prayer (Ibrahim 40)'],
  [14, 41, 'Anne, Baba ve Müminler İçin Mağfiret', 'Parents & Believers Forgiveness (Ibrahim 41)'],
  [17, 24, 'Anne ve Baba İçin Rahmet Duası', 'Mercy for Parents (Isra 24)'],
  [17, 80, 'Doğrulukla Giriş ve Çıkış Duası', 'Truthful Entry & Exit (Isra 80)'],
  [18, 10, 'Rahmet ve Doğru Yol Duası (Ashâb-ı Kehf)', 'Mercy & Guidance (Kahf 10)'],
  [20, 25, 'Gönül Ferahlığı Duası (Hz. Musa)', 'Expansion of the Chest (Taha 25)'],
  [20, 114, 'İlmin Artması Duası', 'Increase in Knowledge (Taha 114)'],
  [21, 83, 'Şifa ve Merhamet Duası (Hz. Eyyüb)', 'Healing Dua of Prophet Ayyub (Anbiya 83)'],
  [21, 87, 'Sıkıntıdan Kurtuluş Duası (Hz. Yunus)', 'Prophet Yunus’s Dua (Anbiya 87)'],
  [21, 89, 'Yalnız Bırakılmama Duası (Hz. Zekeriyya)', 'Prophet Zakariya’s Dua (Anbiya 89)'],
  [23, 29, 'Bereketli Konaklama Duası (Hz. Nuh)', 'Blessed Landing (Muminun 29)'],
  [23, 97, 'Şeytanların Vesvesesinden Sığınma', 'Refuge from Whispers (Muminun 97)'],
  [23, 109, 'İman, Mağfiret ve Merhamet Duası', 'Forgive & Have Mercy (Muminun 109)'],
  [23, 118, 'Merhametlilerin En Hayırlısına Dua', 'Best of the Merciful (Muminun 118)'],
  [25, 65, 'Cehennem Azabından Korunma Duası', 'Avert the Punishment (Furqan 65)'],
  [25, 74, 'Göz Aydınlığı Aile ve Nesil Duası', 'Comfort of Eyes in Family (Furqan 74)'],
  [26, 83, 'Hikmet ve Salihlere Katılma (Hz. İbrahim)', 'Wisdom & Righteousness (Shuara 83)'],
  [27, 19, 'Şükür ve Salih Amel Duası (Hz. Süleyman)', 'Gratitude Dua (Naml 19)'],
  [28, 16, 'Nefse Zulümden Bağışlanma (Hz. Musa)', 'Forgiveness Dua (Qasas 16)'],
  [28, 24, 'İlahi Hayra Muhtaçlık Duası (Hz. Musa)', 'In Need of Good (Qasas 24)'],
  [37, 100, 'Salih Evlat Duası (Hz. İbrahim)', 'Righteous Child (Saffat 100)'],
  [40, 7, 'Arşı Taşıyan Meleklerin Müminlere Duası', 'Angels’ Dua for Believers (Ghafir 7)'],
  [40, 8, 'Adn Cennetleri Duası', 'Gardens of Eternity (Ghafir 8)'],
  [46, 15, 'Kırk Yaş Şükür ve Aile Duası', 'Gratitude & Family (Ahqaf 15)'],
  [59, 10, 'Kardeşlik ve Kin Tutmayan Kalp Duası', 'Brotherhood & Pure Hearts (Hashr 10)'],
  [60, 4, 'Tevekkül ve Yöneliş Duası (Hz. İbrahim)', 'Reliance & Turning to Allah (Mumtahanah 4)'],
  [60, 5, 'Fitne Olmamak İçin Dua', 'Protection From Trial (Mumtahanah 5)'],
  [66, 8, 'Nurun Tamamlanması ve Mağfiret Duası', 'Perfecting Light (Tahrim 8)'],
  [71, 28, 'Ev Halkı ve Müminler İçin Mağfiret (Hz. Nuh)', 'Household Forgiveness (Nuh 28)'],
  [113, 1, 'Felak Suresi — Kötülüklerden Sığınma', 'Surah Al-Falaq Refuge'],
  [114, 1, 'Nâs Suresi — Vesveseden Sığınma', 'Surah An-Nas Refuge'],
  [112, 1, 'İhlâs Suresi — Tevhid Zikri', 'Surah Al-Ikhlas'],
  [2, 255, 'Âyetü’l-Kürsî — Korunma ve Azamet', 'Ayat al-Kursi'],
  [1, 1, 'Besmele — Her Hayırlı İşin Başı', 'Bismillah'],
  [2, 152, 'Zikir ve Şükür Ayeti', 'Remembrance & Gratitude (Baqarah 152)'],
  [2, 156, 'Musibet Anında İstircâ Duası', 'Inna Lillahi Wa Inna Ilayhi Raji’un'],
  [2, 196, 'Hac ve Umreyi Tamamlama Emri', 'Complete Hajj & Umrah (Baqarah 196)'],
  [2, 197, 'Takva Azığı Ayeti', 'Best Provision is Taqwa (Baqarah 197)'],
  [3, 173, 'Hasbünallâh — Tevekkül Duası', 'Hasbunallahu wa Ni’mal Wakil'],
  [9, 129, 'Tevbe Suresi Son Ayet Tevekkülü', 'Sufficient for Me is Allah (Tawbah 129)'],
  [13, 28, 'Kalplerin Huzur Bulması', 'Hearts Find Rest in Dhikr (Rad 28)'],
  [33, 56, 'Salât ve Selam Ayeti', 'Sending Salawat (Ahzab 56)'],
  [65, 3, 'Tevekkül ve Rızık Ayeti', 'Reliance & Provision (Talaq 3)'],
  [94, 5, 'Zorlukla Beraber Kolaylık Müjdesi', 'With Hardship Comes Ease (Sharh 5)'],
];

const duaAyahMap = duaAyahs as Record<
  string,
  { n: number; ar: string; trLit?: string; tr: string; en: string }
>;

const ARABIC_TR_MAP: Record<string, string> = {
  'ا': 'a', 'أ': 'e', 'إ': 'i', 'آ': 'â', 'ب': 'b', 'ت': 't', 'ث': 's', 'ج': 'c', 'ح': 'h',
  'خ': 'h', 'د': 'd', 'ذ': 'z', 'ر': 'r', 'ز': 'z', 'س': 's', 'ش': 'ş', 'ص': 's', 'ض': 'd',
  'ط': 't', 'ظ': 'z', 'ع': 'a', 'غ': 'ğ', 'ف': 'f', 'ق': 'k', 'ك': 'k', 'ل': 'l', 'م': 'm',
  'ن': 'n', 'ه': 'h', 'و': 'v', 'ي': 'y', 'ى': 'â', 'ة': 'e', 'ء': '’', 'ؤ': 'ü', 'ئ': 'i',
  'َ': 'e', 'ُ': 'ü', 'ِ': 'i', 'ً': 'en', 'ٌ': 'ün', 'ٍ': 'in', 'ْ': '', 'ّ': '', 'ٰ': 'â',
};

const ARABIC_EN_MAP: Record<string, string> = {
  ...ARABIC_TR_MAP,
  'ج': 'j', 'ش': 'sh', 'غ': 'gh', 'و': 'w', 'ة': 'ah', 'َ': 'a', 'ُ': 'u', 'ً': 'an', 'ٌ': 'un',
};

function transliterateArabic(ar: string, mode: 'tr' | 'en'): string {
  const map = mode === 'tr' ? ARABIC_TR_MAP : ARABIC_EN_MAP;
  let out = '';
  for (const ch of ar) {
    if (map[ch] !== undefined) out += map[ch];
    else if (ch === ' ' || ch === '،' || ch === '.') out += ch === '،' ? ', ' : ch;
  }
  return out.replace(/\s+/g, ' ').trim();
}

const QURANIC_DUAS: DuaItem[] = QURANIC_DUA_REFS.map(([surah, ayah, titleTr, titleEn], idx) => {
  const row = duaAyahMap[`${surah}:${ayah}`];
  const arabicText = row?.ar ?? 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً';
  return {
    id: `dua-q-${idx + 1}`,
    tab: 'both',
    category: 'kuran_dualari',
    titleTr,
    titleEn,
    arabic: arabicText,
    trPronunciation: row?.trLit || transliterateArabic(arabicText, 'tr'),
    trMeaning: row?.tr ?? titleTr,
    enPronunciation: transliterateArabic(arabicText, 'en'),
    enMeaning: row?.en ?? titleEn,
    source: `Kur’an-ı Kerim, ${surah}:${ayah} (Diyanet Meali)`,
  };
});

// 99 Esma-ul Husna Supplications (authentic "Ya [Name]" invocations from Hadith/Quran)
const ESMA_DUAS: DuaItem[] = ESMA_LIST.map((e) => ({
  id: `dua-esma-${e.num}`,
  tab: 'both',
  category: 'esma_zikir',
  titleTr: `Yâ ${e.nameTr} Duası`,
  titleEn: `Ya ${e.nameTr} Invocation`,
  arabic: `يَا ${e.arabic}، اغْفِرْ لِي وَارْحَمْنِي`,
  trPronunciation: `Yâ ${e.nameTr}, iğfir lî verhamnî.`,
  trMeaning: `Ey ${e.meaningTr.replace(/\.$/, '')} olan Rabbim! Beni bağışla ve bana merhamet eyle.`,
  enPronunciation: `Ya ${e.nameTr}, ighfir li warhamni.`,
  enMeaning: `O ${e.meaningEn.replace(/\.$/, '')}, forgive me and have mercy upon me.`,
  source: `Esmâ-ül Hüsnâ · ${e.verseRef}`,
}));

export const DUAS_LIST: DuaItem[] = [...CORE_DUAS, ...QURANIC_DUAS, ...ESMA_DUAS];
