'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Search,
    Bell,
    Sun,
    Moon,
    ChevronDown,
    LogOut,
    User,
    Settings,
    HelpCircle,
} from 'lucide-react';

interface Notification {
    id: string;
    title: string;
    message: string;
    time: string;
    read: boolean;
    type: 'info' | 'success' | 'warning' | 'error';
}

const mockNotifications: Notification[] = [
    {
        id: '1',
        title: 'Payroll Processing',
        message: 'January payroll is ready for review',
        time: '5 min ago',
        read: false,
        type: 'info',
    },
    {
        id: '2',
        title: 'Tax Filing Reminder',
        message: 'Form 941 due in 3 days',
        time: '1 hour ago',
        read: false,
        type: 'warning',
    },
    {
        id: '3',
        title: 'New Employee',
        message: 'Sarah Johnson has completed onboarding',
        time: '2 hours ago',
        read: true,
        type: 'success',
    },
];

export function TopNav() {
    const [isDark, setIsDark] = useState(false);
    const [showNotifications, setShowNotifications] = useState(false);
    const [showUserMenu, setShowUserMenu] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');

    const toggleTheme = () => {
        setIsDark(!isDark);
        document.documentElement.setAttribute('data-theme', isDark ? 'light' : 'dark');
    };

    const unreadCount = mockNotifications.filter((n) => !n.read).length;

    return (
        <header className="h-16 bg-surface border-b border-border flex items-center justify-between px-6">
            {/* Search */}
            <div className="flex-1 max-w-xl">
                <div className="relative">
                    <Search
                        size={18}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted"
                    />
                    <input
                        type="text"
                        placeholder="Search employees, payroll, reports..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full h-10 pl-10 pr-4 rounded-lg bg-background border border-border
                       text-text-primary placeholder:text-text-muted
                       focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20
                       transition-all duration-200"
                    />
                    <kbd className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-text-muted
                          bg-background border border-border px-1.5 py-0.5 rounded">
                        ⌘K
                    </kbd>
                </div>
            </div>

            {/* Right Section */}
            <div className="flex items-center gap-2">
                {/* Theme Toggle */}
                <motion.button
                    onClick={toggleTheme}
                    className="w-10 h-10 rounded-lg flex items-center justify-center
                     text-text-secondary hover:bg-background hover:text-text-primary
                     transition-colors duration-200"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                >
                    <AnimatePresence mode="wait">
                        {isDark ? (
                            <motion.div
                                key="sun"
                                initial={{ rotate: -90, opacity: 0 }}
                                animate={{ rotate: 0, opacity: 1 }}
                                exit={{ rotate: 90, opacity: 0 }}
                                transition={{ duration: 0.2 }}
                            >
                                <Sun size={20} />
                            </motion.div>
                        ) : (
                            <motion.div
                                key="moon"
                                initial={{ rotate: 90, opacity: 0 }}
                                animate={{ rotate: 0, opacity: 1 }}
                                exit={{ rotate: -90, opacity: 0 }}
                                transition={{ duration: 0.2 }}
                            >
                                <Moon size={20} />
                            </motion.div>
                        )}
                    </AnimatePresence>
                </motion.button>

                {/* Notifications */}
                <div className="relative">
                    <motion.button
                        onClick={() => {
                            setShowNotifications(!showNotifications);
                            setShowUserMenu(false);
                        }}
                        className="w-10 h-10 rounded-lg flex items-center justify-center relative
                       text-text-secondary hover:bg-background hover:text-text-primary
                       transition-colors duration-200"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <Bell size={20} />
                        {unreadCount > 0 && (
                            <motion.span
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                className="absolute top-1.5 right-1.5 w-4 h-4 bg-error-red text-white 
                           text-[10px] font-bold rounded-full flex items-center justify-center"
                            >
                                {unreadCount}
                            </motion.span>
                        )}
                    </motion.button>

                    <AnimatePresence>
                        {showNotifications && (
                            <motion.div
                                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                transition={{ duration: 0.2 }}
                                className="absolute right-0 top-12 w-80 bg-surface rounded-xl shadow-xl 
                           border border-border overflow-hidden z-50"
                            >
                                <div className="px-4 py-3 border-b border-border flex items-center justify-between">
                                    <h3 className="font-semibold text-text-primary">Notifications</h3>
                                    <button className="text-xs text-primary hover:underline">
                                        Mark all as read
                                    </button>
                                </div>
                                <div className="max-h-80 overflow-y-auto">
                                    {mockNotifications.map((notification) => (
                                        <motion.div
                                            key={notification.id}
                                            className={`px-4 py-3 border-b border-border last:border-0 cursor-pointer
                                  hover:bg-background transition-colors
                                  ${!notification.read ? 'bg-primary/5' : ''}`}
                                            whileHover={{ x: 4 }}
                                        >
                                            <div className="flex items-start gap-3">
                                                <div
                                                    className={`w-2 h-2 rounded-full mt-2 flex-shrink-0
                            ${notification.type === 'info' ? 'bg-primary' : ''}
                            ${notification.type === 'success' ? 'bg-success' : ''}
                            ${notification.type === 'warning' ? 'bg-warning-orange' : ''}
                            ${notification.type === 'error' ? 'bg-error' : ''}
                          `}
                                                />
                                                <div className="flex-1 min-w-0">
                                                    <p className="text-sm font-medium text-text-primary">
                                                        {notification.title}
                                                    </p>
                                                    <p className="text-sm text-text-muted truncate">
                                                        {notification.message}
                                                    </p>
                                                    <p className="text-xs text-text-muted mt-1">
                                                        {notification.time}
                                                    </p>
                                                </div>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                                <div className="px-4 py-3 border-t border-border">
                                    <button className="w-full text-center text-sm text-primary font-medium hover:underline">
                                        View all notifications
                                    </button>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* User Menu */}
                <div className="relative ml-2">
                    <motion.button
                        onClick={() => {
                            setShowUserMenu(!showUserMenu);
                            setShowNotifications(false);
                        }}
                        className="flex items-center gap-3 px-3 py-2 rounded-lg
                       hover:bg-background transition-colors duration-200"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                    >
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-air-force-blue to-dark-teal 
                            flex items-center justify-center text-beige font-semibold text-sm">
                            JD
                        </div>
                        <div className="hidden md:block text-left">
                            <p className="text-sm font-medium text-text-primary">John Doe</p>
                            <p className="text-xs text-text-muted">Administrator</p>
                        </div>
                        <ChevronDown size={16} className="text-text-muted hidden md:block" />
                    </motion.button>

                    <AnimatePresence>
                        {showUserMenu && (
                            <motion.div
                                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                transition={{ duration: 0.2 }}
                                className="absolute right-0 top-14 w-56 bg-surface rounded-xl shadow-xl 
                           border border-border overflow-hidden z-50"
                            >
                                <div className="px-4 py-3 border-b border-border">
                                    <p className="text-sm font-medium text-text-primary">John Doe</p>
                                    <p className="text-xs text-text-muted">john.doe@acmecorp.com</p>
                                </div>
                                <div className="py-2">
                                    {[
                                        { icon: <User size={16} />, label: 'My Profile', href: '/profile' },
                                        { icon: <Settings size={16} />, label: 'Settings', href: '/settings' },
                                        { icon: <HelpCircle size={16} />, label: 'Help & Support', href: '/help' },
                                    ].map((item) => (
                                        <motion.a
                                            key={item.href}
                                            href={item.href}
                                            className="flex items-center gap-3 px-4 py-2 text-sm text-text-secondary
                                 hover:bg-background hover:text-text-primary transition-colors"
                                            whileHover={{ x: 4 }}
                                        >
                                            {item.icon}
                                            {item.label}
                                        </motion.a>
                                    ))}
                                </div>
                                <div className="py-2 border-t border-border">
                                    <motion.button
                                        className="flex items-center gap-3 px-4 py-2 w-full text-sm text-error
                               hover:bg-error/10 transition-colors"
                                        whileHover={{ x: 4 }}
                                    >
                                        <LogOut size={16} />
                                        Sign Out
                                    </motion.button>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </header>
    );
}
