'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';

const TAB_KEYS = ['daily', 'weekly', 'lifeEvents', 'yearly'] as const;
type TabKey = (typeof TAB_KEYS)[number];

/**
 * Accessible 4-tab Mosque Services switcher with Ijazah and Life Events CTAs.
 */
export function ServicesTabs() {
  const t = useTranslations('services');
  const [activeTab, setActiveTab] = useState<TabKey>('daily');

  return (
    <div className="space-y-6">
      <div
        role="tablist"
        aria-label={t('tabsLabel')}
        className="flex flex-wrap gap-2 border-b border-border-subtle pb-3"
      >
        {TAB_KEYS.map((tabKey) => {
          const isSelected = activeTab === tabKey;
          return (
            <button
              key={tabKey}
              type="button"
              role="tab"
              id={`tab-${tabKey}`}
              aria-selected={isSelected}
              aria-controls={`panel-${tabKey}`}
              onClick={() => setActiveTab(tabKey)}
              className={`rounded-md px-4 py-2 text-sm font-medium transition ${
                isSelected
                  ? 'bg-navy-900 text-white'
                  : 'bg-white text-navy-900 ring-1 ring-border-subtle hover:bg-gold-100'
              }`}
            >
              {t(`tabs.${tabKey}.label`)}
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id={`panel-${activeTab}`}
        aria-labelledby={`tab-${activeTab}`}
        className="rounded-xl border border-border-subtle bg-white p-6 shadow-xs"
      >
        <h2 className="text-xl font-semibold text-navy-900">
          {t(`tabs.${activeTab}.title`)}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-navy-800/80">
          {t(`tabs.${activeTab}.body`)}
        </p>

        {activeTab === 'weekly' && (
          <div className="mt-6 rounded-lg border-2 border-gold-500 bg-gold-100/60 p-5">
            <h3 className="text-base font-semibold text-navy-950">
              {t('ijazah.title')}
            </h3>
            <p className="mt-1 text-sm text-navy-900/85">
              {t('ijazah.description')}
            </p>
            <Link
              href="/contact?category=Ijazah"
              className="mt-4 inline-flex rounded-md bg-navy-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-navy-800"
            >
              {t('ijazah.cta')}
            </Link>
          </div>
        )}

        {activeTab === 'lifeEvents' && (
          <div className="mt-6">
            <Link
              href="/contact?category=LifeEvents"
              className="inline-flex rounded-md bg-gold-500 px-4 py-2 text-sm font-semibold text-navy-950 transition hover:bg-gold-400"
            >
              {t('lifeEventsCta')}
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
