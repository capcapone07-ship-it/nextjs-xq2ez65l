import type { Metadata } from 'next';
import './globals.css';
import { ThemeProvider } from '../providers/ThemeProvider';
import Navbar from '../components/layout/Navbar';

export const metadata: Metadata = {
  title: 'Task Manager',
  description: 'Aplicație profesională de gestionare a taskurilor',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ro" suppressHydrationWarning>
      <body className="font-sans antialiased bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors">
        <ThemeProvider>
          <Navbar />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
