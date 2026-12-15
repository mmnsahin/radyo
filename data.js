// Vaka verisi: "SON TORBA EYLÜL2023 - reviz" sunumundan (sorular slayttan, cevaplar konuşmacı notlarından).
// Boş cevap ("") = sunumda o soru için yazılı cevap yok.
window.GROUPS = [
  { id: "ped-toraks", name: "Pediatrik toraks" },
  { id: "plevra", name: "Plevra: effüzyon ve plak" },
  { id: "pnomotoraks", name: "Pnömotoraks" },
  { id: "pnomoni", name: "Pnömoni, konsolidasyon, silüet" },
  { id: "nodul", name: "Nodül ve kitle" },
  { id: "parankim", name: "Amfizem, bronşiektazi, interstisyel ve nodüler patern" },
  { id: "mediasten", name: "Mediasten, hilus, diyafram" },
  { id: "kardiyak", name: "Kardiyak" },
  { id: "kirik", name: "Kırıklar" },
  { id: "kemik-tumor", name: "Kemik tümörleri" },
  { id: "kemik-diger", name: "Metastaz, MM, metabolik ve romatolojik kemik" },
  { id: "uriner", name: "Üriner sistem" },
  { id: "gis", name: "GİS ve hepatobiliyer" },
  { id: "vaskuler", name: "Vasküler (DSA, BTA)" },
  { id: "meme", name: "Meme" },
  { id: "noro-beyin", name: "Nöroradyoloji: beyin" },
  { id: "noro-omurga", name: "Nöroradyoloji: omurga" },
  { id: "nukleer-kemik", name: "Nükleer tıp: kemik sintigrafisi" },
  { id: "nukleer-renal", name: "Nükleer tıp: renal sintigrafi" },
  { id: "nukleer-vq", name: "Nükleer tıp: V/Q sintigrafisi" },
  { id: "nukleer-mps", name: "Nükleer tıp: miyokard perfüzyon" },
  { id: "nukleer-tiroid", name: "Nükleer tıp: tiroid ve paratiroid" },
  { id: "nukleer-pet", name: "Nükleer tıp: PET/BT" }
];

window.CASES = [
  {
    n: 1, group: "gis", title: "Pnömoperiton",
    stem: "Epigastrik bölgede ani başlayan ağrısı olan 43 yaşında hasta",
    questions: [
      "Grafideki bulgular nelerdir?",
      "Tanınız nedir?",
      "Pnömoperitonda, sindirim kanalını opasifiye etmek için hangi kontrast madde kullanılır?"
    ],
    answers: [
      "Her iki hemidiafragma altında serbest hava",
      "Periton içinde hava (pnömoperiton)",
      "Suda çözünen iyotlu kontrast madde"
    ]
  },
  {
    n: 2, group: "pnomoni", title: "Orta lob patolojisi, silüet bulgusu",
    stem: "Öksürük ve nefes darlığı şikayeti olan hasta",
    questions: [
      "Grafide gördüğünüz patolojik bulgular nelerdir?",
      "Patoloji akciğerin hangi lobundadır? Nasıl anladınız?",
      "Hangi lobda olduğunu teyit etmek için ne yaparız?",
      "Yan grafide lezyonu gösteriniz."
    ],
    answers: [
      "Sağ parakardiyak infiltrasyon veya dansite artışı, yukarıda düzenli olarak minör fissür ile sınırlı, silüet bulgusu var (kalbin sağ kenarını silen dansite artışı)",
      "Orta lob",
      "Yan grafi",
      ""
    ]
  },
  {
    n: 3, group: "ped-toraks", title: "RDS tedavisi komplikasyonu",
    stem: "Respiratuar distres sendromu (RDS) tedavisi alan prematür bebek",
    questions: [
      "Grafideki bulgular nelerdir?",
      "RDS tedavisinin erken dönem komplikasyonları nelerdir?",
      "RDS tedavisinin geç dönem komplikasyonları nelerdir?"
    ],
    answers: [
      "RDS tedavi komplikasyonu ile ilişkili olarak sol akciğer hiperlüsen ve ekspanse, pulmoner interstisyel amfizem mevcut. Ayrıca solda pnömotoraks ve göğüs tüpü izleniyor. Mediasten yapıları sağa itilmiş. (Pnömotoraks, interstisyel amfizem ve mediastinal şifti mutlaka söylemesi gerekiyor.)",
      "Hava kaçakları en sık gözlenen komplikasyonlardır: pnömotoraks, pnömatosel, pulmoner interstisyel amfizem, pnömoperitoneum, pnömoperikardiyum, pnömomediastinum",
      "Lober amfizem, lokalize interstisyel amfizem, tekrarlayan solunum yolu enfeksiyonları, retrolental fibroplazi ve uzun süreli entübasyona bağlı subglottik stenoz"
    ],
    note: "Bu grafide pnömotoraksta tüp endikasyonları, sıvı veya hava için yerleştirilen tüplerin normal lokalizasyonları (genel olarak) da sorulabilir."
  },
  {
    n: 4, group: "ped-toraks", title: "Pnömomediastinum, timus",
    stem: "RDS tedavisi alan prematür, klinik tabloda kötüleşme mevcut",
    questions: [
      "Grafideki bulgular nelerdir?",
      "* ile işaretli yapı neye aittir?",
      "Sağlıklı bir çocukta timusun radyolojik görünümü nasıldır?"
    ],
    answers: [
      "Pnömotoraks solda, cilt altı amfizem solda, pnömomediastinum/perikardiyum (yüzen timus bulgusu ve diyafram devamlılığı var) (pnömotoraksı söylemesi şart değil)",
      "Timus bezi",
      "Dalgalı kontur (kosta basılarına bağlı), kardiyotimik çentik, yelken bulgusu"
    ]
  },
  {
    n: 5, group: "mediasten", title: "Arka mediastinal kitle",
    stem: "",
    questions: [
      "Grafideki anormalliği gösteriniz.",
      "Lezyon nerede yerleşmiştir?",
      "Mediastinal ve parankimal kitleleri birbirinden radyografik olarak nasıl ayırırız?",
      "Bu kitle ön mediastende mi, arka mediastende midir? Nasıl anladınız?",
      "Servikotorasik işareti tanımlayınız."
    ],
    answers: [
      "Sağ üst zonda mediastinal kitle",
      "Mediastinal",
      "Mediastinal kitleler mediastenle genellikle geniş açı yapar, akciğer kitleleri genellikle dar açı yapar.",
      "Arka mediastende: klaviküla üzerinde kalan bölümünün kenarı çok net",
      "PA grafide arka mediastinal kitlelerin klaviküla üzerinde kalan kısımlarının kenarı net olur, ön mediastinal kitlelerin ise belirsizdir."
    ]
  },
  {
    n: 6, group: "plevra", title: "Plevral plaklar",
    stem: "",
    questions: [
      "Patolojik bulguyu tanımlayınız.",
      "Plevral plaklar radyografilerde nasıl görünür?",
      "Akciğer patolojilerinin değerlendirilmesinde en duyarlı yöntem hangisidir?"
    ],
    answers: [
      "Plevral plaklar",
      "Çoban püskülü yaprağı görünümü, bilateral ekstrapulmoner opasiteler",
      "BT"
    ]
  },
  {
    n: 7, group: "plevra", title: "Bilateral plevral effüzyon",
    stem: "17 yaş kız, nefes darlığı ile geliyor",
    questions: [
      "Grafide gördüğünüz patolojiler nelerdir?",
      "Ayakta çekilen grafilerde plevral effüzyon bulgularını sıralayınız.",
      "Pozisyonları bakımından göğüs radyografilerini plevral effüzyon için duyarlılık bakımından en duyarlıdan en duyarsıza sıralayınız."
    ],
    answers: [
      "Her iki hemitoraksta üst kesimi konkav dansite artışı, kostofrenik ve kardiyofrenik sinüsler kapalı",
      "Diyaframın yükselmiş görünümü, diyaframın silinmesi, kostofrenik sinüs sığlaşması, menisküs bulgusu, masif effüzyonda opak hemitoraks ve mediastenin karşıya itilmesi",
      "Lateral dekübit, ayakta lateral, ayakta PA, yatarak"
    ]
  },
  {
    n: 8, group: "mediasten", title: "Hilus örtüsü (hilum overlay) bulgusu",
    stem: "",
    questions: [
      "Patolojik bulguyu gösteriniz ve tanımlayınız.",
      "Bu lezyon nerede? Hilusta mı, hilusun dışında mı?",
      "Hilusta olup olmadığını anlamak için ne yapardınız?",
      "Yan grafide lezyonu gösteriniz.",
      "BT'de lezyonu gösteriniz. Akciğerde mi, akciğer dışında mı?"
    ],
    answers: [
      "",
      "Hilum overlay sign'ı (hilus örtüsü bulgusu) söylemesi veya tarif etmesi beklenir. Hilus üzerine süperpoze ama hilus dışındaki bir kitlenin içinden hilus damarları görülebilir.",
      "",
      "",
      ""
    ]
  },
  {
    n: 9, group: "mediasten", title: "Morgagni hernisi",
    stem: "",
    questions: [
      "Patolojiyi tanımlayınız.",
      "Tanınız nedir?",
      "Konjenital diyafragma hernilerini ve yerleşim yerlerine göre farklılıklarını sıralayınız."
    ],
    answers: [
      "Kalp gölgesi üzerine süperpoze olan hava içerikli lezyon",
      "Diyafragma hernisi (Morgagni)",
      "Bochdalek (%95, posterolateral yerleşimli, doğumda genelde semptomatik), Morgagni (%5, anterior yerleşimli), santral defektler (daha çok konotrunkal ağır kalp anomalileri ile birlikte)"
    ],
    note: "Burada dilenirse diğer diyafram hernileri de sorulabilir (hiyatal herniler (özefagus ve mide) ve travmatik)."
  },
  {
    n: 10, group: "plevra", title: "Plevral effüzyon",
    stem: "",
    questions: [
      "Tanınız nedir?",
      "Ayakta çekilen grafilerde plevral effüzyon bulgularını sıralayınız.",
      "Effüzyon subpulmonik olduğunda PA grafide neler görülür?",
      "Effüzyonun fissür içinde olduğunu nasıl anlarız?"
    ],
    answers: [
      "Plevral effüzyon",
      "Diyaframın yükselmiş görünümü, diyaframın silinmesi, kostofrenik sinüs sığlaşması, menisküs bulgusu, masif effüzyonda opak hemitoraks ve mediastenin karşıya itilmesi",
      "Yalancı diyafram yükselmesi, yalancı diyafram düzleşmesi, diyafram kubbesinin laterale kaymış izlenimi vermesi",
      "Yan grafi ile PA'yı karşılaştırarak"
    ]
  },
  {
    n: 11, group: "pnomoni", title: "Orta lob pnömonisi (tedavi öncesi ve sonrası)",
    stem: "Ateş ve öksürük şikayeti ile gelen hastanın PA akciğer grafileri (solda tedavi öncesi, sağda tedavi sonrası)",
    questions: [
      "Tedavi öncesi çekilen grafideki patolojik bulguları tanımlayınız. Tedavi ile değişiklik olmuş mudur?",
      "Patoloji akciğerin hangi lobundadır? Nasıl anladınız?",
      "Hangi lobda olduğunu teyit etmek için ne yaparız?",
      "Pnömoni ile atelektazi arasındaki farklar nelerdir?",
      "Lober pnömoni ile bronkopnömoni arasındaki farklar nelerdir?"
    ],
    answers: [
      "Sağ akciğer alt zonda sağ kalp sınırını silen yoğunluk artışı, tedavi ile gerilemiştir (pnömoni)",
      "Orta lobda, sağ kalp kenarı silinmiş (silüet bulgusu)",
      "Yan grafi",
      "Pnömonide kenarlar belirsiz (fissürler sınırlanmamışsa), atelektazide kenarlar keskin, atelektazide hacim kaybı bulguları olabilir, radyografide atelektazide hava bronkogramı nadir, pnömonide daha sık",
      "Lober pnömoni daha homojen; bronkopnömoni daha heterojen ve multifokal küçük konsolidasyonlar var"
    ]
  },
  {
    n: 12, group: "pnomotoraks", title: "Sağ pnömotoraks",
    stem: "14 yaş erkek, ani başlayan göğüs ağrısı",
    questions: [
      "Radyografideki patolojileri gösteriniz ve tanımlayınız.",
      "Pnömotoraksın ayakta PA grafideki bulgularını sıralayınız.",
      "Pnömotoraksın görüntülenmesinde hangi yöntemler kullanılır?",
      "Pnömotoraksta BT'ye hangi durumlarda gereksinim duyulur?"
    ],
    answers: [
      "Sağ pnömotoraks, sağ akciğerde hacim azalmasına bağlı dansite artışı",
      "Viseral plevraya ait beyaz çizgi ve bunun periferinde avasküler alan, bazen kompresif atelektaziye bağlı dansite artışı, hava-sıvı seviyesi, tansiyon pnömotoraksta mediastende karşı tarafa, diyaframda aşağıya itilme",
      "Akciğer grafileri, BT",
      "Tekrarlayan pnömotorakslarda altta yatan akciğer hastalığını (kistler, kaviter lezyonlar, bül/blebler) araştırmak"
    ]
  },
  {
    n: 13, group: "mediasten", title: "Sol hiler genişleme",
    stem: "",
    questions: [
      "Radyografik bulguları gösteriniz ve tanımlayınız.",
      "Tek taraflı hiler büyüme nedenlerini sıralayınız.",
      "Çift taraflı hiler büyüme nedenlerini sıralayınız."
    ],
    answers: [
      "Sol hiler genişleme",
      "Akciğer kanseri, lenfadenopatiler (çocuklarda tüberküloz lenfadeniti), pulmoner arter anevrizmaları, çekim hatası (rotasyon)",
      "Sarkoidoz, lenfoma, lösemi, metastazlar, tüberküloz, pulmoner hipertansiyon"
    ]
  },
  {
    n: 14, group: "nodul", title: "Kalsifik nodül ve sol alt lob pnömonisi",
    stem: "Aynı hastaya ait PA akciğer grafisi ve toraks BT kesiti",
    questions: [
      "Bulguları gösteriniz ve tanımlayınız.",
      "PA akciğer grafisinde kalp arkasında kalan bir opasiteyi daha iyi görmek için neye gereksinim duyarsınız?",
      "Tek akciğer nodülünde benignite olasılığını artıran özellikler nelerdir?"
    ],
    answers: [
      "Sağ üst lobda kalsifik nodül, sol akciğerde alt lobda pnömonik konsolidasyon",
      "Lateral grafi",
      "Küçük, düzgün kenarlı, tam kalsifikasyon, merkezi dens kalsifikasyon, lameller kalsifikasyon, patlamış mısır tarzında kalsifikasyon, 2 yıl takipte büyüme olmaması, BT'de yağ içeriği, PET negatifliği, çok hızlı büyüme (EN AZ 4'ÜNÜ SÖYLEMESİ GEREK)"
    ]
  },
  {
    n: 15, group: "plevra", title: "Fissür içi effüzyon",
    stem: "",
    questions: [
      "Grafideki bulgular nelerdir?",
      "Fissür içi effüzyon en çok hangi durumda görülür?",
      "Fissür içi effüzyon en çok hangi fissürde görülür?"
    ],
    answers: [
      "Minör ve majör fissürde effüzyona bağlı lens şeklinde opasiteler, minör fissürdeki opasite fissürde kuyruk şeklinde devam ediyor.",
      "Kalp yetmezliğinde",
      "Minör fissürde"
    ]
  },
  {
    n: 16, group: "parankim", title: "Amfizem",
    stem: "",
    questions: [
      "Grafideki bulgular nelerdir?",
      "Amfizemin radyografik bulguları nelerdir?",
      "Amfizemde sıkça kullanılan görüntüleme yöntemlerini sıralayınız."
    ],
    answers: [
      "Akciğer lüsensisinde artış, periferik damarlarda incelme, düşük ve düz diyaframlar, küçük kalp",
      "Geniş hiperlüsent akciğerler, aşağı konumlu diyaframlar (7. kostanın altında), diyaframlarda düzleşme, kostofrenik açılarda genişleme, kostalarda yataylaşma, mediastende küçülme, periferal damarların sayı ve boyutlarında azalma, büller, retrosternal mesafede genişleme, pulmoner hipertansiyon gelişirse hiluslarda belirginleşme",
      "Akciğer grafileri, BT"
    ]
  },
  {
    n: 17, group: "parankim", title: "Amfizem",
    stem: "",
    questions: [
      "Grafideki anormallikleri tanımlayınız ve gösteriniz.",
      "Tanınız nedir?",
      "Amfizemin radyografik bulguları nelerdir?"
    ],
    answers: [
      "Üst zonlarda lüsensi artışı, diyaframda düzleşme",
      "Amfizem",
      "Hacim artışı, lüsensi artışı, diyaframlarda aşağıya itilme ve düzleşme, damarlarda azalma, distorsiyon, yan grafide ön arka çapta artış, yan grafide retrosternal mesafede genişleme, büller, damla kalp, pulmoner hipertansiyon varsa santral pulmoner arterlerde genişleme"
    ]
  },
  {
    n: 18, group: "parankim", title: "Yaygın retiküler patern",
    stem: "",
    questions: [
      "Grafideki bulgu nedir?",
      "İnterstisyel hastalıkların radyografik bulguları nelerdir?"
    ],
    answers: [
      "Yaygın retiküler patern",
      "Akciğer hacimlerinde azalma, retiküler veya retikülonodüler gölgeler"
    ]
  },
  {
    n: 19, group: "plevra", title: "Asbest plakları",
    stem: "",
    questions: [
      "Tanınız nedir?",
      "Asbest plakları radyografilerde nasıl görülür?",
      "Asbest plaklarında başka hangi yöntemler kullanılabilir?"
    ],
    answers: [
      "Asbest plakları",
      "Alt zonları daha çok tutan, apekslerin ve kostofrenik sinüslerin korunduğu, iki taraflı ekstrapulmoner opasiteler. Çoban püskülü yaprağı görünümü olabilir.",
      "BT veya MR inceleme kullanılır, BT incelemede kalsifikasyonlar daha iyi gösterilir."
    ]
  },
  {
    n: 20, group: "kardiyak", title: "Kalp yetmezliği, alveolar ödem",
    stem: "Kalp yetmezliği nedeni ile takip edilmekte olan hasta, PA akciğer grafisi",
    questions: [
      "PA akciğer grafisinde gördüğünüz patolojik bulguları tanımlayınız. Ayırıcı tanıda neler düşünürsünüz?",
      "Kalp yetmezliğinde görülebilecek radyografik bulgular nelerdir?",
      "Kardiyotorasik oran nasıl ölçülür ve erişkin/çocuklar için normal değerler nelerdir?"
    ],
    answers: [
      "Bilateral alveolar ödem; perihiler konsolidasyon alanları, yarasa kanadı/kelebek görünümü. Pnömoni, hemoraji düşünülebilir.",
      "Redistribüsyon, kardiyomegali, mediastende genişleme, plevral effüzyon, interstisyel ödem, alveolar ödem",
      "%50, %60"
    ]
  },
  {
    n: 21, group: "mediasten", title: "Sol hemidiyafram yükselmesi",
    stem: "",
    questions: [
      "Grafideki anormallikleri gösteriniz.",
      "Diyafram yükselmesinin nedenlerini sıralayınız.",
      "Diyaframın normal radyografik görünümü nasıldır? (Kostalara göre düzeyleri, birbirlerine göre konumları, konturları)",
      "Mide ve kolon gazını gösteriniz. Hangi durumda mide gazı-akciğer mesafesi artar?"
    ],
    answers: [
      "Sol hemidiyaframda yükselme, kalpte sağa itilme, sol akciğerde bant opasite",
      "Frenik sinir felci, evantrasyon, atelektazi, hepatomegali, subfrenik kitle",
      "Midklaviküler çizgide 5. ve 7. kosta ön uçları arasında, sağ diyafram soldan birkaç cm yüksekte, diyafram konturları net seçilmeli (kalp altı hariç)",
      "Subpulmonik effüzyon (sol taraflı)"
    ]
  },
  {
    n: 22, group: "parankim", title: "Kistik bronşiektazi",
    stem: "",
    questions: [
      "Radyografideki anormallikleri tanımlayınız ve gösteriniz.",
      "Bronşiektazinin radyografik bulguları nelerdir?",
      "Bronşiektazide en başarılı radyolojik yöntem hangisidir?"
    ],
    answers: [
      "Sağ üst zonda kistik bronşiektazi (ve içerisinde fokal bir opasite), kardiyomegali, inen aortada genişleme, sol kostofrenik sinüste sığlaşma",
      "Ekmek içi görünümü, tren rayı bulgusu",
      "YRBT"
    ]
  },
  {
    n: 23, group: "parankim", title: "Yaygın mikronodüler patern",
    stem: "",
    questions: [
      "Grafideki temel patern nedir?",
      "Yaygın mikronodüler görünümde neler düşünülür?"
    ],
    answers: [
      "Yaygın mikronodüler patern",
      "Milier tüberküloz, milier metastaz, sarkoidoz, pnömokonyozlar"
    ]
  },
  {
    n: 24, group: "pnomoni", title: "Sağ alt lob pnömonisi",
    stem: "",
    questions: [
      "Grafilerdeki bulgular nedir? Patoloji nerede yerleşmiştir?",
      "Tanınız ne olabilir?",
      "Pnömoni ve plevral effüzyon arasındaki radyografik farklar nelerdir?"
    ],
    answers: [
      "Sağ alt lobda konsolidasyon, kalp konturunu silmiyor ve yan grafide aşağıya doğru gittikçe artması gereken radyolüsensi bulgusu kaybolmuş, tam tersine dansite artışı var",
      "Sağ alt lob pnömonisi",
      "Pnömoni belirsiz kenarlıdır, herhangi bir yerleşimde görülebilir, hava bronkogramları içerebilir, genellikle kitle etkisi göstermez. Plevral effüzyon alt zonda yerleşir, keskin kenarlıdır (menisküs bulgusu), hava bronkogramı içermez, masifse mediasteni karşı tarafa itebilir."
    ]
  },
  {
    n: 25, group: "pnomotoraks", title: "Basınçlı pnömotoraks",
    stem: "",
    questions: [
      "Grafideki bulgular nelerdir?",
      "Basit pnömotoraks mı, basınçlı pnömotoraks mı?",
      "Basınçlı pnömotoraksın bulguları nedir?"
    ],
    answers: [
      "Pnömotoraks, kalpte ve diyaframda itilme",
      "Basınçlı pnömotoraks",
      "Mediastende karşıya itilme, diyaframda aşağı itilme. Acilen tüp drenajı gerekir."
    ]
  },
  {
    n: 26, group: "plevra", title: "Sol plevral effüzyon, santral venöz kateter",
    stem: "",
    questions: [
      "Radyografideki anormallikleri tanımlayınız.",
      "Pozisyonları bakımından göğüs radyografilerini plevral effüzyon için duyarlılık bakımından en duyarlıdan en duyarsıza sıralayınız.",
      "Sağda gördüğünüz kateter nedir? Hangi yolla ilerletilmiştir?"
    ],
    answers: [
      "Solda plevral effüzyon, sağda santral venöz kateter",
      "Lateral dekübit, ayakta lateral, ayakta PA, yatarak",
      "Subklavyen ven, vena kava superior, sağ atrium"
    ]
  },
  {
    n: 27, group: "mediasten", title: "Hiluslar, sağ hiler büyüme",
    stem: "",
    questions: [
      "Hiluslarda hangi anatomik oluşumlar vardır?",
      "Hilusların normal radyografik görünümünü tanımlayınız.",
      "Bu hastanın hilusları nasıldır?",
      "Tek taraflı hiler büyüme nedenleri nelerdir?"
    ],
    answers: [
      "Pulmoner arter ve venler, bronşlar",
      "Sol sağdan biraz yukarıda; iki hilus benzer boyut ve dansitede",
      "Sağ hilus büyük ve dens",
      "Lenfadenopati, kitle, nadiren pulmoner arter anevrizması"
    ]
  },
  {
    n: 28, group: "pnomotoraks", title: "Sol pnömotoraks",
    stem: "",
    questions: [
      "Radyografik anormallikleri gösteriniz ve tanınızı söyleyiniz.",
      "Pnömotoraksın radyografik bulguları nelerdir?",
      "Pnömotoraksı sınıflandırınız.",
      "Basınçlı pnömotoraksın bulgularını anlatınız."
    ],
    answers: [
      "Sol pnömotoraks",
      "Viseral plevraya ait dens çizgi, pnömotoraksa ait lüsensi",
      "Basit ve basınçlı (açık ve kapalı da diyebilir)",
      "Mediastende karşıya, diyaframda aşağıya itilme"
    ]
  },
  {
    n: 29, group: "pnomoni", title: "Sağ parakardiyak opasite, silüet işareti",
    stem: "",
    questions: [
      "Grafideki anormalliği gösteriniz.",
      "Silüet işaretini tanımlayınız.",
      "Silüet işareti diyafram, sağ kalp kenarı ve sol kalp kenarı için pozitifse anlamı nedir?"
    ],
    answers: [
      "Sağ parakardiyak opasite (neler olabileceği sorulabilir, yağ yastığı vs.)",
      "Normalde görülmesi gereken anatomik kenarın komşu patoloji tarafından silinmesi",
      "Diyafram: alt lob, sağ kalp kenarı: orta lob, sol kalp kenarı: lingula"
    ]
  },
  {
    n: 30, group: "nodul", title: "Sol akciğerde soliter nodül",
    stem: "",
    questions: [
      "Radyografideki anormalliği gösteriniz.",
      "Tek akciğer nodülünde benign-malign ayrımı nasıl yapılır?"
    ],
    answers: [
      "Sol hemitoraksta nodül (lokasyon ve özelliklerini tanımlamalı)",
      "Benignler genellikle küçük ve düzgün kenarlı, malignler büyük ve düzensiz kenarlı. Büyüme hızı, kalsifikasyon vs.den bahsetmesi gerekir."
    ]
  },
  {
    n: 31, group: "nodul", title: "Sağ akciğerde spiküle kitle",
    stem: "",
    questions: [
      "Akciğer grafisindeki anormalliği gösteriniz.",
      "Tek akciğer nodülünde benign-malign ayrımı nasıl yapılır?",
      "Bu nodül sizce benign mi malign mi?"
    ],
    answers: [
      "Sağ hemitoraksta spiküle kitle (lokasyon ve özelliklerini tanımlamalı)",
      "",
      ""
    ]
  },
  {
    n: 32, group: "kardiyak", title: "Opere kalp, kardiyomegali",
    stem: "Kardiyoloji polikliniğine kontrole gelen 65 yaşında hasta",
    questions: [
      "Grafideki bulguları tanımlayınız.",
      "Sağlıklı erişkinlerde PA akciğer grafisinde kalp boyutu ve akciğer damarlanması nasıl olmalıdır?",
      "Konjestif kalp yetmezliğinin radyografik bulgularını anlatınız."
    ],
    answers: [
      "Mediastende genişleme, aort topuzunda belirginleşme, sütür materyalleri, kalp boyutlarında artış, üst zonlarda damarlanma artışı",
      "KTO < %50, alt zonlarda daha fazla ve daha belirgin damarlar",
      "Mediastende genişleme, kalpte büyüme, akciğer damarlanmasında redistribüsyon, interstisyel ödem, alveolar ödem, plevral sıvı"
    ]
  },
  {
    n: 33, group: "parankim", title: "Yaygın küçük nodüller ve kardiyomegali",
    stem: "",
    questions: [
      "Radyografideki anormallikleri tanımlayınız.",
      "Yaygın küçük nodüller en sık hangi hastalıklarda görülür?",
      "Kardiyomegali radyografilerde nasıl değerlendirilir?"
    ],
    answers: [
      "Yaygın küçük nodüller, kardiyomegali, konsolidasyon",
      "Metastaz, miliyer tüberküloz, sarkoidoz, pnömokonyoz",
      "Kardiyotorasik oranın nasıl ölçüldüğünü anlatması beklenir"
    ]
  },
  {
    n: 34, group: "kardiyak", title: "ICD/pacemaker elektrotları",
    stem: "",
    questions: [
      "İki yönlü akciğer grafisinde mediasten kenarlarını oluşturan yapıları tanımlayınız.",
      "Ok ve ok başları ile işaretlenmiş olan ICD-pacemaker elektrotları nerede sonlanmaktadır?",
      "Teleradyografi nedir?",
      "Kardiyotorasik oran nasıl hesaplanır? Normal değeri nedir?"
    ],
    answers: [
      "Yapıları tanımlaması",
      "Sağ ventrikül, sağ atriyum, sol ventrikül",
      "180 cm'den çekilmiş PA akciğer grafisidir",
      "%50"
    ]
  },
  {
    n: 35, group: "kardiyak", title: "Soldan sağa şantlı KKH",
    stem: "Nefes darlığı şikayeti ve konjenital kalp hastalığı öyküsü olan 30 yaşında hasta",
    questions: [
      "Grafilerdeki bulguları tanımlayınız.",
      "Konjenital kalp hastalıklarını sınıflandırınız.",
      "Bu hastada hangi tür bir konjenital kalp hastalığı düşünürsünüz?"
    ],
    answers: [
      "Sağ ventrikül ve sağ atrium boyutlarında artış, pulmoner konusta belirginleşme, santralde daha belirgin olmak üzere pulmoner damarlarda genişleme",
      "Artmış AC kanlanması, azalmış AC kanlanması, normal AC kanlanması ile seyreden KKH",
      "Soldan sağa şantlı, artmış AC kanlanması olan grup (VSD, ASD, PDA)"
    ]
  },
  {
    "n": 36,
    "group": "kardiyak",
    "title": "Siyanotik KKH, Fallot tetralojisi",
    "stem": "Doğumdan beri siyanotik olan çocuk hasta",
    "questions": [
      "Grafideki bulguları tanımlayınız.",
      "Konjenital kalp hastalıklarını sınıflandırınız.",
      "Bu hastada hangi tür bir konjenital kalp hastalığı düşünürsünüz?"
    ],
    "answers": [
      "Sağ ventrikül hipertrofisine ikincil kalbin apeksi yukarı çıkmış, aort topuzu sağda, pulmoner konus konkav, akciğer damarlanması azalmış",
      "Artmış AC kanlanması, azalmış AC kanlanması, normal AC kanlanması ile seyreden KKH",
      "Azalmış akciğer kanlanması ile seyreden KKH, Fallot tetralojisi"
    ]
  },
  {
    "n": 37,
    "group": "kardiyak",
    "title": "Perikardiyal efüzyon",
    "stem": "Nefes darlığı ve egzersiz kapasitesinin giderek azalması şikayeti olan 40 yaşında hasta",
    "questions": [
      "Grafideki bulguları tanımlayınız.",
      "Perikardiyal efüzyonun radyografik bulgularını anlatınız.",
      "Perikardiyal efüzyon tanısı ve ayırıcı için hangi görüntüleme yöntemleri kullanılabilir?"
    ],
    "answers": [
      "Kalp boyutlarında “sürahi” şeklinde artış",
      "Kalp boyutlarında simetrik ve ani artış, en büyük transvers çapın kardiyofrenik sinüsün hemen üstünde olması, kalp kenarlarının düzleşmesi ve keskinleşmesi",
      "EKO, BT, MRG"
    ]
  },
  {
    "n": 38,
    "group": "kardiyak",
    "title": "Konjestif kalp yetmezliği",
    "stem": "Nefes darlığı şikayeti olan 75 yaşında hasta",
    "questions": [
      "Grafi üzerinde mediasten ve kalp kenarlarını oluşturan yapıları tanımlayınız.",
      "Patolojik bulguları tanımlayınız.",
      "Konjestif kalp yetmezliğinin radyografik bulgularını tanımlayınız.",
      "İnterstisyel ödemin radyografik bulgularını anlatınız."
    ],
    "answers": [
      "Sağ atrium, çıkan aort, SVK, aort topuzu, pulmoner konus, sol ventrikül",
      "Kardiyomegali, mediastende genişleme, akciğer damarlanmasında artma, damar keskinliğinin azalması, septal kalınlaşmalar",
      "Mediastende genişleme, kalpte büyüme, akciğer damarlanmasında redistribüsyon, interstisyel ödem, alveolar ödem, plevral sıvı",
      "Damar keskinliğinin azalması, peribronşiyal kılıflanma, interlobüler septal kalınlaşmalar (Kerley A, B, C çizgileri)"
    ]
  },
  {
    "n": 39,
    "group": "kirik",
    "title": "Distal radius kırığı, ligaman yırtığı",
    "stem": "38 yaşında kadın, düşme sonrası eklemde ağrı ve hareket kısıtlılığı",
    "questions": [
      "PA ve lateral grafide gördüğünüz patolojik bulguları tanımlayınız.",
      "Grafide karpal kemikleri gösteriniz.",
      "Ligaman yırtığı kuşkusunda hangi görüntüleme yöntemi kullanılır?"
    ],
    "answers": [
      "Distal radiusta fraktür",
      "Radialden ulnar tarafa doğru proksimalde: skafoid, lunat, triquetrum, pisiforme; distalde: trapezium, trapezoideum, kapitatum, hamatum",
      "MR"
    ]
  },
  {
    "n": 40,
    "group": "kirik",
    "title": "Distal radius kırığı, kırık komplikasyonları",
    "stem": "33 yaşında kadın, düşme sonrası eklemde ağrı ve hareket kısıtlılığı",
    "questions": [
      "PA ve lateral grafide gördüğünüz patolojik bulguları tanımlayınız.",
      "Grafide karpal kemikleri gösteriniz.",
      "Kırık komplikasyonlarını anlatınız."
    ],
    "answers": [
      "Distal radiusta fraktür",
      "Radialden ulnar tarafa doğru proksimalde: skafoid, lunat, triquetrum, pisiforme; distalde: trapezium, trapezoideum, kapitatum, hamatum",
      "Erken dönem: nörovasküler hasar; viseral organ hasarı, pnömotoraks; hemartroz; rabdomyoliz; açık kırıklarda lokal yumuşak doku enfeksiyonu ve cilt laserasyonu; yağ embolisi; şok; kompartman sendromu. Geç dönem: geç union; malunion; non-union; eklem kontraktürleri; myozitis ossifikans; avasküler nekroz; refleks sempatik distrofi; osteomyelit; büyüme bozuklukları ve deformite."
    ]
  },
  {
    "n": 41,
    "group": "kirik",
    "title": "Distal radius kırığı, kırık tipleri",
    "stem": "59 yaşında kadın, ev içinde düşme sonrası eklemde ağrı ve hareket kısıtlılığı",
    "questions": [
      "Bir kemik veya eklem grafisini değerlendirirken temel olarak nelere dikkat edersiniz?",
      "PA ve lateral grafide gördüğünüz patolojik bulguları tanımlayınız.",
      "Grafide karpal kemikleri gösteriniz.",
      "Kırık çeşitlerini anlatınız."
    ],
    "answers": [
      "",
      "Distal radiusta fraktür",
      "Radialden ulnar tarafa doğru proksimalde: skafoid, lunat, triquetrum, pisiforme; distalde: trapezium, trapezoideum, kapitatum, hamatum",
      "Yaş ağaç kırığı (inkomplet kırık), transvers kırık, oblik kırık, kompresyon kırığı, parçalı kırık; açık / kapalı kırıklar; patolojik kırık / kompresyon kırığı / stres-yorgunluk kırıkları"
    ]
  },
  {
    "n": 42,
    "group": "kemik-tumor",
    "title": "Proksimal radiusta malign kitle (Ewing sarkomu)",
    "stem": "27 yaşında erkek, ön kol proksimalde ağrı-şişlik",
    "questions": [
      "Dirsek eklemini oluşturan kemikleri gösteriniz.",
      "AP ve yan dirsek grafisinde gördüğünüz kemik lezyonunu tanımlayınız.",
      "Benign/malign lezyon ayırıcı tanısında nelere dikkat edilir?",
      "Lezyonun malign mi benign mi olduğunu düşünüyorsunuz?",
      "Malign kemik tümörlerinde lokal evrelendirme hangi görüntüleme yöntemi ile yapılır?"
    ],
    "answers": [
      "Humerus, radius, ulna",
      "Proksimal radiusta malign kitle, korteks harabiyeti, yumuşak doku komponenti",
      "Korteks bütünlüğü, periost reaksiyonu, yumuşak doku komponenti, litik lezyonlarda geçiş zonunun geniş veya dar olması, uzun kemiklerde kemiğin uzun aksına paralel / dik büyüme paterni, hasta yaşı ve lezyonun yerleşim yeri, klinikte ağrı olup olmaması",
      "Malign",
      "MR"
    ],
    "note": "Sunumda: Ewing sarkomlu olgu."
  },
  {
    "n": 43,
    "group": "kemik-tumor",
    "title": "Ekzositoz",
    "stem": "",
    "questions": [
      "Diz eklem grafisinde gördüğünüz patolojileri tanımlayınız.",
      "Tanınız nedir?"
    ],
    "answers": [
      "Ekzositozu tanımlaması gerekir",
      ""
    ],
    "note": "Sunumdaki tek cevap notu: “Ekzositozu tanımlaması gerekir”."
  },
  {
    "n": 44,
    "group": "kemik-tumor",
    "title": "Distal femur osteosarkomu",
    "stem": "16 yaşında erkek, dizde ağrı ve şişlik",
    "questions": [
      "AP ve yan diz grafisinde gördüğünüz kemik lezyonunu tanımlayınız.",
      "Benign/malign lezyon ayırıcı tanısında nelere dikkat edilir?",
      "Lezyonun malign mi benign mi olduğunu düşünüyorsunuz?",
      "Malign kemik tümörlerinde lokal evrelendirme hangi görüntüleme yöntemi ile yapılır?"
    ],
    "answers": [
      "Distal femurda osteosarkom: distal femur metafizer bölgesinde oseöz matriksli (sklerotik), güneş ışını ve Codman üçgeni tarzında agresif periost reaksiyonu olan, yumuşak doku komponenti bulunan malign özellikte kitle lezyonu",
      "Korteks bütünlüğü, periost reaksiyonu, yumuşak doku komponenti, litik lezyonlarda geçiş zonunun geniş veya dar olması, uzun kemiklerde kemiğin uzun aksına paralel / dik büyüme paterni, hasta yaşı ve lezyonun yerleşim yeri, klinikte ağrı olup olmaması",
      "Malign",
      "MR"
    ]
  },
  {
    "n": 45,
    "group": "kemik-diger",
    "title": "Sklerotik vertebra metastazları",
    "stem": "50 yaşında kadın, meme kanseri",
    "questions": [
      "AP lumbosakral grafide gördüğünüz patolojik bulguları tanımlayınız.",
      "Sklerotik metastaz hangi tümör metastazlarında sıktır?",
      "Metastaz taramasında hangi görüntüleme yöntemi kullanılır?",
      "Bilinen malignitesi olan olguda omurilik basısını en iyi hangi görüntüleme yöntemi gösterir?"
    ],
    "answers": [
      "Multipl seviyede vertebralarda sklerotik metastazlar, vertebralarda kompresyonlar",
      "Prostat ve meme ca",
      "Sintigrafi / PET-BT",
      "MRG"
    ],
    "note": "Slaytta direkt grafi ile koronal ve sagittal reformat BT görüntüleri var."
  },
  {
    "n": 46,
    "group": "kemik-diger",
    "title": "Ankilozan spondilit",
    "stem": "Bel ve sırt ağrısı, hareket kısıtlılığı, sabah tutukluğu olan 38 yaşında erkek",
    "questions": [
      "AP ve yan lumbosakral grafilerde gördüğünüz patolojik bulguları tanımlayınız.",
      "HLA B-27(+) olduğu bilinen hastada tanınız nedir?",
      "Bu hastalığı düşündüğünüz bir hastada ilk olarak hangi eklem grafisini istemelisiniz?"
    ],
    "answers": [
      "Lomber aksta düzleşme, sindezmofit formasyonu, ligament kalsifikasyonu, osteopeni, vertebralarda yükseklik kaybı",
      "Ankilozan spondilit",
      "Sakroilyak eklem grafisi"
    ]
  },
  {
    "n": 47,
    "group": "kemik-diger",
    "title": "Femur metastazı ve patolojik kırık",
    "stem": "Uylukta ağrı şikayeti ile gelen 55 yaşında kadın hastanın 5 gün arayla çekilen femur grafileri",
    "questions": [
      "Her iki grafide gördüğünüz patolojik bulguları tanımlayınız.",
      "Travma öyküsü yok ve hasta meme kanseri ile izleniyorsa tanınız nedir?",
      "Kırık komplikasyonları nelerdir?",
      "Metastaz taramasında hangi görüntüleme yöntemi kullanılır?"
    ],
    "answers": [
      "Femur diyafizinde multipl, bir kısmı intrakortikal litik lezyonlar",
      "Kemik metastazı ve bunlara bağlı patolojik kırık",
      "Erken dönem: nörovasküler hasar; viseral organ hasarı, pnömotoraks; hemartroz; rabdomyoliz; açık kırıklarda lokal yumuşak doku enfeksiyonu ve cilt laserasyonu; yağ embolisi; şok; kompartman sendromu. Geç dönem: geç union; malunion; non-union; eklem kontraktürleri; myozitis ossifikans; avasküler nekroz; refleks sempatik distrofi; osteomyelit; büyüme bozuklukları ve deformite.",
      "Sintigrafi / PET-BT"
    ]
  },
  {
    "n": 48,
    "group": "kemik-tumor",
    "title": "Distal femur osteosarkomu (2)",
    "stem": "",
    "questions": [
      "AP ve yan diz grafisinde gördüğünüz kemik lezyonunu tanımlayınız.",
      "Benign/malign lezyon ayırıcı tanısında nelere dikkat edilir?",
      "Lezyonun malign mi benign mi olduğunu düşünüyorsunuz?",
      "Malign kemik tümörlerinde lokal evrelendirme hangi görüntüleme yöntemi ile yapılır?"
    ],
    "answers": [
      "Distal femurda osteosarkom: distal femur metafizer bölgesinde oseöz matriksli (sklerotik), güneş ışını ve Codman üçgeni tarzında agresif periost reaksiyonu olan, yumuşak doku komponenti bulunan malign özellikte kitle lezyonu",
      "Korteks bütünlüğü, periost reaksiyonu, yumuşak doku komponenti, litik lezyonlarda geçiş zonunun geniş veya dar olması, uzun kemiklerde kemiğin uzun aksına paralel / dik büyüme paterni, hasta yaşı ve lezyonun yerleşim yeri, klinikte ağrı olup olmaması",
      "Malign",
      "MR"
    ]
  },
  {
    "n": 49,
    "group": "kemik-diger",
    "title": "Multipl myelom (lateral kafa grafisi)",
    "stem": "Yaygın kemik ağrısı, ALP ve LDH yüksekliği, böbrek fonksiyonlarında bozukluk nedeniyle araştırılan 62 yaşında hasta",
    "questions": [
      "Lateral kafa grafisinde gördüğünüz patolojik bulguları tanımlayınız ve hangi kalvarial kemiklerde olduğunu söyleyiniz.",
      "Metastaz taramasında hangi görüntüleme yöntemi kullanılır?",
      "Hastanın kemik sintigrafisi (-) ise tanınız nedir?"
    ],
    "answers": [
      "Multipl myelom olgusu",
      "Metastaz taraması için kemik sintigrafisi ve/veya PET-BT",
      "Multipl myelom"
    ]
  },
  {
    "n": 50,
    "group": "kemik-diger",
    "title": "Kafada litik lezyonlar, multipl myelom",
    "stem": "59 yaşında hasta, yaygın kemik ağrıları, hiperkalsemi (+)",
    "questions": [
      "AP ve yan kafa grafisinde gördüğünüz patolojik bulguları tanımlayınız ve hangi kalvarial kemiklerde olduğunu söyleyiniz.",
      "Ayırıcı tanıda hangi hastalıkları düşünürsünüz?",
      "Metastaz taramasında hangi görüntüleme yöntemi kullanılır?",
      "Hastanın kemik sintigrafisi (-) ise tanınız nedir?"
    ],
    "answers": [
      "Litik lezyonlar",
      "Multipl myelom, metastaz",
      "Metastaz tarama için sintigrafi",
      "Sintigrafi negatif olguda multipl myelom"
    ]
  }
];
