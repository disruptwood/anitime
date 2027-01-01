import type { ReactNode } from 'react';
import { amaticSC } from '@/routes';
import { notFound } from 'next/navigation';

export default async function TeamLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (locale !== 'ru' && locale !== 'en' && locale !== 'he') {
    notFound();
  }

  return (
    <html lang={locale} dir={locale === 'he' ? 'rtl' : 'ltr'}>
      <body className={`${amaticSC.className} antialiased`} style={{ margin: 0 }}>
        {children}
      </body>
    </html>
  );
}