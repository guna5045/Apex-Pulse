import React from 'react';
import { cn } from '../../utils/cn';
import { Search } from 'lucide-react';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  leftIcon?: React.ReactNode;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, leftIcon, ...props }, ref) => {
    return (
      <div className="w-full space-y-1.5">
        {label && (
          <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
            {label}
          </label>
        )}
        <div className="relative flex items-center">
          {leftIcon && (
            <div className="absolute left-3 text-slate-400 pointer-events-none">{leftIcon}</div>
          )}
          <input
            ref={ref}
            className={cn(
              'w-full rounded-lg border bg-white dark:bg-dark-card text-slate-900 dark:text-slate-100 px-3 py-2 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition-colors',
              leftIcon ? 'pl-9' : '',
              error
                ? 'border-critical-500 focus:ring-critical-500'
                : 'border-slate-300 dark:border-slate-700',
              className
            )}
            {...props}
          />
        </div>
        {error && <p className="text-xs text-critical-500">{error}</p>}
      </div>
    );
  }
);
Input.displayName = 'Input';

export const SearchInput: React.FC<InputProps> = (props) => {
  return <Input leftIcon={<Search className="w-4 h-4" />} placeholder="Search..." {...props} />;
};
