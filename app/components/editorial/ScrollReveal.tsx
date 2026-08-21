import {useEffect, useState, useRef, type ReactNode} from 'react';
import {motion, useInView} from 'framer-motion';

interface ScrollRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function ScrollReveal({children, delay = 0, className}: ScrollRevealProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, {once: true, margin: '200px'});
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <motion.div
      ref={ref}
      initial={mounted ? {opacity: 0, y: 30} : false}
      animate={isInView || !mounted ? {opacity: 1, y: 0} : {opacity: 0, y: 30}}
      transition={{
        duration: 0.6,
        delay: mounted ? delay : 0,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
