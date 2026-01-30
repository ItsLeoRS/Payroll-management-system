'use client';

import { ButtonHTMLAttributes, forwardRef } from 'react';
import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
    size?: 'sm' | 'md' | 'lg';
    isLoading?: boolean;
    leftIcon?: React.ReactNode;
    rightIcon?: React.ReactNode;
}

const variantStyles = {
    primary: `
    bg-primary text-beige 
    hover:bg-primary-hover 
    shadow-md hover:shadow-lg
  `,
    secondary: `
    bg-secondary text-beige 
    hover:bg-secondary-hover
    shadow-sm hover:shadow-md
  `,
    ghost: `
    bg-transparent text-text-primary 
    hover:bg-background
    border border-border hover:border-border-strong
  `,
    danger: `
    bg-error text-white 
    hover:bg-[#c13d47]
    shadow-md hover:shadow-lg
  `,
};

const sizeStyles = {
    sm: 'h-8 px-3 text-sm gap-1.5',
    md: 'h-10 px-4 text-sm gap-2',
    lg: 'h-12 px-6 text-base gap-2.5',
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
    (
        {
            children,
            variant = 'primary',
            size = 'md',
            isLoading = false,
            leftIcon,
            rightIcon,
            disabled,
            className = '',
            ...props
        },
        ref
    ) => {
        return (
            <motion.button
                ref={ref}
                className={`
          inline-flex items-center justify-center font-medium rounded-lg
          transition-colors duration-200 relative overflow-hidden
          disabled:opacity-50 disabled:cursor-not-allowed
          ${variantStyles[variant]}
          ${sizeStyles[size]}
          ${className}
        `}
                disabled={disabled || isLoading}
                whileHover={{ y: -2, transition: { duration: 0.2 } }}
                whileTap={{ y: 1, transition: { duration: 0.1 } }}
                {...(props as any)}
            >
                {isLoading && (
                    <Loader2 className="w-4 h-4 animate-spin mr-2" />
                )}
                {!isLoading && leftIcon && <span className="flex-shrink-0">{leftIcon}</span>}
                {children}
                {!isLoading && rightIcon && <span className="flex-shrink-0">{rightIcon}</span>}
            </motion.button>
        );
    }
);

Button.displayName = 'Button';
