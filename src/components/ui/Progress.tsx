'use client';

import { motion } from 'framer-motion';

interface ProgressProps {
    value: number;
    max?: number;
    size?: 'sm' | 'md' | 'lg';
    variant?: 'default' | 'success' | 'warning' | 'error';
    showLabel?: boolean;
    label?: string;
}

const sizeStyles = {
    sm: 'h-1',
    md: 'h-2',
    lg: 'h-3',
};

const variantStyles = {
    default: 'bg-primary',
    success: 'bg-success',
    warning: 'bg-warning-orange',
    error: 'bg-error',
};

export function Progress({
    value,
    max = 100,
    size = 'md',
    variant = 'default',
    showLabel = false,
    label,
}: ProgressProps) {
    const percentage = Math.min(Math.max((value / max) * 100, 0), 100);

    return (
        <div className="w-full">
            {(showLabel || label) && (
                <div className="flex justify-between items-center mb-1.5">
                    {label && <span className="text-sm text-text-muted">{label}</span>}
                    {showLabel && (
                        <span className="text-sm font-medium text-text-primary">
                            {percentage.toFixed(0)}%
                        </span>
                    )}
                </div>
            )}
            <div className={`w-full rounded-full bg-border overflow-hidden ${sizeStyles[size]}`}>
                <motion.div
                    className={`h-full rounded-full ${variantStyles[variant]}`}
                    initial={{ width: 0 }}
                    animate={{ width: `${percentage}%` }}
                    transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
                />
            </div>
        </div>
    );
}

interface SteppedProgressProps {
    steps: Array<{
        label: string;
        completed: boolean;
        active?: boolean;
    }>;
}

export function SteppedProgress({ steps }: SteppedProgressProps) {
    return (
        <div className="flex items-center justify-between">
            {steps.map((step, index) => (
                <div key={index} className="flex items-center">
                    {/* Step Circle */}
                    <motion.div
                        className={`
              w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium
              transition-colors duration-300
              ${step.completed
                                ? 'bg-success text-ink-black'
                                : step.active
                                    ? 'bg-primary text-beige ring-4 ring-primary/20'
                                    : 'bg-border text-text-muted'
                            }
            `}
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: index * 0.1 }}
                    >
                        {step.completed ? (
                            <motion.svg
                                initial={{ pathLength: 0 }}
                                animate={{ pathLength: 1 }}
                                transition={{ duration: 0.3 }}
                                className="w-4 h-4"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth={3}
                            >
                                <motion.path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M5 13l4 4L19 7"
                                />
                            </motion.svg>
                        ) : (
                            index + 1
                        )}
                    </motion.div>

                    {/* Connector Line */}
                    {index < steps.length - 1 && (
                        <div className="flex-1 mx-2 h-0.5 bg-border overflow-hidden">
                            <motion.div
                                className="h-full bg-success"
                                initial={{ width: 0 }}
                                animate={{ width: step.completed ? '100%' : '0%' }}
                                transition={{ duration: 0.4, delay: index * 0.1 }}
                            />
                        </div>
                    )}
                </div>
            ))}
        </div>
    );
}

interface CircularProgressProps {
    value: number;
    size?: number;
    strokeWidth?: number;
    variant?: 'default' | 'success' | 'warning' | 'error';
    showValue?: boolean;
}

export function CircularProgress({
    value,
    size = 80,
    strokeWidth = 6,
    variant = 'default',
    showValue = true,
}: CircularProgressProps) {
    const radius = (size - strokeWidth) / 2;
    const circumference = radius * 2 * Math.PI;
    const offset = circumference - (value / 100) * circumference;

    const colorMap = {
        default: '#598392',
        success: '#AEC3B0',
        warning: '#E87F3A',
        error: '#D64550',
    };

    return (
        <div className="relative inline-flex items-center justify-center">
            <svg width={size} height={size} className="-rotate-90">
                {/* Background Circle */}
                <circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    fill="none"
                    stroke="var(--border)"
                    strokeWidth={strokeWidth}
                />
                {/* Progress Circle */}
                <motion.circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    fill="none"
                    stroke={colorMap[variant]}
                    strokeWidth={strokeWidth}
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    initial={{ strokeDashoffset: circumference }}
                    animate={{ strokeDashoffset: offset }}
                    transition={{ duration: 1, ease: [0.4, 0, 0.2, 1] }}
                />
            </svg>
            {showValue && (
                <motion.span
                    className="absolute text-lg font-bold text-text-primary"
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5 }}
                >
                    {value}%
                </motion.span>
            )}
        </div>
    );
}
