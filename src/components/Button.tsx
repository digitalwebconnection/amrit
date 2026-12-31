import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  className = '',
  children,
  ...rest
}) => {
  const styles =
    variant === 'primary'
      ? 'bg-primary-orange hover:bg-primary-blue text-white shadow-sm'
      : variant === 'secondary'
        ? 'bg-primary-blue hover:bg-primary-orange text-white shadow-sm'
        : 'border border-primary-orange text-primary-orange hover:bg-primary-orange hover:text-white';

  return (
    <button
      type="button"
      className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg font-bold text-xs sm:text-sm transition-colors cursor-pointer ${styles} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
};

export default Button;
