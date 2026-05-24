import { ButtonHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

export function Button({ className, ...props }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={cn(
        'rounded-xl px-5 py-2.5 font-semibold transition duration-200',
        'bg-gradient-to-r from-cyan-500 to-blue-600 text-white hover:opacity-90',
        className
      )}
      {...props}
    />
  );
}
