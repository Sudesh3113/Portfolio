import { useState } from 'react';
export function useMobileMenu() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  return [mobileMenuOpen, setMobileMenuOpen] as const;
}
