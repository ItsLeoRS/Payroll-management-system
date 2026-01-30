'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle, AlertCircle, Info, AlertTriangle } from 'lucide-react';

export type ToastType = 'success' | 'error' | 'warning' | 'info';

interface ToastProps {
    id: string;
    type: ToastType;
    title: string;
    message?: string;
    duration?: number;
    onClose: (id: string) => void;
}

const iconMap = {
    success: <CheckCircle size={20} />,
    error: <AlertCircle size={20} />,
    warning: <AlertTriangle size={20} />,
    info: <Info size={20} />,
};

const colorMap = {
    success: 'bg-success/20 border-success text-[#2E7D32]',
    error: 'bg-error/10 border-error text-error',
    warning: 'bg-warning-orange/10 border-warning-orange text-warning-orange',
    info: 'bg-primary/10 border-primary text-primary',
};

export function Toast({ id, type, title, message, duration = 5000, onClose }: ToastProps) {
    useEffect(() => {
        const timer = setTimeout(() => {
            onClose(id);
        }, duration);
        return () => clearTimeout(timer);
    }, [id, duration, onClose]);

    return (
        <motion.div
            layout
            initial={{ opacity: 0, x: 50, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 50, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 350, damping: 25 }}
            className={`
        flex items-start gap-3 p-4 rounded-xl border bg-surface shadow-lg
        min-w-[320px] max-w-[420px]
        ${colorMap[type]}
      `}
        >
            <div className="flex-shrink-0 mt-0.5">
                {iconMap[type]}
            </div>
            <div className="flex-1 min-w-0">
                <p className="font-semibold text-sm">{title}</p>
                {message && (
                    <p className="text-sm opacity-80 mt-0.5">{message}</p>
                )}
            </div>
            <button
                onClick={() => onClose(id)}
                className="flex-shrink-0 opacity-60 hover:opacity-100 transition-opacity"
            >
                <X size={18} />
            </button>
        </motion.div>
    );
}

interface ToastContainerProps {
    toasts: Array<{
        id: string;
        type: ToastType;
        title: string;
        message?: string;
    }>;
    onClose: (id: string) => void;
}

export function ToastContainer({ toasts, onClose }: ToastContainerProps) {
    return (
        <div className="fixed top-4 right-4 z-[100] flex flex-col gap-2">
            <AnimatePresence mode="popLayout">
                {toasts.map((toast) => (
                    <Toast
                        key={toast.id}
                        {...toast}
                        onClose={onClose}
                    />
                ))}
            </AnimatePresence>
        </div>
    );
}

// Hook for toast management
export function useToast() {
    const [toasts, setToasts] = useState<Array<{
        id: string;
        type: ToastType;
        title: string;
        message?: string;
    }>>([]);

    const addToast = (type: ToastType, title: string, message?: string) => {
        const id = Math.random().toString(36).substr(2, 9);
        setToasts((prev) => [...prev, { id, type, title, message }]);
    };

    const removeToast = (id: string) => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
    };

    return {
        toasts,
        success: (title: string, message?: string) => addToast('success', title, message),
        error: (title: string, message?: string) => addToast('error', title, message),
        warning: (title: string, message?: string) => addToast('warning', title, message),
        info: (title: string, message?: string) => addToast('info', title, message),
        removeToast,
    };
}
