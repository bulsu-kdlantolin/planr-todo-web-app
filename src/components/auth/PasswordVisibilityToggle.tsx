import React from 'react';
import { Eye, EyeOff } from 'lucide-react';

type PasswordVisibilityToggleProps = {
  visible: boolean;
  onToggle: () => void;
  passwordLabel?: string;
  disabled?: boolean;
};

export const PasswordVisibilityToggle: React.FC<PasswordVisibilityToggleProps> = ({
  visible,
  onToggle,
  passwordLabel = 'password',
  disabled = false
}) => (
  <button
    type="button"
    onClick={onToggle}
    disabled={disabled}
    aria-label={`${visible ? 'Hide' : 'Show'} ${passwordLabel}`}
    aria-pressed={visible}
    className="z-10 absolute right-1 top-1/2 -translate-y-1/2 min-h-11 min-w-11 inline-flex items-center justify-center rounded-lg text-secondary hover:text-on-surface transition-colors cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-container focus-visible:ring-offset-2 focus-visible:ring-offset-surface-lowest"
  >
    {visible ? (
      <EyeOff className="w-4 h-4" aria-hidden="true" />
    ) : (
      <Eye className="w-4 h-4" aria-hidden="true" />
    )}
  </button>
);
