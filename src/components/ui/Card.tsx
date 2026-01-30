'use client';

import { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface CardProps {
    children: ReactNode;
    className?: string;
    hoverable?: boolean;
    padding?: 'none' | 'sm' | 'md' | 'lg';
}

const paddingStyles = {
    none: '',
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
};

export function Card({
    children,
    className = '',
    hoverable = false,
    padding = 'md'
}: CardProps) {
    return (
        <motion.div
            className={`
        bg-surface rounded-xl border border-border
        shadow-sm
        ${hoverable ? 'cursor-pointer' : ''}
        ${paddingStyles[padding]}
        ${className}
      `}
            whileHover={hoverable ? {
                y: -4,
                boxShadow: 'var(--shadow-lg)',
                transition: { duration: 0.2 }
            } : undefined}
        >
            {children}
        </motion.div>
    );
}

interface MetricCardProps {
    title: string;
    value: string | number;
    change?: {
        value: number;
        isPositive: boolean;
    };
    icon?: ReactNode;
    trend?: 'up' | 'down' | 'neutral';
    subtitle?: string;
}

export function MetricCard({
    title,
    value,
    change,
    icon,
    trend,
    subtitle
}: MetricCardProps) {
    return (
        <Card hoverable className="relative overflow-hidden">
            <div className="flex items-start justify-between">
                <div className="space-y-2">
                    <p className="text-sm font-medium text-text-muted">{title}</p>
                    <motion.p
                        className="text-3xl font-bold text-text-primary"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: 0.1 }}
                    >
                        {value}
                    </motion.p>
                    {change && (
                        <motion.div
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.3, delay: 0.2 }}
                            className="flex items-center gap-1"
                        >
                            <span
                                className={`text-sm font-medium ${change.isPositive ? 'text-[#2E7D32]' : 'text-error'
                                    }`}
                            >
                                {change.isPositive ? '+' : ''}{change.value}%
                            </span>
                            <span className="text-xs text-text-muted">vs last period</span>
                        </motion.div>
                    )}
                    {subtitle && (
                        <p className="text-xs text-text-muted">{subtitle}</p>
                    )}
                </div>
                {icon && (
                    <motion.div
                        className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    >
                        {icon}
                    </motion.div>
                )}
            </div>

            {/* Decorative gradient */}
            <div
                className={`absolute bottom-0 left-0 right-0 h-1 ${trend === 'up' ? 'bg-gradient-to-r from-success to-[#8fb59b]' :
                        trend === 'down' ? 'bg-gradient-to-r from-error to-[#e87373]' :
                            'bg-gradient-to-r from-primary to-secondary'
                    }`}
            />
        </Card>
    );
}

interface ActionCardProps {
    title: string;
    description: string;
    icon: ReactNode;
    action?: {
        label: string;
        onClick: () => void;
    };
    variant?: 'default' | 'gradient';
}

export function ActionCard({
    title,
    description,
    icon,
    action,
    variant = 'default',
}: ActionCardProps) {
    return (
        <motion.div
            className={`
        rounded-xl p-6 cursor-pointer relative overflow-hidden
        ${variant === 'gradient'
                    ? 'bg-gradient-to-br from-dark-teal to-air-force-blue text-beige'
                    : 'bg-surface border border-border text-text-primary'
                }
      `}
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
            whileTap={{ scale: 0.98 }}
        >
            <div className="flex items-start gap-4">
                <div className={`
          w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0
          ${variant === 'gradient' ? 'bg-white/20' : 'bg-primary/10 text-primary'}
        `}>
                    {icon}
                </div>
                <div className="flex-1 min-w-0">
                    <h3 className="font-semibold mb-1">{title}</h3>
                    <p className={`text-sm ${variant === 'gradient' ? 'text-beige/80' : 'text-text-muted'}`}>
                        {description}
                    </p>
                </div>
            </div>
            {action && (
                <motion.button
                    className={`
            mt-4 text-sm font-medium
            ${variant === 'gradient' ? 'text-beige hover:text-white' : 'text-primary hover:underline'}
          `}
                    whileHover={{ x: 4 }}
                >
                    {action.label} →
                </motion.button>
            )}
        </motion.div>
    );
}
