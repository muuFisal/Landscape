import { useTranslation } from 'react-i18next';
import { Seo } from '@/components/ui/Seo';
import { SectionHeading } from '@/components/ui/SectionHeading';

export function LegalPage({ type }: { type: 'terms' | 'privacy' }) {
  const { t } = useTranslation();
  const prefix = type === 'terms' ? 'terms' : 'privacy';

  return (
    <>
      <Seo title={t(`seo.${prefix}.title`)} description={t(`seo.${prefix}.description`)} path={`/${type}`} />
      <section className="section-space">
        <div className="container-shell max-w-4xl">
          <SectionHeading eyebrow={t(`${prefix}.eyebrow`)} title={t(`${prefix}.title`)} description={t(`${prefix}.description`)} />
          <div className="surface-card p-6 sm:p-8">
            <div className="space-y-6 text-sm leading-8 text-ink-500">
              {(t(`${prefix}.points`, { returnObjects: true }) as string[]).map((point) => (
                <p key={point}>{point}</p>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
