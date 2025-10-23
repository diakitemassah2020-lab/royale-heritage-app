import { motion } from 'framer-motion';

interface SkeletonLoaderProps {
  className?: string;
  variant?: 'card' | 'text' | 'circle' | 'rectangle';
}

export default function SkeletonLoader({ 
  className = '', 
  variant = 'rectangle' 
}: SkeletonLoaderProps) {
  const baseClasses = 'bg-gradient-to-r from-stone-200 via-stone-100 to-stone-200 animate-shimmer';
  
  const variantClasses = {
    card: 'rounded-3xl p-8 min-h-[200px]',
    text: 'rounded-lg h-4',
    circle: 'rounded-full aspect-square',
    rectangle: 'rounded-2xl',
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
      style={{
        backgroundSize: '200% 100%',
      }}
    />
  );
}

// Card skeleton with layout
export function CardSkeleton() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-stone-50 rounded-3xl p-8 border-2 border-stone-200"
    >
      <div className="flex items-start gap-4 mb-6">
        <SkeletonLoader variant="circle" className="w-16 h-16" />
        <div className="flex-1 space-y-3">
          <SkeletonLoader variant="text" className="w-3/4" />
          <SkeletonLoader variant="text" className="w-1/2" />
        </div>
      </div>
      
      <div className="space-y-3 mb-6">
        <SkeletonLoader variant="text" className="w-full" />
        <SkeletonLoader variant="text" className="w-5/6" />
      </div>
      
      <div className="flex gap-2">
        <SkeletonLoader variant="rectangle" className="w-20 h-8 rounded-lg" />
        <SkeletonLoader variant="rectangle" className="w-20 h-8 rounded-lg" />
      </div>
    </motion.div>
  );
}

// Dashboard module card skeleton
export function ModuleCardSkeleton() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-stone-50 rounded-3xl p-8 border-2 border-stone-200"
    >
      <SkeletonLoader variant="circle" className="w-16 h-16 mb-6" />
      
      <div className="space-y-3 mb-6">
        <SkeletonLoader variant="text" className="w-2/3 h-6" />
        <SkeletonLoader variant="text" className="w-full h-4" />
      </div>
      
      <div className="space-y-2">
        <SkeletonLoader variant="text" className="w-1/2 h-10" />
        <SkeletonLoader variant="text" className="w-1/3 h-4" />
      </div>
    </motion.div>
  );
}

// List item skeleton
export function ListItemSkeleton() {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 border border-stone-200"
    >
      <div className="flex justify-between items-start">
        <div className="flex-1 space-y-2">
          <SkeletonLoader variant="text" className="w-3/4 h-5" />
          <SkeletonLoader variant="text" className="w-1/2 h-4" />
        </div>
        <SkeletonLoader variant="rectangle" className="w-16 h-6 rounded-lg" />
      </div>
    </motion.div>
  );
}

// Role card skeleton for settings
export function RoleCardSkeleton() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-stone-50 rounded-3xl p-8 border-2 border-stone-200"
    >
      <div className="flex justify-between items-start mb-6">
        <SkeletonLoader variant="circle" className="w-14 h-14" />
        <div className="flex gap-2">
          <SkeletonLoader variant="circle" className="w-8 h-8" />
          <SkeletonLoader variant="circle" className="w-8 h-8" />
        </div>
      </div>
      
      <div className="space-y-3 mb-6">
        <SkeletonLoader variant="text" className="w-2/3 h-6" />
        <SkeletonLoader variant="text" className="w-full h-4" />
        <SkeletonLoader variant="text" className="w-5/6 h-4" />
      </div>
      
      <div className="flex gap-2">
        <SkeletonLoader variant="rectangle" className="w-20 h-7 rounded-lg" />
        <SkeletonLoader variant="rectangle" className="w-16 h-7 rounded-lg" />
      </div>
    </motion.div>
  );
}
