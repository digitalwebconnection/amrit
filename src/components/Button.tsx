/*
From Uiverse.io by cssbuttons-io - https://uiverse.io/cssbuttons-io/slippery-jellyfish-67
MIT License, Copyright (c) cssbuttons-io (cssbuttons.io)
*/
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
      ? 'bg-primary-orange text-white shadow-sm uiverse-hover-fill uiverse-hover-fill-blue'
      : variant === 'secondary'
        ? 'bg-primary-blue text-white shadow-sm uiverse-hover-fill uiverse-hover-fill-orange'
        : 'border-2 border-primary-orange text-primary-orange uiverse-hover-fill uiverse-hover-fill-orange';

  return (
    <button
      type="button"
      className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg font-bold text-xs sm:text-sm cursor-pointer ${styles} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
};

export default Button;
