import type { ReactNode } from 'react';
import { Footer } from './Footer';
import { Navbar } from './Navbar';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import { useTranslation } from 'react-i18next';

export function MainLayout({ children }: { children: ReactNode }) {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-20">{children}</main>
      <Footer />
      <WhatsAppButton label={t('common.whatsapp')} />
    </div>
  );
}
