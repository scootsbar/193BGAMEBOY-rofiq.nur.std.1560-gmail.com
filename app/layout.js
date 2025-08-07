import './globals.css';
import { Press_Start_2P } from 'next/font/google';
import ClientLayout from './ClientLayout';
import { AppProvider } from './AppContext';

const pressStart2P = Press_Start_2P({
  weight: '400',
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-press-start-2p',
});

export const metadata = {
  title: 'Retro Birthday Gift',
  description: 'A retro 90s style digital birthday gift',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body className={`${pressStart2P.variable}`}>
        <AppProvider>
          <ClientLayout>
            {children}
          </ClientLayout>
        </AppProvider>
      </body>
    </html>
  );
} 