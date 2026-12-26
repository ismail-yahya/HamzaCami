'use client';

import { useState, type FormEvent } from 'react';
import { Link } from '@/i18n/navigation';
import type { SupportedLocale } from '@/services/domain/locale-fallback';

const CATEGORIES = [
  'QuranCircles',
  'Ijazah',
  'LifeEvents',
  'Volunteering',
  'GeneralInquiry',
] as const;

export type RequestCategory = (typeof CATEGORIES)[number];

const CATEGORY_LABELS: Record<
  SupportedLocale,
  Record<RequestCategory, string>
> = {
  ar: {
    QuranCircles: 'حلقات القرآن الكريم',
    Ijazah: 'برنامج الإجازة القرآنية',
    LifeEvents: 'مناسبات الحياة والإرشاد',
    Volunteering: 'التطوع معنا',
    GeneralInquiry: 'استفسار عام',
  },
  tr: {
    QuranCircles: "Kur'an Halkaları",
    Ijazah: 'İcazet Programı',
    LifeEvents: 'Özel Günler ve Danışmanlık',
    Volunteering: 'Gönüllülük',
    GeneralInquiry: 'Genel Soru',
  },
  en: {
    QuranCircles: 'Quran Circles',
    Ijazah: 'Quran Ijazah Program',
    LifeEvents: 'Life Events & Guidance',
    Volunteering: 'Volunteering',
    GeneralInquiry: 'General Inquiry',
  },
};

/**
 * Categorized public registration and contact form with guardian and KVKK notices.
 */
export function RegistrationForm({
  locale,
  initialCategory = 'GeneralInquiry',
}: {
  locale: SupportedLocale;
  initialCategory?: RequestCategory;
}) {
  const [fullName, setFullName] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [requestCategory, setRequestCategory] =
    useState<RequestCategory>(initialCategory);
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const response = await fetch('/api/submissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName,
          contactInfo,
          requestCategory,
          message,
          submittedLocale: locale,
        }),
      });

      if (!response.ok) {
        setError(
          locale === 'ar'
            ? 'يرجى التحقق من البيانات المدخلة والمحاولة مرة أخرى.'
            : locale === 'tr'
              ? 'Lütfen bilgilerinizi kontrol edip tekrar deneyin.'
              : 'Please check your input and try again.',
        );
        return;
      }

      setSubmitted(true);
    } catch {
      setError(
        locale === 'ar'
          ? 'تعذر إرسال الطلب حالياً.'
          : locale === 'tr'
            ? 'Talep şu anda gönderilemedi.'
            : 'Unable to submit request right now.',
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className="rounded-xl border border-green-200 bg-green-50 p-6 text-start">
        <h3 className="text-lg font-semibold text-green-900">
          {locale === 'ar'
            ? 'تم استلام طلبك بنجاح'
            : locale === 'tr'
              ? 'Talebiniz Başarıyla Alındı'
              : 'Request Received Successfully'}
        </h3>
        <p className="mt-1 text-sm text-green-800">
          {locale === 'ar'
            ? 'سيتواصل معك فريق المسجد قريباً بإذن الله.'
            : locale === 'tr'
              ? 'Cami ekibimiz en kısa sürede sizinle iletişime geçecektir.'
              : 'Our team will reach out to you shortly.'}
        </p>
        <button
          type="button"
          onClick={() => {
            setFullName('');
            setContactInfo('');
            setMessage('');
            setSubmitted(false);
          }}
          className="mt-4 rounded-md bg-navy-900 px-4 py-2 text-sm font-semibold text-white"
        >
          {locale === 'ar'
            ? 'إرسال طلب آخر'
            : locale === 'tr'
              ? 'Yeni Talep Gönder'
              : 'Send Another Request'}
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-xl border border-border-subtle bg-white p-6 text-start shadow-xs"
    >
      <div>
        <label className="block text-sm font-medium text-navy-900">
          {locale === 'ar'
            ? 'الاسم الكامل'
            : locale === 'tr'
              ? 'Ad Soyad'
              : 'Full Name'}
        </label>
        <input
          type="text"
          required
          minLength={2}
          maxLength={120}
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          className="mt-1 w-full rounded-md border border-border-subtle px-3 py-2 text-sm"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-navy-900">
          {locale === 'ar'
            ? 'الهاتف أو البريد الإلكتروني'
            : locale === 'tr'
              ? 'Telefon veya E-posta'
              : 'Phone or Email'}
        </label>
        <input
          type="text"
          dir="ltr"
          required
          minLength={5}
          maxLength={160}
          value={contactInfo}
          onChange={(e) => setContactInfo(e.target.value)}
          className="mt-1 w-full rounded-md border border-border-subtle px-3 py-2 text-start text-sm"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-navy-900">
          {locale === 'ar'
            ? 'فئة الطلب'
            : locale === 'tr'
              ? 'Talep Kategorisi'
              : 'Request Category'}
        </label>
        <select
          value={requestCategory}
          onChange={(e) =>
            setRequestCategory(e.target.value as RequestCategory)
          }
          className="mt-1 w-full rounded-md border border-border-subtle bg-white px-3 py-2 text-sm"
        >
          {CATEGORIES.map((category) => (
            <option key={category} value={category}>
              {CATEGORY_LABELS[locale][category]}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-navy-900">
          {locale === 'ar'
            ? 'الرسالة'
            : locale === 'tr'
              ? 'Mesajınız'
              : 'Message'}
        </label>
        <textarea
          rows={4}
          required
          minLength={5}
          maxLength={2000}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="mt-1 w-full rounded-md border border-border-subtle px-3 py-2 text-sm"
        />
      </div>

      <p className="rounded-md bg-gold-100/60 px-3 py-2 text-xs text-navy-900">
        {locale === 'ar'
          ? 'ملاحظة: تسجيل الأطفال واليافعين يتم بموافقة ولي الأمر وإشرافه.'
          : locale === 'tr'
            ? 'Not: Çocuk ve gençlerin kayıtları veli izni ve gözetimi ile yapılmalıdır.'
            : 'Note: Registrations for minors must be submitted by a parent or guardian.'}
      </p>

      <p className="text-xs text-navy-800/75">
        {locale === 'ar'
          ? 'بإرسالك هذا النموذج فإنك تقر بالاطلاع على '
          : locale === 'tr'
            ? 'Bu formu göndererek '
            : 'By submitting this form, you acknowledge our '}
        <Link href="/privacy" className="font-semibold text-gold-600 underline">
          {locale === 'ar'
            ? 'سياسة الخصوصية / KVKK'
            : locale === 'tr'
              ? 'KVKK Aydınlatma Metni'
              : 'Privacy Policy / KVKK Disclosure'}
        </Link>
        .
      </p>

      {error && (
        <p
          role="alert"
          className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700"
        >
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="w-full rounded-md bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-navy-800 disabled:opacity-50"
      >
        {submitting
          ? locale === 'ar'
            ? 'جاري الإرسال...'
            : locale === 'tr'
              ? 'Gönderiliyor...'
              : 'Sending...'
          : locale === 'ar'
            ? 'إرسال الطلب'
            : locale === 'tr'
              ? 'Talebi Gönder'
              : 'Submit Request'}
      </button>
    </form>
  );
}
