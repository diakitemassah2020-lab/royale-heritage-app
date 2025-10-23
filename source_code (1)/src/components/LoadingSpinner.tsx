import { motion } from 'framer-motion';

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  color?: 'stone' | 'slate' | 'white';
  className?: string;
}

export default function LoadingSpinner({ 
  size = 'md', 
  color = 'stone',
  className = '' 
}: LoadingSpinnerProps) {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
    xl: 'w-16 h-16',
  };

  const colorClasses = {
    stone: 'border-stone-300 border-t-stone-900',
    slate: 'border-slate-300 border-t-slate-900',
    white: 'border-white/30 border-t-white',
  };

  return (
    <motion.div
      className={`${sizeClasses[size]} ${colorClasses[color]} border-4 rounded-full ${className}`}
      animate={{ rotate: 360 }}
      transition={{
        duration: 1,
        repeat: Infinity,
        ease: 'linear',
      }}
    />
  );
}

// Dots loader variant
export function LoadingDots({ 
  color = 'stone',
  className = '' 
}: { color?: 'stone' | 'slate' | 'white'; className?: string }) {
  const colorClasses = {
    stone: 'bg-stone-900',
    slate: 'bg-slate-900',
    white: 'bg-white',
  };

  return (
    <div className={`flex items-center gap-1.5 ${className}`}>
      {[0, 1, 2].map((index) => (
        <motion.div
          key={index}
          className={`w-2 h-2 rounded-full ${colorClasses[color]}`}
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.5, 1, 0.5],
          }}
          transition={{
            duration: 1,
            repeat: Infinity,
            delay: index * 0.15,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}

// Pulse loader variant
export function LoadingPulse({ 
  color = 'stone',
  className = '' 
}: { color?: 'stone' | 'slate' | 'white'; className?: string }) {
  const colorClasses = {
    stone: 'bg-stone-900',
    slate: 'bg-slate-900',
    white: 'bg-white',
  };

  return (
    <div className={`flex items-center justify-center ${className}`}>
      <motion.div
        className={`w-12 h-12 rounded-full ${colorClasses[color]}`}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.5, 0.8, 0.5],
        }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
    </div>
  );
}
