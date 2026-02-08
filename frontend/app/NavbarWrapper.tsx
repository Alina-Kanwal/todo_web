'use client';

import { ReactNode, useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import Navbar from '../components/Navbar';

export default function NavbarWrapper({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [showNavbar, setShowNavbar] = useState(true);

  useEffect(() => {
    // Hide navbar on dashboard page
    if (pathname === '/dashboard' || pathname?.startsWith('/dashboard')) {
      setShowNavbar(false);
    } else {
      setShowNavbar(true);
    }
  }, [pathname]);

  return (
    <>
      {showNavbar && <Navbar />}
      {children}
    </>
  );
}