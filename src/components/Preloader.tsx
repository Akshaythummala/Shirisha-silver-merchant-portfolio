import { motion, AnimatePresence } from 'framer-motion';

interface PreloaderProps {
  isLoading: boolean;
}

export default function Preloader({ isLoading }: PreloaderProps) {
  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          className="fixed inset-0 z-[99999] flex flex-col items-center justify-center"
          style={{ background: '#080605' }}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.8, ease: 'easeInOut' } }}
        >
          {/* Outer decorative ring */}
          <div className="relative flex items-center justify-center">
            <div
              className="preloader-ring rounded-full"
              style={{ width: 80, height: 80 }}
            />
            <div
              className="preloader-ring rounded-full absolute"
              style={{
                width: 60,
                height: 60,
                animationDirection: 'reverse',
                animationDuration: '0.9s',
                borderTopColor: '#B76E79',
                borderRightColor: 'rgba(183,110,121,0.3)',
              }}
            />
            {/* Center diamond */}
            <div
              className="absolute"
              style={{
                width: 10,
                height: 10,
                background: '#C9A84C',
                transform: 'rotate(45deg)',
                boxShadow: '0 0 12px #C9A84C',
              }}
            />
          </div>

          <motion.p
            className="mt-8 font-heading text-gold tracking-[0.4em] text-sm uppercase"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: [0.4, 1, 0.4], y: 0 }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            style={{ color: '#C9A84C' }}
          >
            Vinod Thummala
          </motion.p>
          <p
            className="mt-2 font-body text-xs tracking-widest uppercase"
            style={{ color: 'rgba(245,236,215,0.4)' }}
          >
            Master Goldsmith
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
