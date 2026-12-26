import type { SupportedLocale } from '@/services/domain/locale-fallback';

/**
 * 3-step live multilingual translation guide card.
 */
export function LiveTranslationGuide({
  locale,
  translationUrl,
}: {
  locale: SupportedLocale;
  translationUrl?: string;
}) {
  const title =
    locale === 'ar'
      ? 'استمع للدرس والخطبة بلغتك.. لحظةً بلحظة'
      : locale === 'tr'
        ? 'Dersi ve Hutbeyi Kendi Dilinizde Anlık Dinleyin'
        : 'Listen to the Sermon & Lesson in Your Language, Live';

  const intro =
    locale === 'ar'
      ? 'لا ينبغي لأحد أن يجلس في خطبة أو درس لا يفهمه. عبر خدمة Baian.ai يمكنك متابعة خطبة الجمعة وكل الدروس مترجمةً فورياً إلى العربية والإنجليزية ولغات أخرى، سواء كنت داخل المسجد أو في بيتك:'
      : locale === 'tr'
        ? "Hiç kimse anlamadığı bir hutbede veya derste oturmamalı. Baian.ai hizmeti ile cuma hutbesini ve tüm dersleri cami içinde veya evinizden Arapça, İngilizce ve diğer dillere anlık çeviriyle takip edebilirsiniz:"
        : 'No one should sit through a sermon or lesson they cannot understand. Through Baian.ai you can follow Friday sermons and all lessons translated live into Arabic, English, and more, inside the mosque or from home:';

  const steps =
    locale === 'ar'
      ? [
          'افتح رابط البث المترجم على هاتفك (أو امسح رمز QR داخل المسجد).',
          'اختر اللغة التي تفضّلها (العربية، الإنجليزية، وغيرها).',
          'استمع للترجمة الفورية أو اقرأها نصياً بالتزامن مع المحاضر.',
        ]
      : locale === 'tr'
        ? [
            'Telefonunuzda canlı çeviri bağlantısını açın (veya cami içindeki QR kodu tarayın).',
            'Tercih ettiğiniz dili seçin (Arapça, İngilizce vb.).',
            'Konuşmacıyla eş zamanlı olarak anlık çeviriyi dinleyin veya yazılı okuyun.',
          ]
        : [
            'Open the live translation link on your phone (or scan the QR code inside the mosque).',
            'Choose your preferred language (Arabic, English, and more).',
            'Listen to the instant translation or read it live alongside the speaker.',
          ];

  return (
    <section className="rounded-2xl border border-gold-500/40 bg-gold-100/50 p-6 text-start">
      <h2 className="text-xl font-semibold text-navy-950">{title}</h2>
      <p className="mt-2 max-w-3xl text-sm leading-relaxed text-navy-900/80">
        {intro}
      </p>
      <ol className="mt-4 grid gap-3 sm:grid-cols-3">
        {steps.map((step, index) => (
          <li
            key={index}
            className="rounded-xl bg-white p-4 text-sm text-navy-900 shadow-xs"
          >
            <span className="mb-2 inline-flex h-6 w-6 items-center justify-center rounded-full bg-navy-900 text-xs font-bold text-white">
              {index + 1}
            </span>
            <p>{step}</p>
          </li>
        ))}
      </ol>
      {translationUrl && (
        <a
          href={translationUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex rounded-md bg-navy-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-navy-800"
        >
          {locale === 'ar'
            ? 'افتح خدمة الترجمة الفورية عبر Baian.ai ↗'
            : locale === 'tr'
              ? 'Baian.ai Canlı Çeviri Hizmetini Aç ↗'
              : 'Open Live Translation via Baian.ai ↗'}
        </a>
      )}
    </section>
  );
}
