import { useRef, type ReactNode } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';

export const EASE_EXPO = [0.16, 1, 0.3, 1] as const;

export const VIEWPORT_ONCE = { once: true, amount: 0.15 } as const;

/**
 * Top-pinned 2px scroll progress indicator across the entire site.
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[2.5px] bg-mint origin-left z-50 pointer-events-none"
    />
  );
}

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  duration?: number;
  immediate?: boolean;
}

/**
 * Smooth Framer-style entrance on mount (immediate) or scroll into view.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 22,
  duration = 0.55,
  immediate = false,
}: RevealProps) {
  if (immediate) {
    return (
      <motion.div
        initial={{ opacity: 0, y }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration, delay, ease: EASE_EXPO }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration, delay, ease: EASE_EXPO }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface RevealStaggerProps {
  children: ReactNode;
  className?: string;
  stagger?: number;
  delayChildren?: number;
  immediate?: boolean;
}

export function RevealStagger({
  children,
  className,
  stagger = 0.06,
  delayChildren = 0,
  immediate = false,
}: RevealStaggerProps) {
  const variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: stagger,
        delayChildren,
      },
    },
  };

  if (immediate) {
    return (
      <motion.div
        variants={variants}
        initial="hidden"
        animate="visible"
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface RevealItemProps {
  children: ReactNode;
  className?: string;
  y?: number;
}

export function RevealItem({ children, className, y = 18 }: RevealItemProps) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.5, ease: EASE_EXPO },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface ImageMaskRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  immediate?: boolean;
}

/**
 * Editorial clip-path + gentle zoom settle for photography frames.
 */
export function ImageMaskReveal({
  children,
  className,
  delay = 0,
  immediate = false,
}: ImageMaskRevealProps) {
  const motionProps = immediate
    ? {
        initial: { opacity: 0, clipPath: 'inset(7% 0% 0% 0% round 8px)', scale: 1.04 },
        animate: { opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 8px)', scale: 1 },
      }
    : {
        initial: { opacity: 0, clipPath: 'inset(7% 0% 0% 0% round 8px)', scale: 1.04 },
        whileInView: { opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 8px)', scale: 1 },
        viewport: VIEWPORT_ONCE,
      };

  return (
    <motion.div
      {...motionProps}
      transition={{ duration: 0.72, delay, ease: EASE_EXPO }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface ParallaxFrameProps {
  children: ReactNode;
  className?: string;
  offset?: number;
}

/**
 * Subtle GPU scroll-linked parallax wrapper for editorial imagery.
 */
export function ParallaxFrame({
  children,
  className,
  offset = 14,
}: ParallaxFrameProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);

  return (
    <div ref={ref} className={`overflow-hidden ${className ?? ''}`}>
      <motion.div style={{ y }} className="w-full h-full scale-[1.06]">
        {children}
      </motion.div>
    </div>
  );
}
