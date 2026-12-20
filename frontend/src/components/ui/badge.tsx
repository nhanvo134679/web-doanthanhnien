import type { HTMLAttributes } from 'react';

type BadgeTone = 'blue' | 'red' | 'green' | 'slate';

const TONE_CLASSES: Record<BadgeTone, string> = {
  blue: 'bg-sky-50 text-[#0066B3] border-sky-200',
  red: 'bg-red-50 text-[#D9232E] border-red-200',
  green: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  slate: 'bg-slate-100 text-slate-700 border-slate-200',
};

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone;
}

export function Badge({ tone = 'blue', className = '', children, ...props }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${TONE_CLASSES[tone]} ${className}`}
      {...props}
    >
      {children}
    </span>
  );
}
