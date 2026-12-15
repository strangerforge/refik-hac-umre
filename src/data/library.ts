import type { Madhhab } from '../types/app';

export interface IlmihalChapter {
  id: string;
  num: number;
  titleTr: string;
  titleEn: string;
  summaryTr: string;
  summaryEn: string;
  sections: Array<{ headingTr: string; bodyTr: string; headingEn: string; bodyEn: string }>;
  source: string;
}

export interface FaqItem {
  id: string;
  category: 'ihram' | 'tavaf' | 'say' | 'kadin' | 'yolculuk';
  qTr: string;
  aTr: string;
  qEn: string;
  aEn: string;
  source: string;
}

export interface IhramIncident {
  id: string;
  titleTr: string;
  titleEn: string;
  severity: 'none' | 'sadaka' | 'dem' | 'bedene';
  byMadhhab: Record<Madhhab, { penaltyTr: string; penaltyEn: string }>;
  explanationTr: string;
  explanationEn: string;
  source: string;
}

export interface KurbanRule {
  id: string;
  titleTr: string;
  titleEn: string;
  bodyTr: string;
  bodyEn: string;
  source: string;
}

export interface MikatPoint {
  id: string;
  nameTr: string;
  nameEn: string;
  regionTr: string;
  regionEn: string;
  distanceKm: number;
  lat: number;
  lng: number;
  noteTr: string;
  noteEn: string;
}

export interface GlossaryTerm {
  term: string;
  meaningTr: string;
  meaningEn: string;
}

export interface PostUmrahSection {
  id: string;
  titleTr: string;
  titleEn: string;
  pointsTr: string[];
  pointsEn: string[];
  source: string;
}

export const ILMIHAL_CHAPTERS: IlmihalChapter[] = [
  {
    id: 'ilm-1', num: 1, titleTr: 'Hac ve Umrenin Mahiyeti ve Şartları', titleEn: 'Nature & Conditions of Hajj and Umrah',
    summaryTr: 'Hac ve umrenin farz/sünnet oluşu, yükümlülük ve eda şartları.',
    summaryEn: 'Obligation, virtues, and prerequisites of Hajj and Umrah.',
    sections: [
      {
        headingTr: 'Umrenin Hükmü',
        bodyTr: 'Hanefî ve Malikî mezheplerine göre ömürde bir kez umre yapmak müekked sünnet; Şafiî ve Hanbelî mezheplerine göre gücü yetenler için farzdır. Yılın her günü (Hanefî’de Arefe ve bayram günleri hariç) yapılabilir.',
        headingEn: 'Ruling of Umrah',
        bodyEn: 'Emphasized Sunnah once in a lifetime in Hanafi/Maliki; obligatory once for the able in Shafi’i/Hanbali.',
      },
      {
        headingTr: 'Haccın Farzları',
        bodyTr: 'Hanefî mezhebine göre haccın farzı üçtür: İhrama girmek (şart), Arafat vakfesi (rükün) ve Ziyaret Tavafı (rükün). Şafiî’de sa’y ve tıraş da rükünler arasındadır.',
        headingEn: 'Pillars of Hajj',
        bodyEn: 'Ihram, standing at Arafat, and Tawaf al-Ifadah (plus Sa’y and trimming in Shafi’i).',
      },
    ],
    source: 'Diyanet İşleri Başkanlığı Hac ve Umre İlmihali',
  },
  {
    id: 'ilm-2', num: 2, titleTr: 'İhram ve Mikat Hükümleri', titleEn: 'Ihram & Miqat Rulings',
    summaryTr: 'İhramın tanımı, niyet, telbiye, yasaklar ve mikat sınırları.',
    summaryEn: 'Definition of Ihram, intention, Talbiyah, prohibitions, and Miqat boundaries.',
    sections: [
      {
        headingTr: 'Mikatı İhramsız Geçmek',
        bodyTr: 'Hac veya umre niyetiyle gelen kişinin mikat sınırını ihramsız geçmesi caiz değildir; geçerse geri dönüp mikattan ihrama girmezse ceza (dem) gerekir.',
        headingEn: 'Crossing Miqat Without Ihram',
        bodyEn: 'Crossing Miqat without Ihram requires returning or offering a compensatory sacrifice (dam).',
      },
      {
        headingTr: 'İhram Yasaklarının Özeti',
        bodyTr: 'Güzel koku sürmek, saç-sakal-tırnak kesmek, erkekler için dikişli giysi ve baş/topuk örtmek, yüzü örtmek, avlanmak, Harem bitkisini koparmak ve eşler arası cinsel ilişki yasaktır.',
        headingEn: 'Summary of Prohibitions',
        bodyEn: 'No perfume, hair/nail cutting, stitched clothes/head covering for men, face veil/gloves for women, hunting, or marital relations.',
      },
    ],
    source: 'Diyanet Hac ve Umre İlmihali; DİYK Kararları',
  },
  {
    id: 'ilm-3', num: 3, titleTr: 'Tavaf Fıkhı ve Çeşitleri', titleEn: 'Tawaf Jurisprudence & Types',
    summaryTr: 'Tavafın geçerlilik şartları, vacipleri, çeşitleri ve abdest bozulması.',
    summaryEn: 'Validity conditions, obligations, types of Tawaf, and breaking wudu.',
    sections: [
      {
        headingTr: 'Tavafın Geçerlilik Şartları',
        bodyTr: 'Niyet etmek, vakti içinde yapmak, Mescid-i Haram içinde Kâbe’nin etrafında (Hatîm dışından) dönmek ve Hanefî’de en az 4 şavt, diğer mezheplerde 7 şavt tamamlamak.',
        headingEn: 'Conditions of Tawaf',
        bodyEn: 'Intention, walking around the Kaaba outside Hatim, and completing 7 circuits.',
      },
      {
        headingTr: 'Tavaf Çeşitleri',
        bodyTr: 'Umre Tavafı, Kudüm Tavafı, Ziyaret (İfâda) Tavafı, Veda (Sader) Tavafı, Nafile Tavaf, Nezir Tavafı ve Tahiyyetü’l-Mescid Tavafı.',
        headingEn: 'Types of Tawaf',
        bodyEn: 'Umrah, Qudum, Ifadah, Wada, Nafl, and Vow Tawaf.',
      },
    ],
    source: 'Diyanet Hac ve Umre İlmihali',
  },
  {
    id: 'ilm-4', num: 4, titleTr: 'Sa’y Hükümleri', titleEn: 'Sa’y Rulings',
    summaryTr: 'Safâ–Merve yürüyüşünün şartları, sünnetleri ve mazeret durumları.',
    summaryEn: 'Rules, Sunnahs, and exceptions for walking between Safa and Marwa.',
    sections: [
      {
        headingTr: 'Sa’yın Geçerlilik Şartları',
        bodyTr: 'Geçerli bir tavaftan sonra yapılması, Safâ’dan başlayıp Merve’de bitmesi ve 7 şavt olması gerekir. Yürüyemeyenler tekerlekli sandalye/elektrikli araçla sa’y yapabilir.',
        headingEn: 'Conditions of Sa’y',
        bodyEn: 'Must follow a valid Tawaf, begin at Safa, end at Marwa (7 laps); wheelchairs are fully permitted.',
      },
    ],
    source: 'Diyanet Hac ve Umre İlmihali',
  },
  {
    id: 'ilm-5', num: 5, titleTr: 'Kadınlara Özel Hac ve Umre Hükümleri', titleEn: 'Women-Specific Hajj & Umrah Rulings',
    summaryTr: 'Kadınların ihram kıyafeti, özel hâl durumu ve mazeret kolaylıkları.',
    summaryEn: 'Women’s Ihram dress, menstruation rules, and fiqh concessions.',
    sections: [
      {
        headingTr: 'Özel Hâlde Yapılabilen ve Yapılamayan İbadetler',
        bodyTr: 'Özel hâldeki kadın ihrama girer, telbiye, zikir, dua yapar, Arafat ve Müzdelife vakfelerine katılır, şeytan taşlar. Sadece Kâbe tavafını ve namazı temizleninceye kadar erteler.',
        headingEn: 'Permitted & Postponed Acts',
        bodyEn: 'All rites including Ihram, Arafat, Muzdalifah, and Jamarat are valid; only Tawaf and Salah wait for purity.',
      },
    ],
    source: 'Din İşleri Yüksek Kurulu Fetvaları',
  },
  {
    id: 'ilm-6', num: 6, titleTr: 'Cezalar (Cinayetler) ve Telafi', titleEn: 'Penalties & Expiations',
    summaryTr: 'Sadaka, dem (küçükbaş), bedene (büyükbaş) gerektiren durumlar.',
    summaryEn: 'When charity (sadaqah), dam (sheep/goat), or badanah (camel/cow) applies.',
    sections: [
      {
        headingTr: 'Ceza Dereceleri',
        bodyTr: 'Hafif ihlallerde fıtır sadakası; bir vacibin terkinde veya tam gün/uzuv ihram ihlalinde Harem bölgesinde kesilmek üzere dem (bir koyun/keçi); Arafat vakfesinden önce eşle ilişkide bedene ve haccın kazası gerekir.',
        headingEn: 'Penalty Tiers',
        bodyEn: 'Minor slips require sadaqah; omitted wajib or full ihram violation requires dam in the Haram area.',
      },
    ],
    source: 'Diyanet Hac ve Umre İlmihali',
  },
  {
    id: 'ilm-7', num: 7, titleTr: 'Medine-i Münevvere Ziyaret Adabı', titleEn: 'Medina Visit Etiquette',
    summaryTr: 'Mescid-i Nebevî, Ravza, selamlama ve Medine’nin faziletleri.',
    summaryEn: 'Virtues and etiquette of Masjid al-Nabawi and Rawdah.',
    sections: [
      {
        headingTr: 'Mescid-i Nebevî’de Namazın Fazileti',
        bodyTr: 'Mescid-i Nebevî’de kılınan bir namaz diğer mescitlerde (Mescid-i Haram hariç) kılınan bin namazdan daha hayırlıdır. Medine ziyareti hac ve umrenin şartı olmasa da en faziletli ziyaretlerdendir.',
        headingEn: 'Reward of Prayer in Medina',
        bodyEn: 'One prayer in Masjid al-Nabawi surpasses 1,000 prayers elsewhere (except Masjid al-Haram).',
      },
    ],
    source: 'Buhârî, Fadlü’s-Salât, 1; Diyanet Medine Rehberi',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  { id: 'faq-1', category: 'tavaf', qTr: 'Tavafta abdestim bozulursa ne yapmalıyım?', aTr: 'Tavafı hemen yarıda bırakıp abdest alırsınız. Hanefî mezhebinde 4 şavtı tamamlamadan bozulduysa baştan başlamak efdaldir, kalınan şavttan devam etmek de caizdir. Şafiî’de kaldığınız yerden devam edebilirsiniz.', qEn: 'What if my wudu breaks during Tawaf?', aEn: 'Pause immediately, renew wudu, and resume from the circuit where you stopped (restarting is recommended in Hanafi if before lap 4).', source: 'Din İşleri Yüksek Kurulu' },
  { id: 'faq-2', category: 'ihram', qTr: 'Telbiye ne zaman kesilir?', aTr: 'Umrede tavaf için Hacerülesved’i selamlamaya (istilâm) başlarken telbiye kesilir. Hacda ise bayramın 1. günü Akabe Cemresine ilk taşı atınca telbiye biter.', qEn: 'When do I stop reciting Talbiyah?', aEn: 'In Umrah, stop when starting Tawaf at Hajar al-Aswad; in Hajj, stop upon throwing the first pebble on 10 Dhul-Hijjah.', source: 'Diyanet Hac İlmihali' },
  { id: 'faq-3', category: 'kadin', qTr: 'Kadın âdetli iken tavaf yapabilir mi?', aTr: 'Hayır, âdetli kadın tavaf yapamaz; temizlenip gusül aldıktan sonra tavafını yapar. Zorunlu dönüş/uçak gibi istisnai durumlarda Din İşleri Yüksek Kurulu’nun fetvasına ve kafile hocasına danışılır.', qEn: 'Can a woman perform Tawaf during menstruation?', aEn: 'No; Tawaf is postponed until purified and after ghusl. Consult a scholar for exceptional travel constraints.', source: 'Din İşleri Yüksek Kurulu' },
  { id: 'faq-4', category: 'ihram', qTr: 'İhramda kokusuz sabun veya ıslak mendil kullanılır mı?', aTr: 'Parfümsüz, tamamen kokusuz sabun ve kokusuz ıslak mendil kullanmak caizdir. Kokulu sabun veya parfümlü ürün kullanmak yasaktır.', qEn: 'Are unscented soap or wipes allowed in Ihram?', aEn: 'Yes, completely fragrance-free soap and wipes are permissible; scented products are prohibited.', source: 'Din İşleri Yüksek Kurulu' },
  { id: 'faq-5', category: 'ihram', qTr: 'İhramda kemer, saat, gözlük ve para çantası takılır mı?', aTr: 'Evet; bel kemeri, kol saati, gözlük, yüzük, telefon ve boyuna asılan küçük çanta kullanmak caizdir.', qEn: 'Are belts, watches, glasses, and pouches allowed in Ihram?', aEn: 'Yes; belts, watches, glasses, and small pouches are fully permitted.', source: 'Diyanet Hac ve Umre İlmihali' },
  { id: 'faq-6', category: 'ihram', qTr: 'Erkekler ihramda dikişsiz ama kapalı terlik veya ayakkabı giyebilir mi?', aTr: 'Erkeklerin ayaklarının üst (tarak) kısmı ve topukları açık olan terlik/sandalet giymesi gerekir; çorap ve kapalı ayakkabı giyilmez.', qEn: 'What footwear can men wear in Ihram?', aEn: 'Men wear open sandals leaving the top of the foot and ankles/heels uncovered; no socks or closed shoes.', source: 'Diyanet Hac İlmihali' },
  { id: 'faq-7', category: 'tavaf', qTr: 'Tavaf sırasında farz namaz için kamet getirilirse ne yapılır?', aTr: 'Tavaf hemen bırakılır, cemaatle farz namaz kılınır. Namaz bitince kaldığınız şavttan (tercihen o şavtın başından) devam edilip 7 şavt tamamlanır.', qEn: 'What if congregational Salah starts during Tawaf?', aEn: 'Pause Tawaf, pray with the congregation, then resume from the circuit you were on.', source: 'Diyanet Hac ve Umre İlmihali' },
  { id: 'faq-8', category: 'tavaf', qTr: 'Tavaf şavt sayısını karıştırdım, ne yapmalıyım?', aTr: 'Şüphe edildiğinde az olan sayı esas alınır (örneğin 5 mi 6 mı tereddüt edilirse 5 kabul edilir) ve ona göre 7’ye tamamlanır.', qEn: 'What if I lose track of my Tawaf lap count?', aEn: 'Base your count on the lower certain number (e.g., if unsure between 5 and 6, count 5) and complete to 7.', source: 'Diyanet Hac ve Umre İlmihali' },
  { id: 'faq-9', category: 'say', qTr: 'Sa’y yaparken abdest bozulursa sa’y geçerli olur mu?', aTr: 'Evet, sa’y için abdest sünnettir; bozulsa da sa’y geçerlidir. Ancak mümkünse abdestli yapmak daha faziletlidir.', qEn: 'Is Sa’y valid if wudu breaks?', aEn: 'Yes, wudu is Sunnah for Sa’y, so Sa’y remains valid.', source: 'Diyanet Hac ve Umre İlmihali' },
  { id: 'faq-10', category: 'say', qTr: 'Tekerlekli sandalye veya elektrikli araçla tavaf ve sa’y yapılır mı?', aTr: 'Yürümekte zorlanan, yaşlı veya hasta kimseler tekerlekli sandalye ya da elektrikli araçla tavaf ve sa’y yapabilir; ibadetleri tamamen geçerlidir.', qEn: 'Can Tawaf and Sa’y be done using a wheelchair or scooter?', aEn: 'Yes, for those with difficulty walking, wheelchair or scooter Tawaf and Sa’y are completely valid.', source: 'Din İşleri Yüksek Kurulu' },
  { id: 'faq-11', category: 'ihram', qTr: 'Uçakla Cidde’ye giderken ihrama nerede girilir?', aTr: 'Uçak mikat sınırını geçmeden önce (genellikle havaalanında veya uçakta pilot anonsundan önce) niyet edilip telbiye getirilerek ihrama girilir.', qEn: 'Where do I enter Ihram when flying to Jeddah?', aEn: 'Enter Ihram before the plane crosses the Miqat boundary (at the departure airport or onboard before the Miqat announcement).', source: 'Diyanet Hac ve Umre İlmihali' },
  { id: 'faq-12', category: 'ihram', qTr: 'Mekke’de 2. bir nafile umre yapmak için nereden ihrama girilir?', aTr: 'Mekke’de bulunan kişi yeni bir umre yapmak isterse Harem sınırının dışındaki Hil bölgesine, örneğin Ten’îm (Hz. Âişe Mescidi) veya Cirâne’ye çıkıp orada ihrama girer.', qEn: 'Where do I enter Ihram for an extra Umrah while in Mecca?', aEn: 'Go just outside the Haram boundary to the Hil area, such as Masjid Aisha (Tan’im) or Ji’ranah.', source: 'Diyanet Hac ve Umre İlmihali' },
  { id: 'faq-13', category: 'ihram', qTr: 'İhramlı iken başımı güneşten korumak için şemsiye kullanabilir miyim?', aTr: 'Evet, başa doğrudan temas etmeden şemsiye tutmak veya gölgelik altında yürümek tüm mezheplerde caizdir.', qEn: 'Can I use an umbrella in Ihram?', aEn: 'Yes, holding an umbrella without it touching the head is completely permissible.', source: 'Din İşleri Yüksek Kurulu' },
  { id: 'faq-14', category: 'ihram', qTr: 'Saç tıraşını unutup normal kıyafet giydim, ne yapmalıyım?', aTr: 'Hemen ihrama dönüp tıraş olunur. Unutarak kısa süre dikişli giyildiyse sadaka, bir tam gün/gece giyildiyse Hanefî’de dem gerekir.', qEn: 'What if I forgot to cut my hair and put on regular clothes?', aEn: 'Cut your hair immediately; brief accidental wear incurs charity, while a full day requires dam in Hanafi.', source: 'Din İşleri Yüksek Kurulu' },
  { id: 'faq-15', category: 'kadin', qTr: 'Kadınlar ihramda çorap ve ayakkabı giyebilir mi?', aTr: 'Evet, kadınlar ihramda normal tesettür kıyafetlerini, çorap ve ayakkabılarını giyebilirler.', qEn: 'Can women wear socks and shoes in Ihram?', aEn: 'Yes, women wear regular modest clothing including socks and shoes.', source: 'Diyanet Hac ve Umre İlmihali' },
  { id: 'faq-16', category: 'kadin', qTr: 'Kadınlar ihramdan çıkarken saçını kim kesebilir?', aTr: 'Kadın kendi saçının ucundan kesebileceği gibi başka bir hanım veya mahremi de kesebilir.', qEn: 'Who can trim a woman’s hair to exit Ihram?', aEn: 'She may trim it herself, or another woman or her mahram may trim a fingertip length.', source: 'Din İşleri Yüksek Kurulu' },
  { id: 'faq-17', category: 'tavaf', qTr: 'Tavaf sırasında Kâbe’ye veya Hacerülesved’e dokunmak şart mıdır?', aTr: 'Hayır, şart değildir. Kalabalıkta kimseye eziyet etmeden uzaktan el kaldırıp "Bismillâhi Allâhü ekber" diyerek istilâm yapmak sünnete en uygun olanıdır.', qEn: 'Do I have to touch the Kaaba or Hajar al-Aswad?', aEn: 'No; gesturing from afar without pushing anyone is the best Sunnah practice in crowds.', source: 'Diyanet Hac ve Umre İlmihali' },
  { id: 'faq-18', category: 'yolculuk', qTr: 'Ravza-i Mutahhara ziyareti için Nusuk randevusu şart mı?', aTr: 'Evet, Ravza-i Mutahhara’ya giriş için resmi Nusuk uygulamasından önceden ücretsiz randevu (QR kod) alınması gerekmektedir.', qEn: 'Is a Nusuk permit required for Rawdah?', aEn: 'Yes, a free appointment QR code via the official Nusuk app is required.', source: 'Diyanet Umre Rehberi' },
  { id: 'faq-19', category: 'yolculuk', qTr: 'Başkası adına (vefat etmiş veya hasta yakını için) nafile umre veya tavaf yapılır mı?', aTr: 'Evet, kişi kendi umresini yaptıktan sonra sevabını vefat etmiş veya hayattaki yakınlarına bağışlamak üzere nafile tavaf veya umre yapabilir.', qEn: 'Can I perform Umrah or Tawaf on behalf of someone else?', aEn: 'Yes, after completing your own Umrah, you may perform Umrah or Tawaf dedicating its reward to loved ones.', source: 'Din İşleri Yüksek Kurulu' },
  { id: 'faq-20', category: 'ihram', qTr: 'İhramlı iken kaşınırken veya abdest alırken kendiliğinden saç dökülürse ceza gerekir mi?', aTr: 'Kasıt olmadan kendiliğinden dökülen birkaç tel saç için ceza gerekmez; ancak kasıtlı olarak koparmak yasaktır.', qEn: 'Does hair falling out naturally during wudu incur a penalty?', aEn: 'No penalty applies for hair falling out unintentionally without pulling.', source: 'Din İşleri Yüksek Kurulu' },
  { id: 'faq-21', category: 'yolculuk', qTr: 'Kaybolursam ne yapmalıyım?', aTr: 'Panik yapmayın; Refik’teki SOS/Kayboldum ekranından konumunuzu yakınıza gönderin, 3 dilli acil kimlik kartınızı görevlilere gösterin veya 911 / Diyanet hattını arayın.', qEn: 'What should I do if I get lost?', aEn: 'Stay calm; open the SOS/Lost screen in Refik to share your GPS, show the 3-language ID card to staff, or dial 911.', source: 'Refik Saha Rehberi' },
];

export const IHRAM_INCIDENTS: IhramIncident[] = [
  {
    id: 'inc-soap', titleTr: 'Yanlışlıkla kokulu sabun / şampuan kullandım', titleEn: 'Accidentally used scented soap / shampoo', severity: 'sadaka',
    byMadhhab: {
      hanefi: { penaltyTr: 'Az miktarsa fıtır sadakası; tüm bedene/başa yoğun sürüldüyse dem (koyun) gerekir.', penaltyEn: 'Sadaqah if minor; dam if applied heavily to a full limb/body.' },
      safii: { penaltyTr: 'Unutarak veya bilmeyerek olduysa ceza gerekmez; hemen yıkanır.', penaltyEn: 'No penalty if done out of forgetfulness; wash it off immediately.' },
      maliki: { penaltyTr: 'Hemen yıkanır; kasıtlı veya yoğun koku kaldıysa fidye gerekir.', penaltyEn: 'Wash off immediately; fidyah applies if intentional.' },
      hanbeli: { penaltyTr: 'Unutarak olduysa ceza gerekmez; kasıtlıysa fidye gerekir.', penaltyEn: 'No penalty if forgetful; fidyah if deliberate.' },
    },
    explanationTr: 'Fark edilir edilmez bol suyla yıkanmalı ve kokusuz ürün kullanılmalıdır.',
    explanationEn: 'Rinse immediately with plain water and switch to fragrance-free soap.',
    source: 'Diyanet Hac İlmihali; DİYK',
  },
  {
    id: 'inc-perfume', titleTr: 'Parfüm veya esans sürdüm', titleEn: 'Applied perfume or cologne', severity: 'dem',
    byMadhhab: {
      hanefi: { penaltyTr: 'Tam bir uzva sürüldüyse dem (kurban); küçük bir yere sürüldüyse sadaka gerekir.', penaltyEn: 'Dam for a full limb; sadaqah for a small spot.' },
      safii: { penaltyTr: 'Kasıtlıysa fidye (kurban veya 3 gün oruç veya 6 fakiri doyurma); unutarak olduysa ceza yok.', penaltyEn: 'Fidyah if intentional; none if forgetful.' },
      maliki: { penaltyTr: 'Fidye gerekir (kurban, 3 gün oruç veya 6 fakire sadaka).', penaltyEn: 'Fidyah applies.' },
      hanbeli: { penaltyTr: 'Kasıtlıysa fidye; unutarak olduysa ceza gerekmez.', penaltyEn: 'Fidyah if intentional; none if forgetful.' },
    },
    explanationTr: 'İhram kıyafetine bulaştıysa hemen yıkanmalıdır.',
    explanationEn: 'Wash any perfume off the Ihram cloth immediately.',
    source: 'Diyanet Hac ve Umre İlmihali',
  },
  {
    id: 'inc-hair-natural', titleTr: 'Abdest alırken veya tararken kendiliğinden saçım döküldü', titleEn: 'Hair fell out naturally during wudu', severity: 'none',
    byMadhhab: {
      hanefi: { penaltyTr: 'Kasıt olmadan kendiliğinden dökülen 1–2 tel için ceza gerekmez; 3’ten fazla kasıtlı koparılırsa sadaka gerekir.', penaltyEn: 'No penalty for natural hair fall.' },
      safii: { penaltyTr: 'Kasıtlı çekilmediyse hiçbir ceza gerekmez.', penaltyEn: 'No penalty.' },
      maliki: { penaltyTr: 'Kendiliğinden düşen saç için ceza gerekmez.', penaltyEn: 'No penalty.' },
      hanbeli: { penaltyTr: 'Kendiliğinden düşen saç için ceza gerekmez.', penaltyEn: 'No penalty.' },
    },
    explanationTr: 'İhramlıyken başı nazikçe yıkamak yeterlidir.',
    explanationEn: 'Wash gently without pulling hair.',
    source: 'Din İşleri Yüksek Kurulu',
  },
  {
    id: 'inc-hair-cut', titleTr: 'Kasıtlı saç, sakal veya bıyık kestim', titleEn: 'Intentionally cut hair or beard', severity: 'dem',
    byMadhhab: {
      hanefi: { penaltyTr: 'Başın/sakalın dörtte biri veya fazlasıysa dem; daha azıysa fıtır sadakası gerekir.', penaltyEn: 'Dam for 1/4 or more; sadaqah for less.' },
      safii: { penaltyTr: '3 veya daha fazla kıl kesildiyse fidye (kurban / 3 gün oruç / 6 fakir); 1–2 kıl için sadaka.', penaltyEn: 'Fidyah for 3+ hairs; minor charity for 1–2.' },
      maliki: { penaltyTr: 'Belirgin miktarda kesildiyse fidye gerekir.', penaltyEn: 'Fidyah applies.' },
      hanbeli: { penaltyTr: '3 veya daha fazla kıl kesildiyse fidye gerekir.', penaltyEn: 'Fidyah for 3+ hairs.' },
    },
    explanationTr: 'Tıraş yalnızca umre/hac tamamlandığında yapılır.',
    explanationEn: 'Shaving/trimming is only done upon ritual completion.',
    source: 'Diyanet Hac ve Umre İlmihali',
  },
  {
    id: 'inc-nail', titleTr: 'Tırnağımı kestim (veya kırılan tırnağı kopardım)', titleEn: 'Cut a nail (or removed a broken nail)', severity: 'sadaka',
    byMadhhab: {
      hanefi: { penaltyTr: 'Acı veren kırık tırnağı koparmakta ceza yoktur. Sağlam tek tırnak kesilirse fıtır sadakası; bir el/ayağın tüm tırnakları kesilirse dem gerekir.', penaltyEn: 'No penalty for a painful broken nail; sadaqah for 1 healthy nail; dam for a full hand/foot.' },
      safii: { penaltyTr: 'Kırık/acı veren kısım hariç 1–2 tırnakta sadaka, 3+ tırnakta fidye.', penaltyEn: 'Sadaqah for 1–2 nails; fidyah for 3+.' },
      maliki: { penaltyTr: 'Kırık olmayan tırnak kesiminde fidye gerekir.', penaltyEn: 'Fidyah for healthy nails.' },
      hanbeli: { penaltyTr: '1–2 tırnakta sadaka, 3+ tırnakta fidye gerekir.', penaltyEn: 'Sadaqah for 1–2; fidyah for 3+.' },
    },
    explanationTr: 'Eziyet veren kırılmış tırnağı almakta sakınca yoktur.',
    explanationEn: 'Removing a painful broken nail incurs no penalty.',
    source: 'Diyanet Hac İlmihali',
  },
  {
    id: 'inc-stitched', titleTr: 'Erkek olarak yanlışlıkla dikişli kıyafet / çorap giydim', titleEn: 'Male accidentally wore stitched garment / socks', severity: 'sadaka',
    byMadhhab: {
      hanefi: { penaltyTr: 'Fark edilince hemen çıkarılır: 1 saatten azsa az sadaka, 1 tam gün/gece (12 saat) giyildiyse dem gerekir.', penaltyEn: 'Remove immediately: charity if brief; dam if worn a full day/night.' },
      safii: { penaltyTr: 'Unutarak olduysa ve hemen çıkarıldıysa ceza gerekmez.', penaltyEn: 'No penalty if forgetful and removed immediately.' },
      maliki: { penaltyTr: 'Hemen çıkarılır; uzun süre veya kasıtlıysa fidye gerekir.', penaltyEn: 'Remove immediately; fidyah if prolonged/intentional.' },
      hanbeli: { penaltyTr: 'Unutarak olduysa ceza gerekmez; kasıtlıysa fidye.', penaltyEn: 'No penalty if forgetful; fidyah if intentional.' },
    },
    explanationTr: 'Hatırlandığı anda hemen çıkarılmalıdır.',
    explanationEn: 'Remove as soon as remembered.',
    source: 'Diyanet Hac ve Umre İlmihali',
  },
  {
    id: 'inc-head', titleTr: 'Erkek olarak başımı (takke/havlu/battaniye ile) örttüm', titleEn: 'Male covered head with cap or blanket', severity: 'sadaka',
    byMadhhab: {
      hanefi: { penaltyTr: 'Bir saatten azsa sadaka; tam gün veya tam gece baş örtülü kaldıysa dem gerekir.', penaltyEn: 'Sadaqah if brief; dam if a full day/night.' },
      safii: { penaltyTr: 'Unutarak olduysa ceza gerekmez; kasıtlıysa fidye gerekir.', penaltyEn: 'No penalty if forgetful; fidyah if intentional.' },
      maliki: { penaltyTr: 'Uzun süre örtüldüyse fidye gerekir.', penaltyEn: 'Fidyah if prolonged.' },
      hanbeli: { penaltyTr: 'Unutarak olduysa ceza gerekmez.', penaltyEn: 'No penalty if forgetful.' },
    },
    explanationTr: 'Uyurken yorganı başa çekmemeye dikkat edilir.',
    explanationEn: 'Avoid pulling blankets over the head while sleeping.',
    source: 'Diyanet Hac İlmihali',
  },
  {
    id: 'inc-face', titleTr: 'Yüzümü örttüm (peçe / maske)', titleEn: 'Covered face (niqab / mask)', severity: 'sadaka',
    byMadhhab: {
      hanefi: { penaltyTr: 'Sağlık/bulaşıcı hastalık zaruretiyle maske takıldığında fıtır sadakası; tam gün takılırsa dem (veya mazeret fidyesi) verilir.', penaltyEn: 'Charity if brief; dam/fidyah for full day.' },
      safii: { penaltyTr: 'Kadın yüzüne değen peçe/maske takarsa fidye gerekir; değmeyen siperlik caizdir.', penaltyEn: 'Fidyah if touching face; non-touching visor is fine.' },
      maliki: { penaltyTr: 'Zaruret dışı yüz örtmede fidye gerekir.', penaltyEn: 'Fidyah unless excused.' },
      hanbeli: { penaltyTr: 'Yüze değmeden örtü sarkıtmak caizdir; değerse fidye gerekir.', penaltyEn: 'No penalty if not touching face.' },
    },
    explanationTr: 'Kadınlar yüzüne değmeyen geniş kenarlı şapka/siperlik kullanabilir.',
    explanationEn: 'A visor that does not touch the face is permissible.',
    source: 'Din İşleri Yüksek Kurulu',
  },
  {
    id: 'inc-plant', titleTr: 'Harem bölgesinde ot/ağaç dalı kopardım', titleEn: 'Plucked a plant/branch inside Haram', severity: 'sadaka',
    byMadhhab: {
      hanefi: { penaltyTr: 'Kendiliğinden biten yeşil bitki koparıldıysa değerince sadaka verilir.', penaltyEn: 'Give charity equal to the plant’s value.' },
      safii: { penaltyTr: 'Küçük bitki için sadaka, büyük ağaç için kurban gerekir.', penaltyEn: 'Charity for small plants, sacrifice for large trees.' },
      maliki: { penaltyTr: 'Tövbe edilir; büyük ağaçta tazmin gerekir.', penaltyEn: 'Repent; compensation for trees.' },
      hanbeli: { penaltyTr: 'Değeri kadar tasadduk edilir.', penaltyEn: 'Give its value in charity.' },
    },
    explanationTr: 'Harem sınırlarında kendiliğinden yetişen yeşillikleri koparmak yasaktır.',
    explanationEn: 'Naturally growing flora inside the Haram is protected.',
    source: 'Diyanet Hac ve Umre İlmihali',
  },
  {
    id: 'inc-quarrel', titleTr: 'Tartıştım veya kalp kırdım (Cidal)', titleEn: 'Argued or spoke harshly', severity: 'none',
    byMadhhab: {
      hanefi: { penaltyTr: 'Maddi ceza (kurban/sadaka) gerekmez ancak sevabı azaltır; hemen tövbe edip helallik alınmalıdır.', penaltyEn: 'No financial penalty; repent and seek forgiveness.' },
      safii: { penaltyTr: 'Maddi ceza gerekmez; tövbe ve helallik gerekir.', penaltyEn: 'No financial penalty; repent immediately.' },
      maliki: { penaltyTr: 'Maddi ceza gerekmez; tövbe ve helallik gerekir.', penaltyEn: 'No financial penalty; repent immediately.' },
      hanbeli: { penaltyTr: 'Maddi ceza gerekmez; tövbe ve helallik gerekir.', penaltyEn: 'No financial penalty; repent immediately.' },
    },
    explanationTr: 'Bakara 197 gereği hac ve umrede tartışmadan ve kötü sözden titizlikle kaçınılır.',
    explanationEn: 'Avoid disputes and harsh speech as instructed in Quran 2:197.',
    source: 'Bakara Suresi, 197; Diyanet Hac İlmihali',
  },
];

export function evaluateIhramIncident(incidentId: string, madhhab: Madhhab) {
  const found = IHRAM_INCIDENTS.find((i) => i.id === incidentId);
  if (!found) return null;
  return {
    ...found,
    penaltyTr: found.byMadhhab[madhhab].penaltyTr,
    penaltyEn: found.byMadhhab[madhhab].penaltyEn,
  };
}

export const KURBAN_RULES: KurbanRule[] = [
  {
    id: 'kurb-1', titleTr: 'Şükür Kurbanı (Hedy — Temettu ve Kıran)', titleEn: 'Hady Sacrifice (Tamattu & Qiran)',
    bodyTr: 'Temettu ve Kıran haccı yapanlara aynı mevsimde hem umre hem haccı birleştirdikleri için şükür kurbanı (en az bir koyun/keçi veya büyükbaşın 1/7 hissesi) kesmek vaciptir. İfrad haccında ve tek başına umrede şükür kurbanı gerekmez.',
    bodyEn: 'Obligatory for Tamattu and Qiran pilgrims; not required for Ifrad Hajj or standalone Umrah.',
    source: 'Bakara Suresi, 196; Diyanet Hac İlmihali',
  },
  {
    id: 'kurb-2', titleTr: 'Ceza Kurbanları (Dem ve Bedene)', titleEn: 'Penalty Sacrifices (Dam & Badanah)',
    bodyTr: 'İhram yasaklarının ağır ihlalinde veya vaciplerden birinin mazeretsiz terkinde "Dem" (küçükbaş hayvan); Arafat vakfesi öncesi eşle ilişki gibi en ağır ihlallerde ise "Bedene" (deve veya sığır) kesilmesi gerekir.',
    bodyEn: 'Dam (sheep/goat) applies to omitted wajibs or major Ihram breaches; Badanah (camel/cow) applies to the severest breach.',
    source: 'Diyanet Hac ve Umre İlmihali',
  },
  {
    id: 'kurb-3', titleTr: 'Kesim Yeri ve Zamanı', titleEn: 'Place & Time of Sacrifice',
    bodyTr: 'Hac ve ceza kurbanlarının (Hedy ve Dem) mutlaka Mekke Harem sınırları içinde kesilmesi şarttır. Şükür kurbanı Kurban Bayramı’nın 1., 2. ve 3. günlerinde (Şafiî’de 4. gün akşamına kadar) kesilir; ceza kurbanı ise belirli bir güne bağlı değildir.',
    bodyEn: 'Hady and Dam sacrifices must be slaughtered within the Haram boundary of Mecca. Hady is offered on Eid days.',
    source: 'Diyanet Hac ve Umre İlmihali',
  },
  {
    id: 'kurb-4', titleTr: 'Kurban Etinden Yeme ve Gücü Yetmeyenin Orucu', titleEn: 'Eating From Hady & Fasting Alternative',
    bodyTr: 'Şükür (Hedy) ve nafile kurban etinden sahibi yiyebilir; ceza (Dem/Bedene) kurbanının etinden ise sahibi yiyemez, tamamı fakirlere dağıtılır. Şükür kurbanına maddi gücü yetmeyen hacı 3 günü hacda, 7 günü memleketinde toplam 10 gün oruç tutar.',
    bodyEn: 'Pilgrims may eat from Hady but not from penalty Dam; those unable to afford Hady fast 3 days during Hajj and 7 days at home.',
    source: 'Bakara Suresi, 196; Din İşleri Yüksek Kurulu',
  },
];

export const MIKAT_POINTS: MikatPoint[] = [
  { id: 'mik-1', nameTr: 'Zülhuleyfe (Âbâr-ı Ali)', nameEn: 'Dhul-Hulayfah (Abyar Ali)', regionTr: 'Medine yönünden gelenler', regionEn: 'Pilgrims coming from Medina', distanceKm: 410, lat: 24.4136, lng: 39.5427, noteTr: 'Medine’den Mekke’ye geçerken ihrama girilen en uzak mikat yeridir.', noteEn: 'Farthest Miqat (~11 km from Masjid al-Nabawi).' },
  { id: 'mik-2', nameTr: 'Cuhfe (Râbığ)', nameEn: 'Al-Juhfah (Rabigh)', regionTr: 'Türkiye, Suriye, Mısır, Avrupa ve Kuzey Afrika', regionEn: 'Turkey, Syria, Egypt, Europe & North Africa', distanceKm: 183, lat: 22.7124, lng: 39.1466, noteTr: 'Türkiye’den uçakla veya karayoluyla doğrudan Mekke’ye gidenlerin mikat hizasıdır.', noteEn: 'Miqat alignment for Turkey, Levant, and Europe.' },
  { id: 'mik-3', nameTr: 'Karnü’l-Menâzil (Seylü’l-Kebîr)', nameEn: 'Qarn al-Manazil (As-Sayl al-Kabir)', regionTr: 'Necid, Riyad ve Körfez yönü', regionEn: 'Najd, Riyadh & Gulf', distanceKm: 75, lat: 21.6331, lng: 40.4264, noteTr: 'Taif ve Riyad yönünden gelenlerin mikat noktasıdır.', noteEn: 'Miqat for travelers from Riyadh and Taif.' },
  { id: 'mik-4', nameTr: 'Yelemlem (Sa’diyye)', nameEn: 'Yalamlam (As-Sa’diyah)', regionTr: 'Yemen, Hindistan, Endonezya, Malezya', regionEn: 'Yemen & South/SE Asia', distanceKm: 92, lat: 20.5175, lng: 39.8692, noteTr: 'Güney yönünden gelenlerin mikatıdır.', noteEn: 'Southern Miqat.' },
  { id: 'mik-5', nameTr: 'Zâtüırk', nameEn: 'Dhat Irq', regionTr: 'Irak ve İran yönünden gelenler', regionEn: 'Iraq & Iran', distanceKm: 94, lat: 21.9261, lng: 40.4272, noteTr: 'Kuzeydoğu yönünden gelenlerin mikat sınırıdır.', noteEn: 'Northeastern Miqat.' },
  { id: 'mik-6', nameTr: 'Ten’îm (Hz. Âişe Mescidi — Hil)', nameEn: 'Tan’im (Masjid Aisha — Hil)', regionTr: 'Mekke içinden 2. umre yapacaklar', regionEn: 'Extra Umrah from within Mecca', distanceKm: 7, lat: 21.4687, lng: 39.8003, noteTr: 'Mescid-i Haram’a en yakın Hil bölgesi ihram noktasıdır.', noteEn: 'Closest Hil boundary mosque to Masjid al-Haram.' },
  { id: 'mik-7', nameTr: 'Cirâne (Hil)', nameEn: 'Al-Ji’ranah (Hil)', regionTr: 'Mekke içinden umre yapacaklar', regionEn: 'Extra Umrah from Mecca', distanceKm: 24, lat: 21.5681, lng: 39.9511, noteTr: 'Peygamber Efendimizin Huneyn dönüşü umre için ihrama girdiği yerdir.', noteEn: 'Historic Miqat where the Prophet ﷺ entered Umrah Ihram.' },
  { id: 'mik-8', nameTr: 'Hudeybiye (Şümeysî — Hil)', nameEn: 'Hudaybiyah (Hil)', regionTr: 'Mekke batısı (Cidde yolu)', regionEn: 'West of Mecca', distanceKm: 22, lat: 21.4411, lng: 39.6075, noteTr: 'Hudeybiye Antlaşması’nın yapıldığı tarihî Hil sınırıdır.', noteEn: 'Historic site of the Treaty of Hudaybiyah.' },
];

const RAW_GLOSSARY: Array<[string, string, string]> = [
  ['Âfâkî', 'Mikat sınırları dışından gelen hacı veya umreci.', 'Pilgrim arriving from outside the Miqat boundaries.'],
  ['Altınoluk (Mîzâb)', 'Kâbe’nin çatısındaki yağmur sularını Hicr-i İsmail’e akıtan altın oluk.', 'Golden rain spout on the Kaaba roof draining into Hatim.'],
  ['Arafat', 'Mekke’nin güneydoğusunda, 9 Zilhicce’de haccın en büyük rüknü olan vakfenin yapıldığı mübarek alan.', 'Plain southeast of Mecca where the essential Wuquf of Hajj takes place.'],
  ['Arefe Günü', 'Kurban Bayramı’ndan bir önceki gün olan 9 Zilhicce günü.', '9th day of Dhul-Hijjah, the day before Eid al-Adha.'],
  ['Bedel Haccı', 'Ölen veya sürekli hasta olan bir kimse adına vekil aracılığıyla yapılan hac.', 'Hajj performed by proxy for a deceased or permanently incapacitated person.'],
  ['Bedene', 'Büyük ceza kurbanı olarak kesilen deve veya sığır.', 'Camel or cow sacrificed as a major penalty (badanah).'],
  ['Beytullah', 'Allah’ın evi anlamına gelen Kâbe’nin unvanı.', 'The House of Allah (the Kaaba).'],
  ['Cebel-i Nur', 'Hira Mağarası’nın bulunduğu ve ilk vahyin indiği dağ.', 'Mountain of Light housing the Cave of Hira.'],
  ['Cebel-i Rahme', 'Arafat’ta Hz. Âdem ile Hz. Havva’nın buluştuğu ve Veda Hutbesi’nin okunduğu tepe.', 'Mount of Mercy in Arafat.'],
  ['Cebel-i Sevr', 'Hicret sırasında Peygamber Efendimiz ve Hz. Ebû Bekir’in sığındığı dağ.', 'Mount Thawr where the Prophet ﷺ sheltered during Hijrah.'],
  ['Cem-i Takdîm', 'Arafat’ta öğle ile ikindi namazını öğle vaktinde birleştirerek kılmak.', 'Combining Dhuhr and Asr at Dhuhr time in Arafat.'],
  ['Cem-i Te’hîr', 'Müzdelife’de akşam ile yatsı namazını yatsı vaktinde birleştirerek kılmak.', 'Combining Maghrib and Isha at Isha time in Muzdalifah.'],
  ['Cemerât', 'Mina’da şeytan taşlanan küçük, orta ve büyük (Akabe) üç taşlama noktası.', 'The three stone pillars in Mina for Ramy al-Jamarat.'],
  ['Cennetü’l-Bakî', 'Medine’de Mescid-i Nebevî’nin doğusundaki sahâbe kabristanı.', 'Historic cemetery of the Companions in Medina.'],
  ['Cennetü’l-Muallâ', 'Mekke’de Hz. Hatice’nin (r.a.) kabrinin de bulunduğu tarihî kabristan.', 'Historic cemetery in Mecca where Khadijah (ra) is buried.'],
  ['Cidal', 'İhramlıyken kaçınılması gereken kavga, tartışma ve kırıcı söz.', 'Quarrelling and harsh disputes prohibited in Ihram.'],
  ['Cinayet (Hac)', 'İhram yasaklarının çiğnenmesi veya vaciplerin terk edilmesi hâli.', 'Violation of an Ihram prohibition or omission of an obligation.'],
  ['Cirâne', 'Mekke yakınında Hil bölgesinde bulunan tarihî umre ihram noktası.', 'Ji’ranah, a Hil-area point for entering Umrah Ihram.'],
  ['Cuhfe', 'Türkiye ve Batı yönünden gelenlerin mikat sınır bölgesi.', 'Al-Juhfah, Miqat for pilgrims from Turkey, Levant, and Europe.'],
  ['Dârünnedve', 'Cahiliye döneminde Kureyş’in Kâbe yakınındaki meclis binası.', 'Pre-Islamic Quraysh assembly hall near the Kaaba.'],
  ['Dem', 'İhram ihlali veya vacip terkinde Harem’de kesilen küçükbaş ceza kurbanı.', 'Compensatory sacrifice of a sheep/goat in the Haram area.'],
  ['Eyyâm-ı Nahr', 'Kurban kesme günleri (10, 11 ve 12 Zilhicce).', 'Days of sacrifice (10–12 Dhul-Hijjah).'],
  ['Eyyâm-ı Teşrîk', 'Kurban Bayramı’nın 2., 3. ve 4. günleri (11, 12, 13 Zilhicce).', 'Days of Tashriq (11–13 Dhul-Hijjah).'],
  ['Farz', 'Yapılması kesin olarak emredilen ve terkinde ibadetin geçersiz olduğu rükün/şart.', 'Strictly obligatory act without which worship is invalid.'],
  ['Fesûk', 'İhramlıyken özellikle kaçınılması gereken her türlü günah ve taşkınlık.', 'Wickedness and sinful behavior forbidden in Ihram.'],
  ['Fidye', 'İhram ihlali veya mazeret sebebiyle verilen kurban, oruç veya sadaka telafisi.', 'Expiation via sacrifice, fasting, or feeding the poor.'],
  ['Hac', 'Belirli zamanda (Zilhicce’de) ihram, Arafat vakfesi ve Ziyaret Tavafıyla yapılan farz ibadet.', 'Annual obligatory pilgrimage to Mecca in Dhul-Hijjah.'],
  ['Hacerülesved', 'Kâbe’nin güneydoğu köşesinde bulunan ve tavafın başlangıç noktası olan mübarek siyah taş.', 'The Black Stone marking the start/end of each Tawaf lap.'],
  ['Halk', 'İhramdan çıkarken erkeklerin başındaki tüm saçları ustura/makine ile kazıtması.', 'Complete shaving of the head for men to exit Ihram.'],
  ['Harameyn', 'İki kutsal şehir: Mekke-i Mükerreme ve Medine-i Münevvere.', 'The Two Holy Sanctuaries: Mecca and Medina.'],
  ['Harem Bölgesi', 'Mekke ve çevresinde sınırları belirlenmiş, avlanmanın ve bitki koparmanın yasak olduğu kutsal bölge.', 'Sacred precinct around Mecca with special sanctity rules.'],
  ['Hatîm (Hicr-i İsmail)', 'Kâbe’nin kuzeybatı yanındaki yarım daire duvarlı kısım; tavafta dışından dönülür.', 'Semicircular area adjacent to the Kaaba; must be circled outside.'],
  ['Hedy', 'Temettu/Kıran haccında şükür veya nafile olarak Harem’de kesilen kurban.', 'Sacrificial animal offered in the Haram during Hajj.'],
  ['Hervele', 'Sa’y sırasında erkeklerin iki yeşil ışık arasında kısa adımlarla hızlı yürümesi.', 'Brisk walking by men between the green lights during Sa’y.'],
  ['Hil Bölgesi', 'Harem sınırları ile dış mikat sınırları arasında kalan alan.', 'Area between the Haram boundary and outer Miqat stations.'],
  ['Hira Mağarası', 'Nur Dağı’nda Hz. Peygamber’e ilk vahyin (Alak 1–5) indiği mağara.', 'Cave on Mount Nur where the first Quranic revelation came.'],
  ['Hücre-i Saadet', 'Mescid-i Nebevî içinde Peygamber Efendimizin (s.a.s.) kabr-i şerifinin bulunduğu oda.', 'The Sacred Chamber housing the Prophet’s ﷺ grave.'],
  ['Iztıba', 'Erkeklerin umre/kudüm tavafında ihram üst örtüsünü sağ koltuk altından geçirip sağ omzu açık bırakması.', 'Uncovering the right shoulder by men during arrival/Umrah Tawaf.'],
  ['İfâda Tavafı', 'Ziyaret Tavafı; haccın farz olan tavafı.', 'Tawaf al-Ifadah, the obligatory Tawaf of Hajj.'],
  ['İfrad Haccı', 'Umresiz olarak yalnızca hac yapılan hac türü.', 'Hajj performed alone without Umrah.'],
  ['İhram', 'Hac veya umre niyeti ve telbiye ile bazı helal fiilleri geçici olarak kendine haram kılmak.', 'Sacred state entered with intention and Talbiyah.'],
  ['İhramlı', 'İhram niyet ve telbiyesiyle ihram yasaklarına tabi olan kimse.', 'A pilgrim currently in the state of Ihram.'],
  ['İhsar', 'Hastalık veya engel sebebiyle ihramlıyken hac/umreyi tamamlayamama hâli.', 'Being prevented from completing Hajj or Umrah after entering Ihram.'],
  ['İstilâm', 'Tavafta Hacerülesved’e dönerek uzaktan elleri kaldırıp selamlamak.', 'Greeting Hajar al-Aswad at the start of each Tawaf circuit.'],
  ['İzar', 'Erkeklerin ihramda belden aşağısını örttüğü alt parça dikişsiz bez.', 'Lower unstitched Ihram waist-wrap worn by men.'],
  ['Kâbe', 'Mescid-i Haram’ın merkezinde Müslümanların kıblesi olan Beytullah.', 'The Kaaba, focal point of Muslim prayer and Tawaf.'],
  ['Kıran Haccı', 'Tek ihramla hem umrenin hem haccın birlikte yapıldığı hac türü.', 'Combining Umrah and Hajj in one continuous Ihram.'],
  ['Kisve', 'Kâbe’nin dışını örten, altın hat işlemeli siyah ipek örtü.', 'Black silk gold-embroidered cloth covering the Kaaba.'],
  ['Kuba Mescidi', 'İslam tarihinde inşa edilen ilk mescit; Medine’dedir.', 'First mosque built in Islam, located in Medina.'],
  ['Kudüm Tavafı', 'İfrad ve Kıran haccında Mekke’ye ilk varışta yapılan sünnet tavaf.', 'Arrival Tawaf for pilgrims coming from afar for Hajj.'],
  ['Kıbleteyn Mescidi', 'Medine’de namaz sırasında kıblenin Kudüs’ten Kâbe’ye çevrildiği mescit.', 'Mosque of the Two Qiblas in Medina.'],
  ['Makam-ı İbrahim', 'Hz. İbrahim’in Kâbe’yi inşa ederken ayak izinin kaldığı taşın bulunduğu makam.', 'Station of Prophet Ibrahim (as) near the Kaaba.'],
  ['Mataf', 'Mescid-i Haram’da Kâbe’nin etrafında tavaf yapılan geniş mermer alan.', 'Open marble plaza around the Kaaba for Tawaf.'],
  ['Medine-i Münevvere', 'Peygamber Efendimizin hicret ettiği ve kabr-i şerifinin bulunduğu nurlu şehir.', 'The Illuminated City of the Prophet ﷺ.'],
  ['Mekke-i Mükerreme', 'Kâbe’nin bulunduğu, İslam’ın en kutsal şehri.', 'The Honored City housing the Kaaba.'],
  ['Menâsik', 'Hac ve umrede yapılan ibadetlerin, kuralların ve rükünlerin bütünü.', 'The complete rites and rituals of Hajj and Umrah.'],
  ['Merve', 'Sa’y ibadetinin 7. şavtının tamamlandığı tepe.', 'Mount Marwa, where the 7th lap of Sa’y finishes.'],
  ['Mes’a', 'Safâ ile Merve tepeleri arasında sa’y yapılan kapalı yürüyüş koridoru.', 'Corridor between Safa and Marwa for performing Sa’y.'],
  ['Mescid-i Haram', 'Kâbe’yi çevreleyen ve içinde kılınan namazın yüz bin kat sevap olduğu en büyük mescit.', 'The Sacred Mosque surrounding the Kaaba in Mecca.'],
  ['Mescid-i Nebevî', 'Medine’de Peygamber Efendimizin inşa ettiği mescit.', 'The Prophet’s Mosque in Medina.'],
  ['Meş’ar-i Harâm', 'Müzdelife’de vakfe ve dua yapılan kutsal mekân.', 'Sacred monument in Muzdalifah.'],
  ['Meşâir', 'Mina, Arafat ve Müzdelife’den oluşan hac ibadet bölgeleri.', 'The sacred Hajj sites: Mina, Arafat, and Muzdalifah.'],
  ['Mikat', 'Mekke dışından gelenlerin ihramsız geçemeyeceği belirlenmiş sınır noktaları.', 'Designated boundary stations for entering Ihram.'],
  ['Mîl-i Ahdar', 'Mes’a içinde erkeklerin hızlandığı (hervele yaptığı) iki yeşil ışıklı sütun arası.', 'Green-lit zone in Mas’a where men walk briskly.'],
  ['Mina', 'Mekke ile Müzdelife arasında şeytan taşlama ve kurban kesme bölgesi.', 'Valley of tents where stoning and sacrifice occur.'],
  ['Mültezem', 'Hacerülesved ile Kâbe kapısı arasında kalan, duanın kabul edildiği mübarek duvar kısmı.', 'Wall section between Hajar al-Aswad and the Kaaba door.'],
  ['Müstehap', 'Yapılması sevap olan, terkinde günah olmayan güzel davranış.', 'Recommended act earning reward.'],
  ['Müzdelife', 'Arafat ile Mina arasında bayram gecesi vakfe yapılan bölge.', 'Area between Arafat and Mina for overnight Wuquf.'],
  ['Nahr Günü', 'Kurban Bayramı’nın 1. günü (10 Zilhicce).', 'Day of Sacrifice (10 Dhul-Hijjah).'],
  ['Nemire Mescidi', 'Arafat sınırında öğle ve ikindinin cem edildiği büyük mescit.', 'Large mosque at Arafat where the Arafah sermon is given.'],
  ['Nusuk', 'Suudi Arabistan’ın Ravza randevusu ve umre işlemleri için resmî dijital platformu.', 'Official Saudi digital platform for Rawdah permits and Umrah.'],
  ['Ravza-i Mutahhara', 'Mescid-i Nebevî’de Peygamber Efendimizin evi ile minberi arasındaki cennet bahçesi.', 'Garden of Paradise between the Prophet’s chamber and pulpit.'],
  ['Refes', 'İhramlıyken yasak olan eşler arası cinsel ilişki ve buna dair sözler.', 'Marital relations and indecent talk forbidden in Ihram.'],
  ['Remel', 'Erkeklerin umre/kudüm tavafının ilk 3 şavtında omuzları hafifçe silkeleyerek hızlı yürümesi.', 'Brisk pace by men during the first 3 laps of Tawaf.'],
  ['Remy-i Cimar', 'Mina’da Cemerat’ta şeytan taşlama ibadeti.', 'Ritual stoning of the Jamarat pillars in Mina.'],
  ['Ridâ', 'Erkeklerin ihramda belden yukarısına örttüğü üst parça dikişsiz bez.', 'Upper unstitched Ihram shoulder cloth worn by men.'],
  ['Rükün', 'Bir ibadetin özünü oluşturan ve eksikliğinde ibadeti geçersiz kılan temel farz.', 'Essential internal pillar of an act of worship.'],
  ['Rükn-i Irâkî', 'Kâbe’nin Irak yönüne bakan kuzeydoğu köşesi.', 'Northeastern corner of the Kaaba facing Iraq.'],
  ['Rükn-i Şâmî', 'Kâbe’nin Şam yönüne bakan kuzeybatı köşesi.', 'Northwestern corner of the Kaaba facing Syria.'],
  ['Rükn-i Yemânî', 'Hacerülesved’den bir önceki güneybatı köşe; buradan Hacerülesved’e Rabbenâ duası okunur.', 'Southwestern corner before Hajar al-Aswad.'],
  ['Sa’y', 'Safâ’dan başlayıp Merve’de biten 7 şavtlık yürüyüş ibadeti.', '7 laps of walking between Safa and Marwa.'],
  ['Safâ', 'Sa’y ibadetinin başladığı, Kâbe’ye yakın tepe.', 'Mount Safa, starting point of Sa’y.'],
  ['Sadaka-i Fıtır', 'Bazı hafif ihram ihlallerinde ölçü olarak verilen bir fakiri doyurma miktarı.', 'Standard minor charity unit for slight Ihram slips.'],
  ['Sünnet', 'Peygamber Efendimizin (s.a.s.) uyguladığı ve tavsiye ettiği ibadet davranışları.', 'Practice and tradition of the Prophet ﷺ.'],
  ['Şâzervân', 'Kâbe duvarlarının temelini koruyan eğimli mermer çıkıntı.', 'Sloped marble base around the Kaaba walls.'],
  ['Şavt', 'Tavafta Kâbe etrafında bir tam dönüş; sa’yde Safâ–Merve arası tek yön geçiş.', 'One circuit in Tawaf or one one-way traversal in Sa’y.'],
  ['Taksîr', 'İhramdan çıkarken saçları kazıtmadan uçlarından kısaltmak.', 'Trimming hair (rather than shaving) to exit Ihram.'],
  ['Tavaf', 'Hacerülesved hizasından başlayıp Kâbe etrafında 7 şavt dönerek yapılan ibadet.', '7 counter-clockwise circuits around the Kaaba.'],
  ['Tehellül', 'İhramdan çıkıp yasakların kalkması (ilk ve tam tehellül).', 'Release from the state and restrictions of Ihram.'],
  ['Telbiye', 'İhramlıyken sık sık okunan "Lebbeyk Allâhümme lebbeyk..." duası.', 'Pilgrim chant "Labbayk Allahumma labbayk...".'],
  ['Temettu Haccı', 'Önce umre yapıp ihramdan çıkılan, sonra hac için tekrar ihrama girilen hac türü.', 'Hajj combining Umrah then exiting Ihram before Hajj.'],
  ['Ten’îm', 'Mekke’de Hz. Âişe Mescidi’nin bulunduğu en yakın Hil ihram noktası.', 'Tan’im (Masjid Aisha), nearest Hil point to Mecca.'],
  ['Terviye Günü', 'Hac için ihrama girilip Mina’ya çıkılan 8 Zilhicce günü.', '8th of Dhul-Hijjah, day of heading to Mina.'],
  ['Teşrik Tekbiri', 'Arefe sabahından bayramın 4. günü ikindisine kadar okunan tekbirler.', 'Takbirat recited from Fajr of Arafah through 13 Dhul-Hijjah.'],
  ['Uhud', 'Medine kuzeyinde Uhud Savaşı’nın yaşandığı dağ ve Hz. Hamza şehitliği.', 'Mount Uhud and the Martyrs’ Cemetery in Medina.'],
  ['Umre', 'Belirli bir zamana bağlı olmaksızın ihram, tavaf, sa’y ve tıraşla yapılan ibadet.', 'Minor pilgrimage performed any time of year.'],
  ['Vacip', 'Hanefî mezhebinde yapılması gerekli olup mazeretsiz terkinde ceza (dem) gereken hüküm.', 'Obligatory act in Hanafi fiqh whose omission requires dam.'],
  ['Vakfe', 'Hacda Arafat ve Müzdelife’de belirli zamanlarda bulunup dua ve zikirle durmak.', 'Ritual standing at Arafat and Muzdalifah.'],
  ['Veda Tavafı', 'Mekke dışından gelen hacıların şehirden ayrılmadan önce yaptığı vacip tavaf.', 'Farewell Tawaf performed before leaving Mecca.'],
  ['Zemzem', 'Hz. İsmail ve Hz. Hâcer’e ikram edilen, Mescid-i Haram’daki mübarek şifa suyu.', 'Blessed spring water in Masjid al-Haram.'],
  ['Zülhuleyfe', 'Medine yönünden gelenlerin ihrama girdiği mikat (Âbâr-ı Ali).', 'Dhul-Hulayfah (Abyar Ali), Miqat for Medina pilgrims.'],
];

export const GLOSSARY_TERMS: GlossaryTerm[] = RAW_GLOSSARY.map(([term, meaningTr, meaningEn]) => ({
  term,
  meaningTr,
  meaningEn,
}));

export const POST_UMRAH_SECTIONS: PostUmrahSection[] = [
  {
    id: 'pu-1', titleTr: 'Kabul Olunmuş Umrenin Alametleri', titleEn: 'Signs of an Accepted Umrah',
    pointsTr: [
      'İbadetten döndükten sonra önceki hâline göre namaz, dua ve ahlakta güzelleşme görmek.',
      'Kötü alışkanlıklardan soğumak, gönülde Allah korkusu ve merhametin artması.',
      'Kul hakkına, anne-baba hukukuna ve helal lokmaya eskisinden daha fazla özen göstermek.',
    ],
    pointsEn: [
      'Consistent improvement in prayer, character, and mindfulness after returning.',
      'Turning away from bad habits with increased mercy and gratitude.',
    ],
    source: 'Diyanet İşleri Başkanlığı İrşad Yayınları',
  },
  {
    id: 'pu-2', titleTr: 'Dönüşte Devam Ettirilmesi Gereken Ameller', titleEn: 'Good Habits to Maintain Back Home',
    pointsTr: [
      'Beş vakit namazı vaktinde kılmaya ve günlük Kur’an okumaya devam etmek.',
      'Sabah–akşam tesbihatını, istiğfarı ve salât-ü selâmı günlük alışkanlık hâline getirmek.',
      'Ziyaret edilen misafirlere tatlı dille ikramda bulunmak ve kutsal toprakların maneviyatını paylaşmak.',
    ],
    pointsEn: [
      'Maintain five daily prayers on time and daily Quran recitation.',
      'Keep morning/evening adhkar and Salawat as a lasting habit.',
    ],
    source: 'Diyanet Hac ve Umre Rehberi',
  },
  {
    id: 'pu-3', titleTr: 'Zemzem İkramı ve İçme Adabı', titleEn: 'Serving & Drinking Zamzam Etiquette',
    pointsTr: [
      'Zemzemi kıbleye dönerek, besmele ile ve üç nefeste içmek sünnettir.',
      'Misafirlere ikram ederken hayırlı dua etmeye teşvik edilir; zemzem yere dökülmemeye özen gösterilir.',
    ],
    pointsEn: [
      'Face Qibla, say Bismillah, drink in three breaths, and make sincere dua.',
    ],
    source: 'Diyanet Hac ve Umre İlmihali',
  },
  {
    id: 'pu-4', titleTr: 'Bir Sonraki Sefer İçin Kendi Notlarınız', titleEn: 'Notes for Your Next Journey',
    pointsTr: [
      'Hangi otel mesafesinin, hangi kapının ve hangi saatlerin sizin için daha rahat olduğunu Umre Günlüğü’ne not alın.',
      'Duasını ettiklerinizin listesini gözden geçirip sevdiklerinize haber verin.',
    ],
    pointsEn: [
      'Log preferred gates, hotel distance, and calm hours in your Umrah Journal for next time.',
    ],
    source: 'Refik Yolculuk Rehberi',
  },
];
