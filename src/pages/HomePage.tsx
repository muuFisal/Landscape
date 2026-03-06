import { useTranslation } from 'react-i18next';
import { Seo } from '@/components/ui/Seo';
import { projects } from '@/data/projects';
import { HeroSection } from '@/components/home/HeroSection';
import { ServicesSection } from '@/components/home/ServicesSection';
import { MetricsShowcaseSection } from '@/components/home/MetricsShowcaseSection';
import { FeaturedProjectsSection } from '@/components/home/FeaturedProjectsSection';
import { GallerySection } from '@/components/home/GallerySection';
import { ProcessSection } from '@/components/home/ProcessSection';
import { TestimonialsSection } from '@/components/home/TestimonialsSection';
import { FaqSection } from '@/components/home/FaqSection';
import { CtaSection } from '@/components/home/CtaSection';

export function HomePage() {
  const { t, i18n } = useTranslation();
  const locale = i18n.language === 'ar' ? 'ar' : 'en';
  const featuredProjects = projects.slice(0, 3);
  const process = t('home.process.items', { returnObjects: true }) as Array<{ title: string; body: string }>;
  const metrics = t('home.metrics.items', { returnObjects: true }) as Array<{ value: string; label: string }>;

  return (
    <>
      <Seo title={t('seo.home.title')} description={t('seo.home.description')} path="/" />
      <HeroSection metrics={metrics} />
      <ServicesSection />
      <MetricsShowcaseSection metrics={metrics} />
      <FeaturedProjectsSection projects={featuredProjects} locale={locale} />
      <GallerySection locale={locale} />
      <ProcessSection process={process} />
      <TestimonialsSection locale={locale} />
      <FaqSection locale={locale} />
      <CtaSection />
    </>
  );
}
