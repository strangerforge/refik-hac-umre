export interface DailyDuaItem {
  id: string;
  titleTr: string;
  titleEn: string;
  arabic: string;
  trPronunciation: string;
  trMeaning: string;
  enPronunciation: string;
  enMeaning: string;
  source: string;
}

export interface DailyAyahHadithItem {
  id: string;
  kind: 'ayet' | 'hadis';
  arabic: string;
  textTr: string;
  textEn: string;
  source: string;
}

export const DAILY_DUAS: DailyDuaItem[] = [
  {
    id: 'dd-1',
    titleTr: 'Telbiye Duası',
    titleEn: 'Talbiyah Supplication',
    arabic: 'لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ، لَبَّيْكَ لَا شَرِيكَ لَكَ لَبَّيْكَ، إِنَّ الْحَمْدَ وَالنِّعْمَةَ لَكَ وَالْمُلْكَ، لَا شَرِيكَ لَكَ',
    trPronunciation: 'Lebbeyk Allâhümme lebbeyk, lebbeyke lâ şerîke leke lebbeyk. İnnel-hamde ven-ni’mete leke vel-mülk, lâ şerîke lek.',
    trMeaning: 'Buyur Allah’ım, buyur! Buyur, senin hiçbir ortağın yoktur, buyur! Şüphesiz hamd, nimet ve mülk senindir. Senin ortağın yoktur.',
    enPronunciation: 'Labbayk Allahumma labbayk, labbayka la sharika laka labbayk. Innal-hamda wan-ni’mata laka wal-mulk, la sharika lak.',
    enMeaning: 'Here I am at Your service, O Allah. You have no partner. Truly all praise, grace, and sovereignty belong to You.',
    source: 'Buhârî, Hac, 26; Müslim, Hac, 19; Diyanet Hac İlmihali',
  },
  {
    id: 'dd-2',
    titleTr: 'Rükn-i Yemânî ile Hacerülesved Arası Duası',
    titleEn: 'Between Rukn al-Yamani & Hajar al-Aswad',
    arabic: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',
    trPronunciation: 'Rabbenâ âtinâ fid-dünyâ haseneten ve fil-âhireti haseneten ve kınâ azâben-nâr.',
    trMeaning: 'Rabbimiz! Bize dünyada da iyilik ver, ahirette de iyilik ver ve bizi ateş azabından koru.',
    enPronunciation: 'Rabbana atina fid-dunya hasanatan wa fil-akhirati hasanatan wa qina adhaban-nar.',
    enMeaning: 'Our Lord, grant us good in this world and good in the Hereafter, and protect us from the punishment of the Fire.',
    source: 'Bakara Suresi, 201; Ebû Dâvûd, Menâsik, 51',
  },
  {
    id: 'dd-3',
    titleTr: 'Af ve Afiyet Duası',
    titleEn: 'Supplication for Forgiveness & Wellbeing',
    arabic: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ',
    trPronunciation: 'Allâhümme innî es’elükel-afve vel-âfiyete fid-dünyâ vel-âhireh.',
    trMeaning: 'Allah’ım! Senden dünya ve ahirette af ve afiyet dilerim.',
    enPronunciation: 'Allahumma inni as’alukal-afwa wal-afiyata fid-dunya wal-akhirah.',
    enMeaning: 'O Allah, I ask You for pardon and wellbeing in this world and the Hereafter.',
    source: 'İbn Mâce, Duâ, 5; Diyanet Dualar Kitabı',
  },
  {
    id: 'dd-4',
    titleTr: 'Namazda Süreklilik Duası',
    titleEn: 'Steadfastness in Prayer',
    arabic: 'رَبِّ اجْعَلْنِي مُقِيمَ الصَّلَاةِ وَمِنْ ذُرِّيَّتِي رَبَّنَا وَتَقَبَّلْ دُعَاءِ',
    trPronunciation: 'Rabbic’alnî mukîmes-salâti ve min zürriyyetî, rabbenâ ve tekabbel duâ.',
    trMeaning: 'Ey Rabbim! Beni ve soyumdan gelecekleri namazı dosdoğru kılanlardan eyle; ey Rabbimiz, duamı kabul buyur.',
    enPronunciation: 'Rabbij’alni muqimas-salati wa min dhurriyyati, Rabbana wa taqabbal du’a.',
    enMeaning: 'My Lord, make me an establisher of prayer, and from my descendants. Our Lord, accept my supplication.',
    source: 'İbrâhîm Suresi, 40',
  },
  {
    id: 'dd-5',
    titleTr: 'Zemzem İçerken Okunacak Dua',
    titleEn: 'Supplication When Drinking Zamzam',
    arabic: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا وَرِزْقًا وَاسِعًا وَشِفَاءً مِنْ كُلِّ دَاءٍ',
    trPronunciation: 'Allâhümme innî es’elüke ilmen nâfian ve rızkan vâsian ve şifâen min külli dâin.',
    trMeaning: 'Allah’ım! Senden faydalı ilim, bol rızık ve her türlü dertten şifa dilerim.',
    enPronunciation: 'Allahumma inni as’aluka ilman nafi’an wa rizqan wasi’an wa shifa’an min kulli da’.',
    enMeaning: 'O Allah, I ask You for beneficial knowledge, abundant provision, and healing from every ailment.',
    source: 'Dârekutnî; Diyanet Hac ve Umre İlmihali',
  },
  {
    id: 'dd-6',
    titleTr: 'Kabul Olunmuş İbadet Duası',
    titleEn: 'Supplication for Accepted Worship',
    arabic: 'رَبَّنَا تَقَبَّلْ مِنَّا إِنَّكَ أَنْتَ السَّمِيعُ الْعَلِيمُ',
    trPronunciation: 'Rabbenâ tekabbel minnâ inneke entes-semîul-alîm.',
    trMeaning: 'Rabbimiz! Bizden kabul buyur; şüphesiz Sen hakkıyla işitensin, hakkıyla bilensin.',
    enPronunciation: 'Rabbana taqabbal minna innaka antas-Sami’ul-Alim.',
    enMeaning: 'Our Lord, accept this from us. Indeed, You are the Hearing, the Knowing.',
    source: 'Bakara Suresi, 127',
  },
  {
    id: 'dd-7',
    titleTr: 'Kâbe’yi İlk Görünce Okunacak Dua',
    titleEn: 'Upon First Seeing the Kaaba',
    arabic: 'اللَّهُمَّ زِدْ هَذَا الْبَيْتَ تَشْرِيفًا وَتَعْظِيمًا وَتَكْرِيمًا وَمَهَابَةً',
    trPronunciation: 'Allâhümme zid hâzel-beyte teşrîfen ve ta’zîmen ve tekrîmen ve mehâbeh.',
    trMeaning: 'Allah’ım! Bu Beyt’in şerefini, yüceliğini, keremini ve heybetini artır.',
    enPronunciation: 'Allahumma zid hadhal-bayta tashrifan wa ta’ziman wa takriman wa mahabah.',
    enMeaning: 'O Allah, increase this House in honor, greatness, nobility, and awe.',
    source: 'Beyhakî; Diyanet Hac ve Umre İlmihali',
  },
  {
    id: 'dd-8',
    titleTr: 'Bağışlanma ve Rahmet Duası',
    titleEn: 'Supplication for Mercy',
    arabic: 'رَبَّنَا ظَلَمْنَا أَنْفُسَنَا وَإِنْ لَمْ تَغْفِرْ لَنَا وَتَرْحَمْنَا لَنَكُونَنَّ مِنَ الْخَاسِرِينَ',
    trPronunciation: 'Rabbenâ zalemnâ enfüsenâ ve in lem tağfir lenâ ve terhamnâ lenekûnenne minel-hâsirîn.',
    trMeaning: 'Rabbimiz! Biz kendimize zulmettik. Eğer bizi bağışlamaz ve bize merhamet etmezsen, elbette ziyana uğrayanlardan oluruz.',
    enPronunciation: 'Rabbana zalamna anfusana wa in lam taghfir lana wa tarhamna lanakunanna minal-khasirin.',
    enMeaning: 'Our Lord, we have wronged ourselves, and if You do not forgive us and have mercy upon us, we will surely be among the losers.',
    source: 'A’râf Suresi, 23',
  },
];

export const DAILY_AYAH_HADITH: DailyAyahHadithItem[] = [
  {
    id: 'dah-1',
    kind: 'ayet',
    arabic: 'وَمَنْ يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ',
    textTr: 'Kim Allah’a tevekkül ederse, O kendisine yeter.',
    textEn: 'Whoever relies upon Allah — then He is sufficient for him.',
    source: 'Talâk Suresi, 3',
  },
  {
    id: 'dah-2',
    kind: 'hadis',
    arabic: 'يَسِّرُوا وَلَا تُعَسِّرُوا، وَبَشِّرُوا وَلَا تُنَفِّرُوا',
    textTr: 'Kolaylaştırınız, zorlaştırmayınız; müjdeleyiniz, nefret ettirmeyiniz.',
    textEn: 'Make things easy and do not make them difficult; give glad tidings and do not repel people.',
    source: 'Buhârî, İlim, 12; Müslim, Cihâd, 6',
  },
  {
    id: 'dah-3',
    kind: 'hadis',
    arabic: 'الْعُمْرَةُ إِلَى الْعُمْرَةِ كَفَّارَةٌ لِمَا بَيْنَهُمَا',
    textTr: 'Bir umre, diğer umreye kadar arada işlenen günahlara kefarettir.',
    textEn: 'An Umrah to the next Umrah is an expiation for whatever comes between them.',
    source: 'Buhârî, Umre, 1; Müslim, Hac, 437',
  },
  {
    id: 'dah-4',
    kind: 'ayet',
    arabic: 'وَأَتِمُّوا الْحَجَّ وَالْعُمْرَةَ لِلَّهِ',
    textTr: 'Haccı ve umreyi Allah için tam yapın.',
    textEn: 'And complete the Hajj and Umrah for Allah.',
    source: 'Bakara Suresi, 196',
  },
  {
    id: 'dah-5',
    kind: 'ayet',
    arabic: 'إِنَّ الصَّفَا وَالْمَرْوَةَ مِنْ شَعَائِرِ اللَّهِ',
    textTr: 'Şüphesiz Safâ ile Merve, Allah’ın nişanelerindendir.',
    textEn: 'Indeed, as-Safa and al-Marwah are among the symbols of Allah.',
    source: 'Bakara Suresi, 158',
  },
  {
    id: 'dah-6',
    kind: 'hadis',
    arabic: 'صَلَاةٌ فِي مَسْجِدِي هَذَا أَفْضَلُ مِنْ أَلْفِ صَلَاةٍ فِيمَا سِوَاهُ إِلَّا الْمَسْجِدَ الْحَرَامَ',
    textTr: 'Benim şu mescidimde kılınan bir namaz, Mescid-i Haram hariç diğer mescitlerde kılınan bin namazdan daha faziletlidir.',
    textEn: 'One prayer in my mosque is better than a thousand prayers elsewhere, except Masjid al-Haram.',
    source: 'Buhârî, Fadlü’s-Salât, 1; Müslim, Hac, 505',
  },
  {
    id: 'dah-7',
    kind: 'ayet',
    arabic: 'فَاذْكُرُونِي أَذْكُرْكُمْ وَاشْكُرُوا لِي وَلَا تَكْفُرُونِ',
    textTr: 'Öyleyse siz beni anın ki ben de sizi anayım; bana şükredin, nankörlük etmeyin.',
    textEn: 'So remember Me; I will remember you. And be grateful to Me and do not deny Me.',
    source: 'Bakara Suresi, 152',
  },
  {
    id: 'dah-8',
    kind: 'hadis',
    arabic: 'خَيْرُ الدُّعَاءِ دُعَاءُ يَوْمِ عَرَفَةَ',
    textTr: 'Duanın en hayırlısı Arefe günü yapılan duadır.',
    textEn: 'The best supplication is the supplication on the Day of Arafah.',
    source: 'Tirmizî, Deavât, 122',
  },
  {
    id: 'dah-9',
    kind: 'ayet',
    arabic: 'وَتَزَوَّدُوا فَإِنَّ خَيْرَ الزَّادِ التَّقْوَى',
    textTr: 'Azık edinin; şüphesiz azığın en hayırlısı takvadır.',
    textEn: 'And take provisions, but indeed, the best provision is fear of Allah (taqwa).',
    source: 'Bakara Suresi, 197',
  },
  {
    id: 'dah-10',
    kind: 'hadis',
    arabic: 'مَا بَيْنَ بَيْتِي وَمِنْبَرِي رَوْضَةٌ مِنْ رِيَاضِ الْجَنَّةِ',
    textTr: 'Evim ile minberim arası cennet bahçelerinden bir bahçedir.',
    textEn: 'Between my house and my pulpit is a garden from the gardens of Paradise.',
    source: 'Buhârî, Fadlü’s-Salât, 5; Müslim, Hac, 500',
  },
];

export function getDayOfYear(date = new Date()): number {
  const start = new Date(date.getFullYear(), 0, 0);
  const diff = date.getTime() - start.getTime();
  return Math.floor(diff / 86_400_000);
}

export function getDailyDua(dayIndex = getDayOfYear()): DailyDuaItem {
  const idx = ((dayIndex % DAILY_DUAS.length) + DAILY_DUAS.length) % DAILY_DUAS.length;
  return DAILY_DUAS[idx];
}

export function getDailyAyahHadith(dayIndex = getDayOfYear()): DailyAyahHadithItem {
  const idx =
    ((dayIndex % DAILY_AYAH_HADITH.length) + DAILY_AYAH_HADITH.length) % DAILY_AYAH_HADITH.length;
  return DAILY_AYAH_HADITH[idx];
}
