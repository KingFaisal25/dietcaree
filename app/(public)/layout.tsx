import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'DietCare — Konsultasi Gizi Online dengan Ahli Gizi',
  description:
    'Pilih program, catat makanan, dan diskusikan progres bersama ahli gizi.',
  keywords: [
    'konsultasi gizi online',
    'ahli gizi',
    'diet sehat',
    'program diet',
    'nutrisi',
    'DietCare',
    'turun berat badan',
    'meal plan',
  ],
  openGraph: {
    title: 'DietCare — Konsultasi Gizi Online',
    description:
      'Jelajahi jurnal makan, konsultasi dan program gizi.',
    type: 'website',
    locale: 'id_ID',
    siteName: 'DietCare',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DietCare — Konsultasi Gizi Online',
    description:
      'Program diet personal dari ahli gizi. Mulai perjalanan hidup sehat Anda sekarang.',
  },
};

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import NadiaChat from '@/components/NadiaChat';
import ExitIntentPopup from '@/components/ExitIntentPopup';

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Navbar />
      {children}
      <Footer />
      <NadiaChat />
      <ExitIntentPopup />
    </>
  );
}
