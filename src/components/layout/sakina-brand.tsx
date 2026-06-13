'use client';

import { cn } from '@/lib/utils';
import type { ReactNode } from 'react';

interface SakinaLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
  className?: string;
}

export function SakinaLogo({ size = 'md', showText = true, className }: SakinaLogoProps) {
  const sizes = {
    sm: { icon: 'w-8 h-8', text: 'text-sm' },
    md: { icon: 'w-10 h-10', text: 'text-base' },
    lg: { icon: 'w-14 h-14', text: 'text-xl' },
  };

  return (
    <div className={cn('flex items-center gap-2', className)}>
      <div className={cn(
        sizes[size].icon,
        'rounded-lg bg-gradient-to-br from-sakina-emerald to-sakina-emerald-glow flex items-center justify-center'
      )}>
        <svg viewBox="0 0 40 40" className="w-full h-full p-1.5" fill="none">
          {/* محراب مجرد */}
          <path
            d="M20 6C20 6 12 12 12 20C12 28 12 32 12 32L28 32C28 32 28 28 28 20C28 12 20 6 20 6Z"
            stroke="currentColor"
            strokeWidth="1.5"
            className="text-sakina-bg/30"
          />
          {/* موجات صوتية */}
          <path d="M16 20 Q18 17 20 20 Q22 23 24 20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="text-sakina-bg" />
          <circle cx="20" cy="20" r="3" fill="currentColor" className="text-sakina-bg" />
          {/* هلال */}
          <path d="M18 13 A5 5 0 0 1 23 13" stroke="currentColor" strokeWidth="1" className="text-sakina-gold" opacity="0.7" />
        </svg>
      </div>
      {showText && (
        <div>
          <h1 className={cn('font-heading font-bold text-foreground leading-tight', sizes[size].text)}>
            سَكِينَة
          </h1>
          {size !== 'sm' && (
            <p className="text-[9px] text-sakina-gold leading-tight">
              صوتٌ يطمئن له القلب
            </p>
          )}
        </div>
      )}
    </div>
  );
}

interface LiveBadgeProps {
  className?: string;
}

export function LiveBadge({ className }: LiveBadgeProps) {
  return (
    <span className={cn(
      'inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-red-500/20 text-red-400 text-[10px] font-medium',
      className
    )}>
      <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
      بث مباشر
    </span>
  );
}

interface SectionHeaderProps {
  title: string;
  action?: ReactNode;
  className?: string;
}

export function SectionHeader({ title, action, className }: SectionHeaderProps) {
  return (
    <div className={cn('flex items-center justify-between mb-4', className)}>
      <h2 className="text-lg font-heading font-bold text-foreground">
        {title}
      </h2>
      {action}
    </div>
  );
}

interface IslamicPatternProps {
  className?: string;
  opacity?: number;
}

export function IslamicPattern({ className, opacity = 0.03 }: IslamicPatternProps) {
  return (
    <div
      className={cn('absolute inset-0 pointer-events-none overflow-hidden', className)}
      style={{ opacity }}
      aria-hidden="true"
    >
      <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="islamic-pattern" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M30 0 L60 30 L30 60 L0 30Z" fill="none" stroke="currentColor" strokeWidth="0.5" />
            <circle cx="30" cy="30" r="8" fill="none" stroke="currentColor" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#islamic-pattern)" />
      </svg>
    </div>
  );
}
