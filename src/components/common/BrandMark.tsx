import React from 'react';
import { Briefcase } from 'lucide-react';

interface BrandMarkProps {
  compact?: boolean;
  className?: string;
}

export const BrandMark: React.FC<BrandMarkProps> = ({ compact = false, className = '' }) => {
  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-indigo-600 text-white shadow-xs">
        <Briefcase className="h-4 w-4" aria-hidden="true" />
      </span>
      {!compact && (
        <span className="font-display text-lg font-bold tracking-tight text-slate-900 dark:text-white">
          JobPilot
        </span>
      )}
    </span>
  );
};
