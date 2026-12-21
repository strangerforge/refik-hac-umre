export interface SiyerTopic {
  headingTr: string;
  headingEn: string;
  bodyTr: string;
  bodyEn: string;
}

export type SacredArtVariant =
  | 'kaaba'
  | 'safa-merve'
  | 'hira'
  | 'sevr'
  | 'arafat'
  | 'mina'
  | 'muzdalifah'
  | 'nabawi'
  | 'quba'
  | 'uhud'
  | 'miqat'
  | 'mosque';

export interface SiyerPlace {
  id: string;
  region: 'mekke' | 'medine' | 'siyer';
  nameTr: string;
  nameEn: string;
  lat: number;
  lng: number;
  shortTr: string;
  shortEn: string;
  topics: SiyerTopic[];
  source: string;
  estimatedTaxiSar: string;
  estimatedTaxiSarMid: number | null;
  transportTipTr: string;
  transportTipEn: string;
  artVariant: SacredArtVariant;
}

const RAW_47: Array<
  [string, 'mekke' | 'medine' | 'siyer', string, string, number, number, string, string, string, string]
> = [
  ['s-1', 'mekke', 'Kâbe-i Muazzama (Beytullah)', 'The Holy Kaaba', 21.4225, 39.8262, 'Yeryüzünde ibadet için kurulan ilk ev ve Müslümanların kıblesi.', 'The first house of worship on earth and the Qibla of Muslims.', 'Hz. İbrahim ve oğlu Hz. İsmail tarafından temelleri yükseltilmiştir. Tavafın merkezi, Hacerülesved, Rükn-i Yemânî, Mültezem ve Altınoluk buradadır.', 'Diyanet İslam Ansiklopedisi; Bakara 127'],
  ['s-2', 'mekke', 'Mescid-i Haram', 'Masjid al-Haram', 21.4229, 39.8257, 'Kâbe’yi çevreleyen ve içinde kılınan bir namazın 100.000 kat sevap olduğu mescit.', 'The Sacred Mosque surrounding the Kaaba.', 'İçerisinde Kâbe, Makam-ı İbrahim, Zemzem ve Safâ–Merve koridoru yer alır. Yeryüzündeki en faziletli mescittir.', 'Buhârî; Diyanet Hac İlmihali'],
  ['s-3', 'mekke', 'Hacerülesved', 'Hajar al-Aswad', 21.4224, 39.8263, 'Kâbe’nin güneydoğu köşesinde tavafın başlangıç ve bitiş işareti.', 'The Black Stone marking the start/end of Tawaf.', 'Cennetten indirildiğine dair sahih rivayetler vardır. Kalabalıkta uzaktan selamlanarak (istilâm) tavafa başlanır.', 'Tirmizî, Hac, 49; Diyanet İlmihali'],
  ['s-4', 'mekke', 'Makam-ı İbrahim', 'Maqam Ibrahim', 21.4225, 39.8264, 'Hz. İbrahim’in Kâbe’yi inşa ederken üzerine çıktığı taş.', 'The station where Prophet Ibrahim stood building the Kaaba.', 'Kur’an’da "Makam-ı İbrahim’den kendinize namazgâh edinin" buyrulmuştur. Tavaf sonrası iki rekât namaz burada veya Harem’de kılınır.', 'Bakara 125; Diyanet İlmihali'],
  ['s-5', 'mekke', 'Hicr-i İsmail (Hatîm)', 'Hijr Ismail (Hatim)', 21.4226, 39.8261, 'Kâbe’nin kuzeybatı yanındaki yarım daire duvarlı kısım.', 'Semicircular area adjacent to the Kaaba.', 'Kâbe’nin temellerinden bir bölüm burada kaldığı için tavafta dışından dönülür; içinde kılınan namaz Kâbe içinde kılınmış gibi faziletlidir.', 'Diyanet Hac ve Umre İlmihali'],
  ['s-6', 'mekke', 'Safâ ve Merve Tepeleri', 'Safa and Marwa Hills', 21.4234, 39.8273, 'Hz. Hâcer validemizin teslimiyet ve arayış hatırası, Sa’y alanı.', 'Site of Hajar’s search for water and the 7 laps of Sa’y.', 'Kur’an’da Allah’ın nişanelerinden sayılmıştır. İki tepe arası yaklaşık 394 metredir.', 'Bakara 158; Diyanet İlmihali'],
  ['s-7', 'mekke', 'Zemzem Kuyusu Bölgesi', 'Zamzam Well Area', 21.4224, 39.8265, 'Hz. İsmail’e ikram edilen bereketli ve şifalı suyun kaynağı.', 'Source of the blessed Zamzam spring.', 'Kâbe’nin doğusunda yaklaşık 20 metre mesafede yer alır; bugün Mescid-i Haram’ın her noktasında soğutulmuş sebillerden sunulur.', 'Buhârî, Enbiyâ, 9'],
  ['s-8', 'mekke', 'Hira Mağarası (Cebel-i Nur)', 'Cave of Hira (Jabal al-Nour)', 21.4575, 39.8594, 'İlk vahyin (Alak Suresi 1–5) indiği mübarek mağara.', 'Cave where the first verses of the Quran were revealed.', 'Mescid-i Haram’a yaklaşık 5 km mesafededir. Peygamber Efendimiz peygamberlik öncesi burada tefekkür ederdi.', 'Buhârî, Bed’ü’l-Vahy, 3; Siyer'],
  ['s-9', 'mekke', 'Sevr Mağarası (Cebel-i Sevr)', 'Cave of Thawr', 21.3770, 39.8498, 'Hicret yolculuğunda Hz. Peygamber ve Hz. Ebû Bekir’in 3 gün kaldığı mağara.', 'Cave sheltering the Prophet ﷺ and Abu Bakr during Hijrah.', 'Tevbe Suresi 40. ayette "Üzülme, Allah bizimle beraberdir" tesellisinin yaşandığı yerdir.', 'Tevbe 40; İbn Hişâm Sîre'],
  ['s-10', 'mekke', 'Arafat ve Cebel-i Rahme', 'Arafat & Mount of Mercy', 21.3549, 39.9841, 'Haccın en büyük rüknü olan vakfenin ve Veda Hutbesi’nin mekânı.', 'Plain of Hajj Wuquf and the Farewell Sermon.', 'Mekke’ye 21 km mesafededir. Hz. Âdem ile Hz. Havva’nın buluştuğu ve rahmetin indiği yerdir.', 'Müslim, Hac; Diyanet İlmihali'],
  ['s-11', 'mekke', 'Nemire Mescidi', 'Masjid Namirah', 21.3526, 39.9660, 'Arafat’ta Arefe hutbesinin okunduğu büyük mescit.', 'Mosque at Arafat where the Arafah sermon is delivered.', 'Ön kısmı Arafat sınırı dışında (Urene vadisi), arka kısmı Arafat içindedir; vakfede sınıra dikkat edilir.', 'Diyanet Hac İlmihali'],
  ['s-12', 'mekke', 'Müzdelife ve Meş’ar-i Harâm', 'Muzdalifah', 21.3891, 39.9144, 'Arefe gecesi vakfe yapılan ve Cemerat taşlarının toplandığı bölge.', 'Site of overnight Wuquf and pebble collection.', 'Bakara 198’de zikredilir; akşam ve yatsı burada birleştirilerek kılınır.', 'Bakara 198; Diyanet İlmihali'],
  ['s-13', 'mekke', 'Mina ve Cemerât', 'Mina & Jamarat', 21.4133, 39.8933, 'Şeytan taşlama, kurban ve teşrik günlerinin yaşandığı çadırlar vadisi.', 'Valley of tents for stoning the Jamarat and sacrifice.', 'Hz. İbrahim’in teslimiyet imtihanının hatırasını yaşatan küçük, orta ve büyük cemre buradadır.', 'Diyanet Hac İlmihali'],
  ['s-14', 'mekke', 'Hayf Mescidi (Mina)', 'Masjid al-Khayf', 21.4158, 39.8789, 'Mina’da yetmiş peygamberin namaz kıldığı rivayet edilen tarihî mescit.', 'Historic mosque in Mina where many prophets prayed.', 'Peygamber Efendimiz Veda Haccı’nda Mina günlerinde burada namaz kıldırmıştır.', 'Taberânî; İslam Ansiklopedisi'],
  ['s-15', 'mekke', 'Akabe Biatı Mescidi (Mescid-i Bey’a)', 'Masjid al-Bay’ah (Aqabah)', 21.4258, 39.8702, 'Medineli Ensâr’ın Peygamber Efendimize biat ettiği tarihî nokta.', 'Site of the Pledges of Aqabah that opened the path to Hijrah.', 'Birinci ve İkinci Akabe Biatları hicretin önünü açan dönüm noktasıdır.', 'İbn Hişâm, Sîre'],
  ['s-16', 'mekke', 'Cennetü’l-Muallâ Kabristanı', 'Jannat al-Mu’alla', 21.4342, 39.8295, 'Hz. Hatice validemizin ve birçok sahâbenin medfun bulunduğu kabristan.', 'Mecca cemetery where Khadijah (ra) rests.', 'Mescid-i Haram’ın kuzeydoğusunda yürüme mesafesindedir.', 'DİA, Cennetü’l-Muallâ'],
  ['s-17', 'mekke', 'Mescid-i Cin', 'Masjid al-Jinn', 21.4328, 39.8286, 'Cinlerin Kur’an dinleyip iman ettikleri bölgede kurulan mescit.', 'Mosque where a group of jinn listened to the Quran and believed.', 'Cin Suresi’nde anlatılan hadisenin hatırasını taşır.', 'Cin Suresi; DİA'],
  ['s-18', 'mekke', 'Mevlid-i Nebevî (Doğum Evi / Kütüphane)', 'Birthplace of the Prophet ﷺ', 21.4249, 39.8296, 'Peygamber Efendimizin dünyaya teşrif ettiği tarihî mevki.', 'Historic site of the Prophet’s ﷺ birth in Shi’b Abi Talib.', 'Mescid-i Haram’ın doğu avlusunun hemen dışındadır; bugün kütüphane binası olarak bilinir.', 'Siyer Kaynakları; DİA'],
  ['s-19', 'mekke', 'Ten’îm (Hz. Âişe Mescidi)', 'Masjid Aisha (Tan’im)', 21.4687, 39.8003, 'Mekke içinden 2. umreye niyet edenlerin en yakın Hil ihram mescidi.', 'Nearest Hil boundary mosque for extra Umrah Ihram.', 'Veda Haccı’nda Hz. Âişe validemiz umre için buradan ihrama girmiştir.', 'Buhârî, Umre, 5'],
  ['s-20', 'mekke', 'Cirâne Mescidi', 'Masjid al-Ji’ranah', 21.5681, 39.9511, 'Huneyn dönüşü Peygamber Efendimizin ihrama girdiği Hil bölgesi.', 'Hil boundary where the Prophet ﷺ entered Umrah Ihram after Hunayn.', 'Mekke’ye yaklaşık 24 km mesafededir.', 'Müslim, Hac; DİA'],
  ['s-21', 'mekke', 'Hudeybiye (Şümeysî)', 'Hudaybiyah', 21.4411, 39.6075, 'Hicretin 6. yılında Hudeybiye Antlaşması ve Rıdvan Biatı’nın yapıldığı yer.', 'Site of the Treaty of Hudaybiyah and Pledge of Ridwan.', 'Kur’an’da "Feth-i Mübîn" (apaçık fetih) olarak müjdelenen antlaşma burada imzalanmıştır.', 'Fetih Suresi; Siyer'],
  ['s-22', 'mekke', 'Ebrâcü’l-Beyt (Mekke Saat Kulesi)', 'Abraj Al Bait Clock Tower', 21.4187, 39.8257, 'Mescid-i Haram’ın güneyinde kolay yön bulma nirengi noktası.', 'Prominent southern landmark facing Masjid al-Haram.', 'Kalabalıkta yönünüzü kaybettiğinizde güney tarafı gösteren en belirgin işarettir.', 'Refik Saha Rehberi'],
  ['s-23', 'mekke', 'Mescid-i Şecere (Mekke)', 'Masjid al-Shajarah', 21.4334, 39.8290, 'Mescid-i Cin karşısında bulunan tarihî mescit.', 'Historic mosque opposite Masjid al-Jinn.', 'Siyer rivayetlerinde mucizevî hadiseyle anılan noktadadır.', 'Mekke Tarih Kaynakları'],
  ['s-24', 'mekke', 'Mescid-i Râye (Sancak Mescidi)', 'Masjid al-Rayah', 21.4301, 39.8277, 'Mekke’nin fethinde İslam sancağının dikildiği mevki.', 'Spot where the banner was raised during the Conquest of Mecca.', 'Hacûn yolu üzerinde yer alır.', 'İbn Hişâm, Sîre'],
  ['s-25', 'mekke', 'Dârü’l-Erkam Bölgesi (Safâ Eteği)', 'Site of Dar al-Arqam', 21.4212, 39.8278, 'İslam’ın ilk yıllarında gizli eğitim ve tebliğin merkezi.', 'First center of Islamic learning at the foot of Safa.', 'Hz. Ömer’in (r.a.) Müslüman olduğu mübarek ev bu bölgedeydi.', 'Siyer Kaynakları'],
  // Medine (15)
  ['s-26', 'medine', 'Mescid-i Nebevî', 'Masjid al-Nabawi', 24.4672, 39.6112, 'Peygamber Efendimizin inşa ettiği ve kabr-i şerifinin bulunduğu mescit.', 'The Prophet’s Mosque in Medina.', 'İçinde kılınan bir namaz diğer mescitlerden (Mescid-i Haram hariç) bin kat daha faziletlidir.', 'Buhârî, Fadlü’s-Salât, 1'],
  ['s-27', 'medine', 'Ravza-i Mutahhara', 'Rawdah al-Sharifah', 24.4670, 39.6115, 'Evim ile minberim arası cennet bahçelerinden bir bahçedir.', 'Garden of Paradise inside Masjid al-Nabawi.', 'Nusuk randevusuyla ziyaret edilir; yeşil halılı alanda iki rekât namaz kılınır.', 'Buhârî; Diyanet Medine Rehberi'],
  ['s-28', 'medine', 'Cennetü’l-Bakî', 'Jannat al-Baqi', 24.4671, 39.6156, 'Hz. Osman, Hz. Fâtıma, Hz. Âişe ve binlerce sahâbenin kabristanı.', 'Blessed cemetery of thousands of Companions.', 'Mescid-i Nebevî’nin hemen doğusunda yer alır; sabah ve ikindi sonrası ziyaret edilir.', 'Müslim, Cenâiz; DİA'],
  ['s-29', 'medine', 'Kuba Mescidi', 'Quba Mosque', 24.4393, 39.6173, 'İslam tarihinde takva üzerine kurulan ilk mescit.', 'First mosque built in Islam founded on piety.', 'Evinden/otelinden abdestli çıkıp burada iki rekât namaz kılana bir umre sevabı müjdelenmiştir.', 'Tevbe 108; İbn Mâce'],
  ['s-30', 'medine', 'Uhud Dağı ve Şehitliği', 'Mount Uhud & Martyrs Cemetery', 24.5030, 39.6115, 'Hz. Hamza (r.a.) ve 70 Uhud şehidinin medfun olduğu mübarek alan.', 'Site of Battle of Uhud and tomb of Hamza (ra).', '"Uhud bizi sever, biz de Uhud’u severiz" hadisiyle övülmüştür; Okçular Tepesi hemen karşısındadır.', 'Buhârî, Megâzî; Siyer'],
  ['s-31', 'medine', 'Kıbleteyn Mescidi', 'Masjid al-Qiblatayn', 24.4841, 39.5787, 'Namaz sırasında kıblenin Kudüs’ten Kâbe’ye çevrildiği mescit.', 'Mosque of the Two Qiblas.', 'Hicretin 2. yılında Bakara 144. ayetiyle kıble değişikliği bu mescitte yaşanmıştır.', 'Bakara 144; DİA'],
  ['s-32', 'medine', 'Yedi Mescidler (Hendek / Fetih)', 'Seven Mosques (Battle of Trench)', 24.4777, 39.5956, 'Hendek Gazvesi’nin yaşandığı ve fetih duasının yapıldığı mevki.', 'Site of the Battle of the Trench (Khandaq).', 'Sel’ Dağı eteğinde yer alır; Fetih Mescidi’nde Hz. Peygamber üç gün dua etmiştir.', 'İbn Hişâm, Sîre'],
  ['s-33', 'medine', 'Gamâme (Bulut) Mescidi', 'Masjid al-Ghamamah', 24.4653, 39.6074, 'Peygamber Efendimizin bayram ve yağmur namazlarını kıldırdığı mescit.', 'Mosque where the Prophet ﷺ led Eid and rain prayers.', 'Mescid-i Nebevî’nin güneybatısında birkaç dakikalık yürüme mesafesindedir.', 'DİA, Gamâme Mescidi'],
  ['s-34', 'medine', 'Hz. Ebû Bekir ve Hz. Ömer Mescidleri', 'Mosques of Abu Bakr & Umar', 24.4658, 39.6068, 'Gamâme Mescidi yakınında tarihî bayram namazgâhları.', 'Historic mosques near Masjid al-Ghamamah.', 'Mescid-i Nebevî güneybatı avlusunun hemen dışındadır.', 'Medine Tarihi Kaynakları'],
  ['s-35', 'medine', 'Hz. Ali (r.a.) Mescidi', 'Masjid Ali ibn Abi Talib', 24.4664, 39.6067, 'Gamâme Mescidi’nin kuzeybatısında yer alan tarihî mescit.', 'Historic mosque northwest of Al-Ghamamah.', 'Medine’nin eski namazgâh hattı üzerindedir.', 'Medine Tarihi Kaynakları'],
  ['s-36', 'medine', 'Cuma Mescidi', 'Masjid al-Jumu’ah', 24.4479, 39.6152, 'Hicret sonrası Medine’de ilk Cuma namazının kılındığı yer.', 'Site of the first Jumu’ah prayer in Medina.', 'Kuba ile Mescid-i Nebevî arasındaki Rânûnâ vadisinde yer alır.', 'İbn Hişâm, Sîre'],
  ['s-37', 'medine', 'Eris Kuyusu (Hâtem Kuyusu)', 'Eris Well (Well of the Ring)', 24.4391, 39.6166, 'Kuba Mescidi yanında Hz. Peygamber’in mührünün düştüğü tarihî kuyu.', 'Historic well beside Quba Mosque.', 'Peygamber Efendimiz ve üç halifenin sohbet ettiği mübarek noktadır.', 'Buhârî, Fedâilü’l-Ashâb'],
  ['s-38', 'medine', 'İcâbe Mescidi', 'Masjid al-Ijabah', 24.4730, 39.6151, 'Peygamber Efendimizin ümmeti için üç dua edip ikisinin kabul edildiği yer.', 'Mosque where the Prophet ﷺ made three prayers for his Ummah.', 'Cennetü’l-Bakî’nin kuzeyinde yer alır.', 'Müslim, Fiten, 20'],
  ['s-39', 'medine', 'Gars Kuyusu', 'Ghars Well', 24.4443, 39.6228, 'Peygamber Efendimizin suyundan içtiği ve vefatında yıkanmasını vasiyet ettiği kuyu.', 'Well favored by the Prophet ﷺ near Quba.', 'Kuba yakınlarında ziyarete açık tarihî bir mekândır.', 'İbn Mâce, Cenâiz'],
  ['s-40', 'medine', 'Zülhuleyfe Mikat Mescidi (Âbâr-ı Ali)', 'Dhul-Hulayfah Miqat Mosque', 24.4136, 39.5427, 'Medine’den Mekke’ye umre için ihrama girilen ana mikat mescidi.', 'Primary Miqat mosque for pilgrims leaving Medina for Mecca.', 'Geniş gusül/abdest alanları ve düzenli girişleriyle Medine’ye 11 km mesafededir.', 'Diyanet Hac ve Umre İlmihali'],
  // Geniş Siyer Coğrafyası (7)
  ['s-41', 'siyer', 'Bedir Savaşı Alanı ve Şehitliği', 'Battle of Badr Site & Martyrs', 23.7817, 38.7905, 'Hicretin 2. yılında İslam’ın ilk büyük zaferinin kazanıldığı ova.', 'Site of the decisive Battle of Badr (2 AH).', 'Medine’ye ~150 km mesafededir. Arîş Mescidi ve 14 Bedir şehidinin kabri buradadır.', 'Âl-i İmrân 123; Siyer'],
  ['s-42', 'siyer', 'Hayber Kalesi ve Vahası', 'Khaybar Fortress & Oasis', 25.6989, 39.2925, 'Hicretin 7. yılında Hayber Fethi’nin gerçekleştiği tarihî bölge.', 'Historic oasis and fortress of the Battle of Khaybar (7 AH).', 'Medine’nin ~170 km kuzeyinde yer alır; Hz. Ali’ye (r.a.) sancağın verildiği fetihtir.', 'Buhârî, Megâzî'],
  ['s-43', 'siyer', 'Taif ve Addâs Mescidi', 'Taif & Masjid Addas', 21.2584, 40.4062, 'Peygamber Efendimizin sabır ve merhametle dua ettiği Taif yolculuğu.', 'Site of the Prophet’s ﷺ journey of patience to Taif.', 'Taif’te taşlandıktan sonra bağda sığındığı ve Addâs’ın iman ettiği nokta ile meşhur Taif duası buradadır.', 'İbn Hişâm, Sîre'],
  ['s-44', 'siyer', 'Ebvâ (Hz. Âmine Validemizin Kabri)', 'Al-Abwa (Tomb of Aminah)', 23.1069, 39.0853, 'Peygamber Efendimizin annesi Hz. Âmine’nin vefat ettiği bölge.', 'Town between Mecca and Medina where the Prophet’s mother passed away.', 'Mekke ile Medine arasındaki tarihî kervan yolu üzerindedir.', 'İbn Sa’d, Tabakât'],
  ['s-45', 'siyer', 'Hicret Yolu (Ümmü Ma’bed & Sürâka Güzergâhı)', 'The Hijrah Route', 22.7850, 39.0600, 'Mekke’den Medine’ye uzanan mübarek Hicret rotası.', 'Blessed Hijrah route from Mecca to Medina.', 'Sevr Mağarası’ndan başlayıp sahil hattı üzerinden Kuba’ya ulaşan tarihî yolculuktur.', 'Buhârî, Menâkıbü’l-Ensâr'],
  ['s-46', 'siyer', 'Huneyn Vadisi', 'Valley of Hunayn', 21.4880, 40.0680, 'Mekke’nin fethi sonrası Huneyn Gazvesi’nin yaşandığı vadi.', 'Valley of the Battle of Hunayn (8 AH).', 'Tevbe Suresi 25. ayette çokluğa değil Allah’a güvenmenin dersi verilir.', 'Tevbe 25; Siyer'],
  ['s-47', 'siyer', 'Cuhfe (Râbığ) Tarihî Mikatı', 'Historic Miqat of Al-Juhfah', 22.7124, 39.1466, 'Türkiye, Şam ve Mısır yönünden gelenlerin tarihî mikat bölgesi.', 'Historic Miqat station for travelers from Turkey, Levant, and Egypt.', 'Bugün Râbığ yakınlarında yer alır.', 'Diyanet Hac ve Umre İlmihali'],
];

interface TransportMeta {
  sar: string;
  mid: number | null;
  tipTr: string;
  tipEn: string;
  art: SacredArtVariant;
}

const CUSTOM_TRANSPORT: Record<string, TransportMeta> = {
  's-1': { sar: 'Yürüme (Harem İçi)', mid: null, tipTr: 'Mescid-i Haram merkezindedir; yürüyerek ulaşılır.', tipEn: 'Inside Masjid al-Haram; reachable on foot.', art: 'kaaba' },
  's-2': { sar: 'Yürüme (Merkez)', mid: null, tipTr: 'Merkez otellerden yaya; uzak otellerden ücretsiz ring otobüsü.', tipEn: 'Walking distance from central hotels or free shuttle.', art: 'kaaba' },
  's-3': { sar: 'Yürüme (Harem İçi)', mid: null, tipTr: 'Kâbe güneydoğu köşesi; tavaf alanında yer alır.', tipEn: 'SE corner of the Kaaba inside Mataf.', art: 'kaaba' },
  's-4': { sar: 'Yürüme (Harem İçi)', mid: null, tipTr: 'Mataf içinde Kâbe’nin doğu yönündedir.', tipEn: 'Inside Mataf east of the Kaaba.', art: 'kaaba' },
  's-5': { sar: 'Yürüme (Harem İçi)', mid: null, tipTr: 'Kâbe kuzeybatı duvarı bitişiğindedir.', tipEn: 'Adjacent to NW wall of the Kaaba.', art: 'kaaba' },
  's-6': { sar: 'Yürüme (Harem İçi)', mid: null, tipTr: 'Mescid-i Haram doğu kanadındaki Mes’a koridorundadır.', tipEn: 'Inside Mas’a corridor on the eastern wing.', art: 'safa-merve' },
  's-7': { sar: 'Yürüme (Harem İçi)', mid: null, tipTr: 'Mescid-i Haram içindeki tüm sebillerden ulaşılır.', tipEn: 'Available at dispensers across Masjid al-Haram.', art: 'kaaba' },
  's-8': { sar: '25–40 SAR', mid: 32, tipTr: 'Harem’den taksi veya Uber/Careem ile ~15 dk; tırmanış 45–60 dk sürer.', tipEn: '~15 min by taxi/Uber from Haram; hike takes 45–60 min.', art: 'hira' },
  's-9': { sar: '25–40 SAR', mid: 32, tipTr: 'Harem’den güneye taksiyle ~15 dk; dik patika tırmanışı ~1 saat.', tipEn: '~15 min south by taxi; steep hike takes ~1 hour.', art: 'sevr' },
  's-10': { sar: '60–90 SAR', mid: 75, tipTr: 'Mekke’ye 21 km; gidiş-dönüş anlaşmalı taksi veya kafile otobüsü önerilir.', tipEn: '21 km from Mecca; round-trip taxi or group bus recommended.', art: 'arafat' },
  's-11': { sar: '60–90 SAR', mid: 75, tipTr: 'Arafat ziyaretiyle birlikte aynı taksi/turda gezilir.', tipEn: 'Usually visited together with Arafat by taxi or tour.', art: 'arafat' },
  's-12': { sar: '40–60 SAR', mid: 50, tipTr: 'Mina ile Arafat arasındadır; Arafat turu güzergâhında uğranır.', tipEn: 'Between Mina and Arafat; stop along the Arafat route.', art: 'muzdalifah' },
  's-13': { sar: '30–45 SAR', mid: 38, tipTr: 'Harem’den doğuya ~15 dk taksi veya Mekke otobüs hattı.', tipEn: '~15 min east by taxi or Mecca bus.', art: 'mina' },
  's-14': { sar: '30–45 SAR', mid: 38, tipTr: 'Mina vadisi içinde; Mina ziyaretiyle birlikte ulaşılır.', tipEn: 'Inside Mina valley; combine with Mina visit.', art: 'mina' },
  's-15': { sar: '25–35 SAR', mid: 30, tipTr: 'Cemerat köprüsü yakınında; taksiyle ~12 dk.', tipEn: 'Near Jamarat bridge; ~12 min by taxi.', art: 'mina' },
  's-16': { sar: 'Yürüme / 10–15 SAR', mid: 12, tipTr: 'Merve çıkışından kuzeye ~15 dk yürüyüş veya kısa taksi.', tipEn: '~15 min walk north from Marwa or short taxi.', art: 'mosque' },
  's-17': { sar: 'Yürüme / 10–15 SAR', mid: 12, tipTr: 'Cennetü’l-Muallâ yolu üzerinde; Merve’den yürüyerek ~12 dk.', tipEn: '~12 min walk from Marwa toward Al-Mu’alla.', art: 'mosque' },
  's-18': { sar: 'Yürüme (Harem Yanı)', mid: null, tipTr: 'Doğu avlusunun hemen dışında; 3 dk yürüme mesafesi.', tipEn: '3-min walk just outside eastern courtyard.', art: 'mosque' },
  's-19': { sar: '20–30 SAR', mid: 25, tipTr: 'Şebike durağından beyaz minibüsler (~5 SAR) veya taksiyle ~15 dk.', tipEn: 'Shuttle vans (~5 SAR) from Shubaikah or ~15 min taxi.', art: 'miqat' },
  's-20': { sar: '60–80 SAR', mid: 70, tipTr: 'Mekke’ye 24 km; gidiş-dönüş taksi pazarlığı yapmanız önerilir.', tipEn: '24 km from Mecca; agree on round-trip taxi fare.', art: 'miqat' },
  's-21': { sar: '60–85 SAR', mid: 72, tipTr: 'Cidde yolu üzerinde ~25 km; taksi veya özel araçla ~30 dk.', tipEn: '~25 km on Jeddah road; ~30 min by taxi.', art: 'miqat' },
  's-22': { sar: 'Yürüme (Harem Önü)', mid: null, tipTr: 'Kral Abdülaziz Kapısı (Kapı 1) tam karşısındadır.', tipEn: 'Directly opposite King Abdulaziz Gate (Gate 1).', art: 'kaaba' },
  's-26': { sar: 'Yürüme (Merkez)', mid: null, tipTr: 'Merkeziyye otellerinden 2–10 dk yürüyüş mesafesindedir.', tipEn: '2–10 min walk from Markaziyah hotels.', art: 'nabawi' },
  's-27': { sar: 'Yürüme (Mescit İçi)', mid: null, tipTr: 'Nusuk randevu saatinde Avlu 37 girişinden girilir.', tipEn: 'Enter via Gate 37 courtyard at your Nusuk permit time.', art: 'nabawi' },
  's-28': { sar: 'Yürüme (Mescit Yanı)', mid: null, tipTr: 'Mescid-i Nebevî doğu avlusunun hemen bitişiğindedir.', tipEn: 'Immediately east of Masjid al-Nabawi plaza.', art: 'nabawi' },
  's-29': { sar: '15–25 SAR', mid: 20, tipTr: 'Kuba yürüyüş bulvarından ~35 dk keyifli yürüyüş, golf aracı (10 SAR) veya taksi.', tipEn: '35-min scenic walk along Quba walkway, golf cart (10 SAR), or taxi.', art: 'quba' },
  's-30': { sar: '20–30 SAR', mid: 25, tipTr: 'Mescid-i Nebevî’den kuzeye taksi veya Hop-On otobüsüyle ~12 dk.', tipEn: '~12 min north by taxi or sightseeing bus.', art: 'uhud' },
  's-31': { sar: '15–25 SAR', mid: 20, tipTr: 'Merkezden kuzeybatıya taksiyle ~12 dk; Uhud turuyla birleştirilebilir.', tipEn: '~12 min NW by taxi; combine with Uhud tour.', art: 'quba' },
  's-32': { sar: '15–20 SAR', mid: 18, tipTr: 'Mescid-i Nebevî’ye ~3 km; taksiyle ~10 dk.', tipEn: '~3 km from Masjid al-Nabawi; ~10 min taxi.', art: 'mosque' },
  's-33': { sar: 'Yürüme (Mescit Yanı)', mid: null, tipTr: 'Güneybatı avlusundan 5 dk yürüme mesafesindedir.', tipEn: '5-min walk from SW courtyard.', art: 'mosque' },
  's-34': { sar: 'Yürüme (Mescit Yanı)', mid: null, tipTr: 'Gamâme Mescidi’nin hemen yanındadır.', tipEn: 'Right beside Masjid al-Ghamamah.', art: 'mosque' },
  's-35': { sar: 'Yürüme (Mescit Yanı)', mid: null, tipTr: 'Güneybatı avlusuna 5 dk yürüme mesafesindedir.', tipEn: '5-min walk from SW plaza.', art: 'mosque' },
  's-40': { sar: '30–45 SAR', mid: 38, tipTr: 'Medine’den Mekke’ye geçerken taksi veya otobüsle ~15 dk; hızlı trenle gidilecekse önce uğranabilir.', tipEn: '~15 min from Medina en route to Mecca by taxi/bus.', art: 'miqat' },
  's-41': { sar: '250–350 SAR (Gidiş-Dönüş)', mid: 300, tipTr: 'Medine’ye ~150 km; kafile otobüsü veya anlaşmalı günlük araçla ~2 saat.', tipEn: '~150 km from Medina; ~2 hrs by group bus or hired car.', art: 'uhud' },
  's-42': { sar: '300–450 SAR (Gidiş-Dönüş)', mid: 375, tipTr: 'Medine’ye ~170 km; tam gün rehberli araç/tur önerilir.', tipEn: '~170 km north of Medina; full-day guided car recommended.', art: 'uhud' },
  's-43': { sar: '200–300 SAR (Gidiş-Dönüş)', mid: 250, tipTr: 'Mekke’ye ~90 km (dağ yolu); anlaşmalı taksiyle ~1,5 saat.', tipEn: '~90 km from Mecca via mountain road; ~1.5 hrs by car.', art: 'hira' },
};

function defaultTransportFor(region: 'mekke' | 'medine' | 'siyer'): TransportMeta {
  if (region === 'mekke') {
    return {
      sar: '15–25 SAR',
      mid: 20,
      tipTr: 'Mescid-i Haram çevresinden kısa taksi veya yürüyüşle ulaşılır.',
      tipEn: 'Short taxi ride or walk from Masjid al-Haram area.',
      art: 'mosque',
    };
  }
  if (region === 'medine') {
    return {
      sar: '15–25 SAR',
      mid: 20,
      tipTr: 'Mescid-i Nebevî çevresinden taksi veya Uber/Careem ile ~10 dk.',
      tipEn: '~10 min by taxi or Uber/Careem from Masjid al-Nabawi.',
      art: 'quba',
    };
  }
  return {
    sar: '200–350 SAR (Gidiş-Dönüş)',
    mid: 275,
    tipTr: 'Şehir dışı siyer rotası; kafile aracı veya anlaşmalı özel araç önerilir.',
    tipEn: 'Intercity Siyer route; group bus or hired car recommended.',
    art: 'miqat',
  };
}

export const SIYER_PLACES: SiyerPlace[] = RAW_47.map(
  ([id, region, nameTr, nameEn, lat, lng, shortTr, shortEn, bodyTr, source]) => {
    const meta = CUSTOM_TRANSPORT[id] ?? defaultTransportFor(region);
    return {
      id,
      region,
      nameTr,
      nameEn,
      lat,
      lng,
      shortTr,
      shortEn,
      topics: [
        {
          headingTr: 'Tarihî ve Manevi Önemi',
          headingEn: 'Historical & Spiritual Significance',
          bodyTr,
          bodyEn: `${shortEn} Consult the reference below for full historical context.`,
        },
        {
          headingTr: 'Ziyaret Adabı ve Pratik İpuçları',
          headingEn: 'Visit Etiquette & Practical Tips',
          bodyTr:
            'Ziyarette sükûnet, dua ve salavatla bulunulur; ibadet niyetiyle güneşin dik olmadığı erken sabah veya ikindi sonrası saatler tercih edilmesi rahatlık sağlar.',
          bodyEn:
            'Visit with calmness, dua, and Salawat; early morning or late afternoon hours are most comfortable.',
        },
      ],
      source,
      estimatedTaxiSar: meta.sar,
      estimatedTaxiSarMid: meta.mid,
      transportTipTr: meta.tipTr,
      transportTipEn: meta.tipEn,
      artVariant: meta.art,
    };
  }
);
