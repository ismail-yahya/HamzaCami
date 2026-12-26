import type { CreateGuestEventInput } from '@/db/repositories/events-repo';
import type { CreateGuestScholarInput } from '@/db/repositories/scholars-repo';
import type { CreateLectureSeriesInput } from '@/db/repositories/series-repo';

/**
 * Default lecture series data used both by `scripts/seed-dev.ts` and as an
 * automatic runtime fallback when the database is empty or unavailable.
 */
export const DEFAULT_LECTURE_SERIES: CreateLectureSeriesInput[] = [
  {
    title: {
      ar: 'منازل السلوك إلى ملك الملوك',
      tr: 'Meliklerin Melikine Sülûk Menzilleri',
      en: 'Stations of the Spiritual Journey',
    },
    teacherName: {
      ar: 'أ. د. مصطفى مخدوم',
      tr: 'Prof. Dr. Mustafa Mahdum',
      en: 'Prof. Dr. Mustafa Makhdoum',
    },
    coverImage: '/images/makhdoum.webp',
    playlistUrl: 'https://www.youtube.com/playlist?list=PLHAxEgqw-kMg',
    description: {
      ar: 'رحلة في منازل السلوك: المراحل التي يمر بها العبد في سيره إلى الله، مستمدة من كتب تزكية القلوب عند المتقدمين.\n\nعن المحاضر: الدكتور مصطفى مخدوم حاصل على الليسانس من الجامعة الإسلامية بالمدينة المنورة، ثم على الدكتوراه في أصول الفقه بمرتبة الشرف الأولى. درّس في قسم الدراسات الإسلامية واللغة العربية بجامعة طيبة بالمدينة المنورة، وهو مؤلف كتاب قواعد الوسائل في الشريعة الإسلامية.',
      tr: 'Kalp tezkiyesi klasik eserlerinden beslenen manevi yolculuk dersleri.',
      en: 'A spiritual journey through the stations of the heart drawn from classical works.',
    },
    dayOfWeek: 2,
    timingMode: 'AfterMaghrib',
    status: 'Active',
    displayOrder: 1,
  },
  {
    title: {
      ar: 'نسائم قرآنية',
      tr: 'Kur’an Esintileri',
      en: 'Quranic Breezes',
    },
    teacherName: {
      ar: 'أ. د. حاتم عبد العظيم',
      tr: 'Prof. Dr. Hatem Abdülazim',
      en: 'Prof. Dr. Hatem Abdelazim',
    },
    coverImage: '/images/azim.webp',
    playlistUrl:
      'https://www.youtube.com/playlist?list=PLS3muKIrmAjophcNu_agyYmzte0qkjhlm',
    description: {
      ar: 'قراءة أسبوعية في مقاطع مختارة من القرآن: ماذا عنت لمن سمعها أول مرة، وماذا تطلبه من قارئها اليوم.\n\nعن المحاضر: الأستاذ الدكتور حاتم عبد العظيم أستاذ الفقه الإسلامي وأصوله. يُلقي الدروس والمحاضرات على نطاق واسع، وتُنشر سلاسله في القرآن والفقه عبر عدد من المنصات التعليمية الإسلامية.',
      tr: "Kur'an-ı Kerim'den seçkin ayetler üzerine haftalık tefekkür.",
      en: 'Weekly reflection on selected passages from the Book of Allah.',
    },
    dayOfWeek: 3,
    timingMode: 'AfterMaghrib',
    status: 'Active',
    displayOrder: 2,
  },
  {
    title: {
      ar: 'أنوار الصحيح: شرح مختصر صحيح البخاري',
      tr: 'Sahih-i Buhari Muhtasarı Şerhi',
      en: 'Lights of Al-Sahih: Commentary on Sahih al-Bukhari',
    },
    teacherName: {
      ar: 'الشيخ د. عبد الوهاب الطريري',
      tr: 'Dr. Abdülvehhab et-Turayri',
      en: 'Dr. Abdulwahab al-Turayri',
    },
    coverImage: '/images/turayri.webp',
    playlistUrl:
      'https://www.youtube.com/playlist?list=PLS3muKIrmAjoTw7N35y_GiDqKVcfirTYy',
    description: {
      ar: 'شرح يمضي في مختصر صحيح البخاري حديثاً حديثاً: أسانيده ومعانيه، وما يُستنبط من كل حديث من أحكام وآداب.\n\nعن المحاضر: الدكتور عبد الوهاب الطريري عالم وداعية سعودي. تخرج في كلية أصول الدين بجامعة الإمام محمد بن سعود الإسلامية متخصصاً في علوم السنة النبوية، ثم عمل عضواً في هيئة التدريس بها. تولّى الإشراف العلمي على مؤسسة الإسلام اليوم ورئاسة تحرير مجلتها، وله عناية خاصة بالسيرة النبوية كتب فيها كثيراً. ويعمل حالياً أستاذاً في أكاديمية باشاك شهير للعلوم العربية والإسلامية بإسطنبول.',
      tr: 'Muhtasar Sahih-i Buhari üzerine sistematik hadis şerhi.',
      en: 'A methodical commentary through abridged Sahih al-Bukhari hadith by hadith.',
    },
    dayOfWeek: 5,
    timingMode: 'AfterMaghrib',
    status: 'Active',
    displayOrder: 3,
  },
  {
    title: {
      ar: 'هي بين الثبات والتغيير',
      tr: 'Sebat ve Değişim Arasında Kadın',
      en: 'She Between Steadfastness and Change',
    },
    teacherName: {
      ar: 'د. هالة سمير',
      tr: 'Dr. Hala Samir',
      en: 'Dr. Hala Samir',
    },
    coverImage: '/images/hala-samir.webp',
    playlistUrl:
      'https://www.youtube.com/playlist?list=PLS3muKIrmAjp04VB1qGxe1-Hb7YhpaNzx',
    description: {
      ar: 'سلسلة شهرية للنساء عمّا ينبغي أن يثبت وما ينبغي أن يتغيّر: الإيمان والأسرة والهوية، من خلال النصوص ومن خلال خبرة الإرشاد معاً.\n\nعن المحاضر: الدكتورة هالة سمير مستشارة أسرية وتربوية ومستشارة في الصحة النفسية. تقدّم محاضرات ودورات في تنمية المرأة المسلمة وفي شؤون الأسرة والتربية، ويتابع محاضراتها جمهور واسع في العالم العربي.',
      tr: 'Kadınlara özel aylık iman, aile ve kimlik buluşması.',
      en: 'A monthly gathering for women on enduring values and renewed awareness.',
    },
    dayOfWeek: 6,
    timingMode: 'FixedTime',
    fixedTime: '18:00',
    status: 'Active',
    displayOrder: 4,
  },
  {
    title: {
      ar: 'إدراك: أسئلة يطرحها الشباب',
      tr: 'İdrak: Gençlerin Sorduğu Sorular',
      en: 'Idrak: Questions Youth Ask',
    },
    teacherName: {
      ar: 'الشيخ زين خير الله',
      tr: 'Şeyh Zeyn Hayrullah',
      en: 'Sheikh Zain Khairallah',
    },
    coverImage: '/images/zain.webp',
    playlistUrl:
      'https://www.youtube.com/playlist?list=PLS3muKIrmAjrLpXHIjHGJWA6ceKpzd-mY',
    description: {
      ar: 'سلسلة أسبوعية للشباب عن الأسئلة التي يواجهونها فعلاً: الشك والإلحاد ودعاوى الرؤى المنافسة للإسلام. مناقشةً وحواراً، لا تلقيناً.\n\nعن المحاضر: الشيخ زين خير الله معلّم للتربية الإسلامية والقرآن من مدينة بنغازي بليبيا، متخصص في مناظرة الملاحدة ومقارنة الأديان ومعالجة شبهات الإيمان التي يواجهها الشباب اليوم.',
      tr: 'Gençlerin güncel imani ve fikri sorularını ele alan haftalık açık oturum.',
      en: 'An open weekly dialogue addressing contemporary questions raised by youth.',
    },
    dayOfWeek: 0,
    timingMode: 'AfterMaghrib',
    status: 'Active',
    displayOrder: 5,
  },
];

/**
 * Default guest scholars list used both by `scripts/seed-dev.ts` and as an
 * automatic runtime fallback when the database is empty or unavailable.
 */
export const DEFAULT_GUEST_SCHOLARS: CreateGuestScholarInput[] = [
  {
    name: {
      ar: 'الشيخ زين خيرالله',
      tr: 'Şeyh Zeyn Hayrullah',
      en: 'Sheikh Zain Khairallah',
    },
    image: '/images/zain.webp',
    displayOrder: 1,
  },
  {
    name: {
      ar: 'د. عبد الوهاب الطريري',
      tr: 'Dr. Abdülvehhab et-Turayri',
      en: 'Dr. Abdulwahhab al-Turayri',
    },
    image: '/images/turayri.webp',
    displayOrder: 2,
  },
  {
    name: {
      ar: 'د. ياسين العمري',
      tr: 'Dr. Yasin el-Umari',
      en: 'Dr. Yassin al-Omari',
    },
    displayOrder: 3,
  },
  {
    name: {
      ar: 'د. حاتم عبدالعظيم',
      tr: 'Dr. Hatem Abdülazim',
      en: 'Dr. Hatem Abdelazim',
    },
    image: '/images/azim.webp',
    displayOrder: 4,
  },
  {
    name: {
      ar: 'د. عمر عبدالكافي',
      tr: 'Dr. Ömer Abdülkafi',
      en: 'Dr. Omar Abdelkafi',
    },
    displayOrder: 5,
  },
  {
    name: {
      ar: 'د. هالة سمير',
      tr: 'Dr. Hala Samir',
      en: 'Dr. Hala Samir',
    },
    image: '/images/hala-samir.webp',
    displayOrder: 6,
  },
  {
    name: {
      ar: 'د. مصطفى مخدوم',
      tr: 'Dr. Mustafa Mahdum',
      en: 'Dr. Mustafa Makhdoum',
    },
    image: '/images/makhdoum.webp',
    displayOrder: 7,
  },
  {
    name: {
      ar: 'د. نبيل العوضي',
      tr: 'Dr. Nebil el-Avadi',
      en: 'Dr. Nabil al-Awadi',
    },
    displayOrder: 8,
  },
  {
    name: {
      ar: 'أ.د. بلخير طاهري الإدريسي',
      tr: 'Prof. Dr. Belhayr Tahiri el-İdrisi',
      en: 'Prof. Dr. Belkheir Tahiri al-Idrissi',
    },
    displayOrder: 9,
  },
  {
    name: {
      ar: 'د. علي القره داغي',
      tr: 'Dr. Ali Karadaği',
      en: 'Dr. Ali al-Qaradaghi',
    },
    displayOrder: 10,
  },
  {
    name: {
      ar: 'أ.د. عمر كوركماز',
      tr: 'Prof. Dr. Ömer Korkmaz',
      en: 'Prof. Dr. Omar Korkmaz',
    },
    displayOrder: 11,
  },
  {
    name: {
      ar: 'د. محمد العوضي',
      tr: 'Dr. Muhammed el-Avadi',
      en: 'Dr. Muhammad al-Awadi',
    },
    displayOrder: 12,
  },
  {
    name: {
      ar: 'الشيخ أحمد السيد',
      tr: 'Şeyh Ahmed es-Seyyid',
      en: 'Sheikh Ahmad al-Sayed',
    },
    displayOrder: 13,
  },
  {
    name: {
      ar: 'د. عبدالحي يوسف',
      tr: 'Dr. Abdülhay Yusuf',
      en: 'Dr. Abdulhay Youssef',
    },
    displayOrder: 14,
  },
  {
    name: {
      ar: 'د. أحمد شاكر',
      tr: 'Dr. Ahmed Şakir',
      en: 'Dr. Ahmad Shaker',
    },
    displayOrder: 15,
  },
  {
    name: {
      ar: 'الشيخ محمد الحسن الددو',
      tr: 'Şeyh Muhammed el-Hasan Dedo',
      en: 'Sheikh Muhammad al-Hassan al-Dedew',
    },
    displayOrder: 16,
  },
  {
    name: {
      ar: 'د. محمد عبدالكريم',
      tr: 'Dr. Muhammed Abdülkerim',
      en: 'Dr. Muhammad Abdelkarim',
    },
    displayOrder: 17,
  },
  {
    name: {
      ar: 'د. عصام البشير',
      tr: 'Dr. İsam el-Beşir',
      en: 'Dr. Issam al-Bashir',
    },
    displayOrder: 18,
  },
  {
    name: {
      ar: 'د. جمال عبدالستار',
      tr: 'Dr. Cemal Abdüssettar',
      en: 'Dr. Gamal Abdelsattar',
    },
    displayOrder: 19,
  },
  {
    name: {
      ar: 'الشيخ حسن سلمان',
      tr: 'Şeyh Hasan Selman',
      en: 'Sheikh Hassan Salman',
    },
    displayOrder: 20,
  },
  {
    name: {
      ar: 'د. رأفت المصري',
      tr: 'Dr. Re’fet el-Mısri',
      en: 'Dr. Raafat al-Masri',
    },
    displayOrder: 21,
  },
  {
    name: {
      ar: 'الشيخ علاء جابر',
      tr: 'Şeyh Ala Cabir',
      en: 'Sheikh Alaa Jaber',
    },
    displayOrder: 22,
  },
  {
    name: {
      ar: 'د. مصطفى أبو السعد',
      tr: 'Dr. Mustafa Ebu’s-Saad',
      en: 'Dr. Mustafa Abu al-Saad',
    },
    displayOrder: 23,
  },
  {
    name: {
      ar: 'بروف. د. محمد غورماز',
      tr: 'Prof. Dr. Mehmet Görmez',
      en: 'Prof. Dr. Mehmet Görmez',
    },
    displayOrder: 24,
  },
  {
    name: {
      ar: 'د. عبد السلام المجيدي',
      tr: 'Dr. Abdüsselam el-Mecidi',
      en: 'Dr. Abdulsalam al-Majidi',
    },
    displayOrder: 25,
  },
  {
    name: {
      ar: 'د. سالم الشيخي',
      tr: 'Dr. Salim eş-Şeyhi',
      en: 'Dr. Salem al-Sheikhi',
    },
    displayOrder: 26,
  },
  {
    name: {
      ar: 'د. محمد محمود مصطفى',
      tr: 'Dr. Muhammed Mahmud Mustafa',
      en: 'Dr. Muhammad Mahmoud Mustafa',
    },
    displayOrder: 27,
  },
  {
    name: {
      ar: 'د. ونيس المبروك',
      tr: 'Dr. Venis el-Mebruk',
      en: 'Dr. Wanis al-Mabrouk',
    },
    displayOrder: 28,
  },
  {
    name: {
      ar: 'د. محمد مجير الخطيب',
      tr: 'Dr. Muhammed Mücir el-Hatib',
      en: 'Dr. Muhammad Mujir al-Khatib',
    },
    displayOrder: 29,
  },
  {
    name: {
      ar: 'د. أدهم شرقاوي',
      tr: 'Dr. Edhem Şarkavi',
      en: 'Dr. Adham Sharqawi',
    },
    displayOrder: 30,
  },
  {
    name: { ar: 'أ. يوسف إستس', tr: 'Yusuf Estes', en: 'Yusuf Estes' },
    displayOrder: 31,
  },
  {
    name: {
      ar: 'الشيخ أردا رشاد أورين',
      tr: 'Şeyh Arda Reşad Ören',
      en: 'Sheikh Arda Resad Ören',
    },
    displayOrder: 32,
  },
  {
    name: {
      ar: 'الشيخ إبراهيم بهجت',
      tr: 'Şeyh İbrahim Behcet',
      en: 'Sheikh Ibrahim Bahjat',
    },
    displayOrder: 33,
  },
  {
    name: {
      ar: 'الشيخ عبد الله المغربي',
      tr: 'Şeyh Abdullah el-Mağribi',
      en: 'Sheikh Abdullah al-Maghribi',
    },
    displayOrder: 34,
  },
  {
    name: {
      ar: 'الشيخ عبد الرشيد صوفي',
      tr: 'Şeyh Abdürreşid Sufi',
      en: 'Sheikh Abdulrashid Sufi',
    },
    displayOrder: 35,
  },
  {
    name: {
      ar: 'الشيخ سعد الشهوبي',
      tr: 'Şeyh Saad eş-Şehubi',
      en: 'Sheikh Saad al-Shahoubi',
    },
    displayOrder: 36,
  },
  {
    name: {
      ar: 'الشيخ صهيب بن خيال',
      tr: 'Şeyh Suheyb bin Hayal',
      en: 'Sheikh Suhaib bin Khayal',
    },
    displayOrder: 37,
  },
  {
    name: {
      ar: 'د. معاذ ممدوح',
      tr: 'Dr. Muaz Memduh',
      en: 'Dr. Muadh Mamdouh',
    },
    displayOrder: 38,
  },
  {
    name: {
      ar: 'د. خالد القفاري',
      tr: 'Dr. Halid el-Kafari',
      en: 'Dr. Khalid al-Qafari',
    },
    displayOrder: 39,
  },
  {
    name: {
      ar: 'القارئ إبراهيم الزهراني',
      tr: 'Kari İbrahim ez-Zehrani',
      en: 'Reciter Ibrahim al-Zahrani',
    },
    displayOrder: 40,
  },
  {
    name: {
      ar: 'الشيخ حسان الجاجة',
      tr: 'Şeyh Hassan el-Cace',
      en: 'Sheikh Hassan al-Jaja',
    },
    displayOrder: 41,
  },
  {
    name: {
      ar: 'القارئ محسن غصن',
      tr: 'Kari Muhsin Gusn',
      en: 'Reciter Mohsen Ghosn',
    },
    displayOrder: 42,
  },
  {
    name: {
      ar: 'الشيخ محمود الطبيب',
      tr: 'Şeyh Mahmud et-Tabib',
      en: 'Sheikh Mahmoud al-Tabib',
    },
    displayOrder: 43,
  },
  {
    name: {
      ar: 'الشيخ أحمد النفيس',
      tr: 'Şeyh Ahmed en-Nefis',
      en: 'Sheikh Ahmad al-Nufais',
    },
    displayOrder: 44,
  },
  {
    name: {
      ar: 'د. محمد أبو راتب',
      tr: 'Dr. Muhammed Ebu Ratib',
      en: 'Dr. Muhammad Abu Rateb',
    },
    displayOrder: 45,
  },
  {
    name: {
      ar: 'الشيخ طه العبيدي',
      tr: 'Şeyh Taha el-Ubeydi',
      en: 'Sheikh Taha al-Obeidi',
    },
    displayOrder: 46,
  },
  {
    name: {
      ar: 'الشيخ مصعب النمر',
      tr: 'Şeyh Mus’ab en-Nemir',
      en: 'Sheikh Musab al-Nimr',
    },
    displayOrder: 47,
  },
  {
    name: {
      ar: 'الشيخ الحارث النمر',
      tr: 'Şeyh el-Haris en-Nemir',
      en: 'Sheikh al-Harith al-Nimr',
    },
    displayOrder: 48,
  },
  {
    name: {
      ar: 'فداء الدين يحيى',
      tr: 'Fidaüddin Yahya',
      en: 'Fida al-Din Yahya',
    },
    displayOrder: 49,
  },
  {
    name: {
      ar: 'د. نايف بن نهار',
      tr: 'Dr. Nayif bin Nehar',
      en: 'Dr. Nayef bin Nahar',
    },
    displayOrder: 50,
  },
  {
    name: {
      ar: 'الشيخ عبدالرزاق الجاجة',
      tr: 'Şeyh Abdürrezzak el-Cace',
      en: 'Sheikh Abdulrazzaq al-Jaja',
    },
    displayOrder: 51,
  },
  {
    name: {
      ar: 'الشيخ محمد الشعراني',
      tr: 'Şeyh Muhammed eş-Şa’rani',
      en: 'Sheikh Muhammad al-Shaarani',
    },
    displayOrder: 52,
  },
  {
    name: {
      ar: 'د. محمد بلاعو',
      tr: 'Dr. Muhammed Bela’u',
      en: 'Dr. Muhammad Balaou',
    },
    displayOrder: 53,
  },
  {
    name: {
      ar: 'الشيخ عمر أيشام التركماني',
      tr: 'Şeyh Ömer Eyşam et-Türkmani',
      en: 'Sheikh Omar Aysham al-Turkmani',
    },
    displayOrder: 54,
  },
  {
    name: {
      ar: 'الشيخ نوح سري',
      tr: 'Şeyh Nuh Sırrı',
      en: 'Sheikh Nuh Sirri',
    },
    displayOrder: 55,
  },
  {
    name: {
      ar: 'الشيخ عبد الرحمن الإخوان',
      tr: 'Şeyh Abdurrahman el-İhvan',
      en: 'Sheikh Abdulrahman al-Ikhwan',
    },
    displayOrder: 56,
  },
  {
    name: {
      ar: 'الشيخ صلاح الجارالله',
      tr: 'Şeyh Salah el-Carullah',
      en: 'Sheikh Salah al-Jarallah',
    },
    displayOrder: 57,
  },
  {
    name: {
      ar: 'د. حسن الحميد',
      tr: 'Dr. Hasan el-Humeyd',
      en: 'Dr. Hassan al-Humaid',
    },
    displayOrder: 58,
  },
  {
    name: {
      ar: 'القارئ محمد سالم',
      tr: 'Kari Muhammed Salim',
      en: 'Reciter Muhammad Salem',
    },
    displayOrder: 59,
  },
];

/**
 * Default upcoming and archived special guest events used by `scripts/seed-dev.ts`
 * and as an automatic runtime fallback when the database is empty or unavailable.
 */
export function getDefaultGuestEvents(nowMs = Date.now()): CreateGuestEventInput[] {
  const dayMs = 24 * 60 * 60 * 1000;
  return [
    {
      title: {
        ar: 'سكرات الموت وحسن الخاتمة',
        tr: 'Ölüm Anı ve Güzel Son',
        en: 'Moments of Passing & a Good Ending',
      },
      speakerName: {
        ar: 'د. أحمد شاكر',
        tr: 'Dr. Ahmed Şakir',
        en: 'Dr. Ahmad Shaker',
      },
      shortNote: {
        ar: 'محاضرة خاصة في جامع حمزة بباشاك شهير، مع ترجمة فورية عبر Baian.ai.',
        tr: 'Başakşehir Hamza Camii özel konferansı, Baian.ai ile anlık çeviri.',
        en: 'Special lecture at Hamza Mosque, Başakşehir, with live translation via Baian.ai.',
      },
      speakerImage: '/images/speaker-podium-1.webp',
      startsAtIso: new Date(nowMs + 7 * dayMs).toISOString(),
      startsAtEpoch: nowMs + 7 * dayMs,
      isPublished: true,
    },
    {
      title: {
        ar: 'المعرفة إلى المحبة',
        tr: 'Marifetten Muhabbete',
        en: 'From Knowledge to Love',
      },
      speakerName: {
        ar: 'الشيخ ياسين العمري',
        tr: 'Şeyh Yasin el-Umari',
        en: 'Sheikh Yassin al-Omari',
      },
      shortNote: {
        ar: 'محاضرة مسجّلة في جامع حمزة بباشاك شهير.',
        tr: 'Başakşehir Hamza Camii’nde kaydedilmiş özel ders.',
        en: 'Recorded lecture hosted at Hamza Mosque, Başakşehir.',
      },
      speakerImage: 'https://i.ytimg.com/vi/OUzRr16UAAI/hqdefault.jpg',
      recordedVideoUrl: 'https://www.youtube.com/watch?v=OUzRr16UAAI',
      startsAtIso: new Date(nowMs - 3 * dayMs).toISOString(),
      startsAtEpoch: nowMs - 3 * dayMs,
      isPublished: true,
    },
    {
      title: {
        ar: 'أنت تستمتع بما يستمتع به أهل الجنّة!',
        tr: 'Cennet Ehlinin Nimetlendiği Şeyle Nimetleniyorsun!',
        en: 'You Enjoy What the People of Paradise Enjoy!',
      },
      speakerName: {
        ar: 'الشيخ ياسين العمري',
        tr: 'Şeyh Yasin el-Umari',
        en: 'Sheikh Yassin al-Omari',
      },
      shortNote: {
        ar: 'محاضرة إيمانية مسجّلة في جامع حمزة.',
        tr: 'Hamza Camii’nde kaydedilmiş imani sohbet.',
        en: 'Recorded spiritual lecture at Hamza Mosque.',
      },
      speakerImage: 'https://i.ytimg.com/vi/tRopVaU_xp0/hqdefault.jpg',
      recordedVideoUrl: 'https://www.youtube.com/watch?v=tRopVaU_xp0',
      startsAtIso: new Date(nowMs - 8 * dayMs).toISOString(),
      startsAtEpoch: nowMs - 8 * dayMs,
      isPublished: true,
    },
    {
      title: {
        ar: 'فضل اتباع جنازة المسلم | أنوار الصحيح (54)',
        tr: 'Müslümanın Cenazesine Katılmanın Fazileti | Envaru’s-Sahih (54)',
        en: 'Virtue of Attending a Muslim’s Funeral | Anwar al-Sahih (54)',
      },
      speakerName: {
        ar: 'د. عبد الوهاب الطريري',
        tr: 'Dr. Abdülvehhab et-Turayri',
        en: 'Dr. Abdulwahhab al-Turayri',
      },
      shortNote: {
        ar: 'من سلسلة أنوار الصحيح في شرح مختصر البخاري.',
        tr: 'Muhtasar Sahih-i Buhari şerhi Envaru’s-Sahih serisinden.',
        en: 'From the Anwar al-Sahih commentary on abridged Sahih al-Bukhari.',
      },
      speakerImage: 'https://i.ytimg.com/vi/Cuvq-wOXu0c/hqdefault.jpg',
      recordedVideoUrl: 'https://www.youtube.com/watch?v=Cuvq-wOXu0c',
      startsAtIso: new Date(nowMs - 14 * dayMs).toISOString(),
      startsAtEpoch: nowMs - 14 * dayMs,
      isPublished: true,
    },
    {
      title: {
        ar: 'وضوح العقيدة الإسلامية | إدراك (21)',
        tr: 'İslam Akidesinin Açıklığı | İdrak (21)',
        en: 'Clarity of Islamic Creed | Idrak (21)',
      },
      speakerName: {
        ar: 'الشيخ زين خيرالله',
        tr: 'Şeyh Zeyn Hayrullah',
        en: 'Sheikh Zain Khairallah',
      },
      shortNote: {
        ar: 'ضمن سلسلة إدراك للقضايا الشبابية المعاصرة.',
        tr: 'Gençlere yönelik İdrak buluşmaları kapsamında.',
        en: 'Part of the Idrak series addressing youth questions.',
      },
      speakerImage: 'https://i.ytimg.com/vi/AYWJ6chf9j8/hqdefault.jpg',
      recordedVideoUrl: 'https://www.youtube.com/watch?v=AYWJ6chf9j8',
      startsAtIso: new Date(nowMs - 21 * dayMs).toISOString(),
      startsAtEpoch: nowMs - 21 * dayMs,
      isPublished: true,
    },
  ];
}
