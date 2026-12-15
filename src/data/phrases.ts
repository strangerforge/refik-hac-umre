export interface PhraseCard {
  id: string;
  category: 'taksi' | 'otel' | 'eczane' | 'market' | 'harem' | 'acil';
  tr: string;
  en: string;
  arabic: string;
  pronunciationTr: string;
}

export const PHRASE_CARDS: PhraseCard[] = [
  // Taksi
  { id: 'ph-1', category: 'taksi', tr: 'Beni bu otele götürür müsünüz?', en: 'Please take me to this hotel.', arabic: 'لو سمحت، خذني إلى هذا الفندق', pronunciationTr: 'Lev semaht, huznî ilâ hâzel-funduk.' },
  { id: 'ph-2', category: 'taksi', tr: 'Mescid-i Haram’a ne kadar?', en: 'How much to Masjid al-Haram?', arabic: 'بكم إلى المسجد الحرام؟', pronunciationTr: 'Bikem ilel-Mescidil-Harâm?' },
  { id: 'ph-3', category: 'taksi', tr: 'Mescid-i Nebevî’ye gitmek istiyorum.', en: 'I want to go to Masjid al-Nabawi.', arabic: 'أريد الذهاب إلى المسجد النبوي', pronunciationTr: 'Ürîdüz-zehâb ilel-Mescidin-Nebevî.' },
  { id: 'ph-4', category: 'taksi', tr: 'Ten’îm (Hz. Âişe) Mescidine gidiş-dönüş ne kadar?', en: 'How much round-trip to Masjid Aisha?', arabic: 'بكم ذهاب وعودة إلى مسجد عائشة بالتنعيم؟', pronunciationTr: 'Bikem zehâb ve avde ilâ Mescidi Âişe bit-Ten’îm?' },
  { id: 'ph-5', category: 'taksi', tr: 'Lütfen burada durun.', en: 'Please stop here.', arabic: 'قف هنا لو سمحت', pronunciationTr: 'Kıf hünâ lev semaht.' },
  // Otel
  { id: 'ph-6', category: 'otel', tr: 'Rezervasyonum var, adım ...', en: 'I have a reservation, my name is...', arabic: 'لدي حجز، اسمي ...', pronunciationTr: 'Ledeyye hacz, ismî ...' },
  { id: 'ph-7', category: 'otel', tr: 'Odamın kartı çalışmıyor.', en: 'My room key card does not work.', arabic: 'بطاقة غرفتي لا تعمل', pronunciationTr: 'Bıtâkatü ğurfetî lâ ta’mel.' },
  { id: 'ph-8', category: 'otel', tr: 'Klima çok soğuk / çalışmıyor.', en: 'The AC is too cold / not working.', arabic: 'المكيف بارد جداً / لا يعمل', pronunciationTr: 'El-mükeyyif bârid cidden / lâ ya’mel.' },
  { id: 'ph-9', category: 'otel', tr: 'Temiz havlu ve su rica edebilir miyim?', en: 'Could I have clean towels and water?', arabic: 'هل يمكنني الحصول على مناشف نظيفة وماء؟', pronunciationTr: 'Hel yümkinünî menâşif nazîfe ve mâ’?' },
  // Eczane / Sağlık
  { id: 'ph-10', category: 'eczane', tr: 'En yakın eczane nerede?', en: 'Where is the nearest pharmacy?', arabic: 'أين أقرب صيدلية؟', pronunciationTr: 'Eyne akrab saydeliyye?' },
  { id: 'ph-11', category: 'eczane', tr: 'Ağrı kesici / ateş düşürücü lazım.', en: 'I need a painkiller / fever reducer.', arabic: 'أحتاج إلى مسكن للألم وخافض للحرارة', pronunciationTr: 'Ahtâcü ilâ müsekkin lil-elem ve hâfıd lil-harâra.' },
  { id: 'ph-12', category: 'eczane', tr: 'Boğaz ağrısı ve öksürük ilacı istiyorum.', en: 'I need medicine for sore throat & cough.', arabic: 'أريد دواء لالتهاب الحلق والسعال', pronunciationTr: 'Ürîdü devâen li-iltihâbil-halk ves-suâl.' },
  { id: 'ph-13', category: 'eczane', tr: 'Kokusuz krem / vazelin var mı?', en: 'Do you have fragrance-free cream?', arabic: 'هل يوجد كريم بدون عطر؟', pronunciationTr: 'Hel yûcedü kerîm bidûni ıtr?' },
  // Market / Alışveriş
  { id: 'ph-14', category: 'market', tr: 'Bu kaç riyal?', en: 'How many Riyals is this?', arabic: 'بكم هذا؟', pronunciationTr: 'Bikem hâzâ?' },
  { id: 'ph-15', category: 'market', tr: 'Biraz indirim yapabilir misiniz?', en: 'Can you give a small discount?', arabic: 'هل يمكن عمل خصم بسيط؟', pronunciationTr: 'Hel yümkin amel hasm basît?' },
  { id: 'ph-16', category: 'market', tr: 'Kartla ödeyebilir miyim?', en: 'Can I pay by card?', arabic: 'هل يمكنني الدفع بالبطاقة؟', pronunciationTr: 'Hel yümkinünid-def’u bil-bıtâka?' },
  { id: 'ph-17', category: 'market', tr: 'Acve hurması / Medine hurması istiyorum.', en: 'I would like Ajwa dates.', arabic: 'أريد تمر عجوة المدينة', pronunciationTr: 'Ürîdü temr Acvetil-Medîne.' },
  // Harem İçi
  { id: 'ph-18', category: 'harem', tr: 'Kadınlar abdesthanesi ve tuvaleti nerede?', en: 'Where is the women’s restroom & wudu?', arabic: 'أين دورات المياه والوضوء للنساء؟', pronunciationTr: 'Eyne devrâtül-miyâh vel-vudû’ lin-nisâ?’' },
  { id: 'ph-19', category: 'harem', tr: 'Tekerlekli sandalye nereden kiralayabilirim?', en: 'Where can I get a wheelchair?', arabic: 'أين أجد كرسي متحرك؟', pronunciationTr: 'Eyne ecidü kürsî müteharrik?' },
  { id: 'ph-20', category: 'harem', tr: 'Safâ ve Merve girişi ne tarafta?', en: 'Which way to Safa and Marwa?', arabic: 'من أين الدخول إلى الصفا والمروة؟', pronunciationTr: 'Min eyned-duhûl iles-Safâ vel-Merve?' },
  // Acil Durum
  { id: 'ph-21', category: 'acil', tr: 'Kayboldum, otelimi bulamıyorum, lütfen yardım edin.', en: 'I am lost and cannot find my hotel, please help.', arabic: 'أنا تائه ولا أجد فندقي، ساعدني من فضلك', pronunciationTr: 'Ene tâih ve lâ ecidü fundukî, sâidnî min fadlik.' },
  { id: 'ph-22', category: 'acil', tr: 'Lütfen ambulans / doktor çağırın.', en: 'Please call an ambulance / doctor.', arabic: 'الرجاء الاتصال بالإسعاف أو الطبيب', pronunciationTr: 'Er-racâ el-ittisâl bil-is’âf evit-tabîb.' },
  { id: 'ph-23', category: 'acil', tr: 'Türkçe bilen görevli var mı?', en: 'Is there staff who speaks Turkish?', arabic: 'هل يوجد موظف يتحدث التركية؟', pronunciationTr: 'Hel yûcedü muvazzaf yetehaddesüt-Türkiyye?' },
  { id: 'ph-24', category: 'acil', tr: 'Pasaportumu / eşyamı kaybettim.', en: 'I lost my passport / belongings.', arabic: 'فقدت جواز سفري / أغراضي', pronunciationTr: 'Fekadtü cevâze seferî / ağrâdî.' },
];
