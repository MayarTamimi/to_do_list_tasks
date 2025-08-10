import { useState, useEffect } from 'react';

const useMobile = (breakpoint = 768): boolean => {
  const isClient = typeof window !== 'undefined';
  const [isMobile, setIsMobile] = useState<boolean>(isClient ? window.innerWidth < breakpoint : false);

  useEffect(() => {
    if (!isClient) return;
    const onResize = () => setIsMobile(window.innerWidth < breakpoint);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [breakpoint, isClient]);

  return isMobile;
};

export default useMobile;
