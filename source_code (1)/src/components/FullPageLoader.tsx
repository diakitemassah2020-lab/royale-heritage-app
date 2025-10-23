import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import LoadingSpinner from './LoadingSpinner';

interface FullPageLoaderProps {
  isLoading: boolean;
  message?: string;
}

export default function FullPageLoader({ isLoading, message }: FullPageLoaderProps) {
  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-stone-100 via-neutral-50 to-zinc-100"
        >
          {/* Background texture */}
          <div 
            className="absolute inset-0 opacity-[0.02]"
            style={{
              backgroundImage: 'radial-gradient(circle at 2px 2px, #000 1px, transparent 1px)',
              backgroundSize: '40px 40px',
            }}
          />

          <div className="relative z-10 flex flex-col items-center gap-6">
            {/* Animated logo/icon */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ 
                scale: 1, 
                opacity: 1,
              }}
              transition={{ duration: 0.5 }}
              className="relative"
            >
              <motion.div
                className="w-20 h-20 rounded-3xl bg-gradient-to-br from-stone-700 via-stone-600 to-stone-800 shadow-2xl shadow-stone-900/20 flex items-center justify-center"
                animate={{
                  boxShadow: [
                    '0 20px 25px -5px rgb(28 25 23 / 0.2), 0 8px 10px -6px rgb(28 25 23 / 0.2)',
                    '0 25px 50px -12px rgb(28 25 23 / 0.3)',
                    '0 20px 25px -5px rgb(28 25 23 / 0.2), 0 8px 10px -6px rgb(28 25 23 / 0.2)',
                  ],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              >
                <Sparkles className="w-10 h-10 text-stone-50" strokeWidth={2} />
              </motion.div>

              {/* Orbiting dots */}
              {[0, 1, 2].map((index) => (
                <motion.div
                  key={index}
                  className="absolute w-3 h-3 bg-stone-800 rounded-full"
                  style={{
                    top: '50%',
                    left: '50%',
                  }}
                  animate={{
                    x: [
                      Math.cos((index * 120 * Math.PI) / 180) * 40,
                      Math.cos(((index * 120 + 360) * Math.PI) / 180) * 40,
                    ],
                    y: [
                      Math.sin((index * 120 * Math.PI) / 180) * 40,
                      Math.sin(((index * 120 + 360) * Math.PI) / 180) * 40,
                    ],
                    scale: [1, 1.2, 1],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: 'linear',
                    delay: index * 0.3,
                  }}
                />
              ))}
            </motion.div>

            {/* Loading text */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="flex flex-col items-center gap-4"
            >
              <LoadingSpinner size="md" color="stone" />
              
              {message && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="text-lg font-medium text-stone-700 tracking-wide"
                >
                  {message}
                </motion.p>
              )}

              {/* Animated dots */}
              <div className="flex gap-1.5">
                {[0, 1, 2].map((index) => (
                  <motion.div
                    key={index}
                    className="w-2 h-2 bg-stone-600 rounded-full"
                    animate={{
                      opacity: [0.3, 1, 0.3],
                    }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      delay: index * 0.2,
                      ease: 'easeInOut',
                    }}
                  />
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
