import './globals.css';
import NavbarWrapper from './NavbarWrapper';
import { ReactNode } from 'react';

export const metadata = {
  title: 'Hackathon Todo',
  description: 'A todo application with authentication',
};

export default function RootLayout({ 
  children 
}: { 
  children: ReactNode 
}) {
  return (
    <html lang="en">
      <body>
        <NavbarWrapper>
          {children}
        </NavbarWrapper>
      </body>
    </html>
  );
}