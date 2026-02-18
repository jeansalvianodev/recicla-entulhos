import './globals.css';
import type { Metadata } from 'next';
import { ToastProvider } from '../components/ToastProvider';

export const metadata: Metadata = {
  title: 'Recicla Entulhos',
  description: 'Gerenciamento de caçambas de entulho'
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body>
        <ToastProvider>{children}</ToastProvider>
      </body>
    </html>
  );
}
