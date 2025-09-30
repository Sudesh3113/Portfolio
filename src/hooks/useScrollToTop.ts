import { useState, useEffect } from 'react';

export function useScrollToTop(threshold = 400) {
  const [showScrollTop, setShowScrollTop] = useState(false);
  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > threshold);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [threshold]);
  return [showScrollTop, () => window.scrollTo({ top: 0, behavior: 'smooth' })] as const;
}
