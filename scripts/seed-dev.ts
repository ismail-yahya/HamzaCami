import { runMigrationsAndSeed } from '@/db/migrate';
import * as eventsRepo from '@/db/repositories/events-repo';
import * as scholarsRepo from '@/db/repositories/scholars-repo';
import * as seriesRepo from '@/db/repositories/series-repo';

/**
 * Idempotent development seed script populating sample Hamza Mosque series and events.
 */
function main(): void {
  runMigrationsAndSeed();

  const existingSeries = seriesRepo.findAll();
  if (existingSeries.length === 0) {
    const samples: seriesRepo.CreateLectureSeriesInput[] = [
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
        description: {
          ar: 'رحلة إيمانية في منازل السلوك والمراحل التي يقطعها العبد في سيره إلى الله، مستمدةً من أمهات كتب تزكية القلوب عند المتقدمين.',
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
        description: {
          ar: 'وقفة تدبرية أسبوعية مع مقاطع مختارة من كتاب الله.',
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
        description: {
          ar: 'شرح منهجي يمضي في مختصر صحيح البخاري حديثاً تلو الآخر.',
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
        description: {
          ar: 'لقاء شهري خاص بالنساء يتناول ما ينبغي أن يثبت من القيم وما ينبغي أن يتجدد في الوعي.',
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
        description: {
          ar: 'مساحة حوارية أسبوعية مفتوحة للشباب تعالج الأسئلة الواقعية المعاصرة.',
          tr: 'Gençlerin güncel imani ve fikri sorularını ele alan haftalık açık oturum.',
          en: 'An open weekly dialogue addressing contemporary questions raised by youth.',
        },
        dayOfWeek: 0,
        timingMode: 'AfterMaghrib',
        status: 'Active',
        displayOrder: 5,
      },
    ];

    for (const sample of samples) {
      seriesRepo.create(sample);
    }
  }

  const existingEvents = eventsRepo.findAll();
  if (existingEvents.length === 0) {
    const futureMs = Date.now() + 7 * 24 * 60 * 60 * 1000;
    const pastMs = Date.now() - 10 * 24 * 60 * 60 * 1000;

    eventsRepo.create({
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
        ar: 'محاضرة خاصة في جامع حمزة بباشاك شهير.',
        tr: 'Başakşehir Hamza Camii özel konferansı.',
        en: 'Special lecture hosted at Hamza Mosque, Başakşehir.',
      },
      startsAtIso: new Date(futureMs).toISOString(),
      startsAtEpoch: futureMs,
      isPublished: true,
    });

    eventsRepo.create({
      title: {
        ar: 'أمسية قرآنية سابقة',
        tr: 'Geçmiş Kur’an Akşamı',
        en: 'Past Quran Evening',
      },
      speakerName: {
        ar: 'ضيف المسجد',
        tr: 'Misafir Hoca',
        en: 'Visiting Scholar',
      },
      shortNote: {
        ar: 'فعالية مؤرشفة تلقائياً.',
        tr: 'Otomatik arşivlenmiş etkinlik.',
        en: 'Automatically archived past event.',
      },
      startsAtIso: new Date(pastMs).toISOString(),
      startsAtEpoch: pastMs,
      isPublished: true,
    });
  }

  const existingScholars = scholarsRepo.findAll();
  if (existingScholars.length === 0) {
    const initialScholars: scholarsRepo.CreateGuestScholarInput[] = [
      {
        name: {
          ar: 'د. عصام البشير',
          tr: 'Dr. İsam el-Beşir',
          en: 'Dr. Issam al-Bashir',
        },
        displayOrder: 1,
      },
      {
        name: {
          ar: 'الشيخ نبيل العوضي',
          tr: 'Şeyh Nebil el-Avadi',
          en: 'Sheikh Nabil al-Awadi',
        },
        displayOrder: 2,
      },
      {
        name: {
          ar: 'د. محمد العوضي',
          tr: 'Dr. Muhammed el-Avadi',
          en: 'Dr. Muhammad al-Awadi',
        },
        displayOrder: 3,
      },
      {
        name: {
          ar: 'د. عبد الوهاب الطريري',
          tr: 'Dr. Abdulvehhab et-Turayri',
          en: 'Dr. Abdulwahhab al-Turayri',
        },
        image: '/images/turayri.webp',
        displayOrder: 4,
      },
      {
        name: {
          ar: 'يوسف إستس',
          tr: 'Yusuf Estes',
          en: 'Yusuf Estes',
        },
        displayOrder: 5,
      },
    ];

    for (const scholar of initialScholars) {
      scholarsRepo.create(scholar);
    }
  }

  process.stdout.write('Development seed completed.\n');
}

main();
