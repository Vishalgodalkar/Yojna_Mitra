import { clsx } from "clsx";
import type { InputHTMLAttributes, ReactNode } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: ReactNode;
  hint?: string;
}

export default function Input({ label, error, icon, hint, className, id, ...props }: InputProps) {
  const inputId = id ?? label?.toLowerCase().replace(/\s+/g, "-");
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={inputId} className="text-sm font-semibold text-on-surface">
          {label}
        </label>
      )}
      <div className="relative">
        {icon && (
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-outline pointer-events-none">
            {icon}
          </span>
        )}
        <input
          id={inputId}
          {...props}
          className={clsx(
            "w-full h-12 border-2 rounded-xl bg-white text-on-surface placeholder:text-outline transition-colors",
            "focus:outline-none focus:border-primary",
            icon ? "pl-11 pr-4" : "px-4",
            error ? "border-red-400" : "border-gray-200",
            className
          )}
        />
      </div>
      {hint && !error && <p className="text-xs text-outline">{hint}</p>}
      {error && <p className="text-xs text-red-600 font-medium">{error}</p>}
    </div>
  );
}
