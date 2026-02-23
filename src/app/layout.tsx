'use client';
import { Provider } from 'react-redux';
import './globals.css';
import { store } from '@/store/store';
import { Providers } from '../../providers';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fa" dir="rtl">
      <body>
        <Provider store={store}>
          <Providers>
            {children}
          </Providers>
        </Provider>
      </body>
    </html>
  );
}