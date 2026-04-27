import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Access App',
  description: 'Full-stack starter with NestJS, Next.js, MongoDB, Redis, and Cloudinary',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
