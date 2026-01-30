'use client';

import { motion } from 'framer-motion';
import {
    Settings,
    Building2,
    CreditCard,
    Bell,
    Shield,
    Users,
    FileText,
    Globe,
    Palette,
    ChevronRight,
    Check,
    AlertCircle,
} from 'lucide-react';
import { MainLayout } from '@/components/layout';
import { Button, Card } from '@/components/ui';

const settingsSections = [
    {
        id: 'company',
        name: 'Company Settings',
        icon: <Building2 size={20} />,
        description: 'Manage company information and legal details',
        items: ['Company Profile', 'Locations', 'Departments', 'Pay Schedules'],
    },
    {
        id: 'payroll',
        name: 'Payroll Settings',
        icon: <CreditCard size={20} />,
        description: 'Configure payroll processing and bank accounts',
        items: ['Payment Methods', 'Direct Deposit', 'Tax Settings', 'Deduction Types'],
    },
    {
        id: 'notifications',
        name: 'Notifications',
        icon: <Bell size={20} />,
        description: 'Control email and in-app notification preferences',
        items: ['Email Alerts', 'Push Notifications', 'Reminder Settings'],
    },
    {
        id: 'security',
        name: 'Security & Access',
        icon: <Shield size={20} />,
        description: 'Manage security settings and user access',
        items: ['Two-Factor Auth', 'Password Policy', 'Session Management', 'Audit Logs'],
    },
    {
        id: 'users',
        name: 'Users & Permissions',
        icon: <Users size={20} />,
        description: 'Manage admin users and role permissions',
        items: ['Admin Users', 'Roles', 'Permission Groups'],
    },
    {
        id: 'compliance',
        name: 'Compliance',
        icon: <FileText size={20} />,
        description: 'Configure compliance and regulatory settings',
        items: ['Tax Jurisdictions', 'Form Settings', 'Filing Preferences'],
    },
];

const quickSettings = [
    { label: 'Automatic Payroll', enabled: true, description: 'Run payroll automatically on schedule' },
    { label: 'Email Notifications', enabled: true, description: 'Send email alerts for important events' },
    { label: 'Two-Factor Auth', enabled: true, description: 'Require 2FA for all admin accounts' },
    { label: 'Employee Self-Service', enabled: true, description: 'Allow employees to update their info' },
    { label: 'Auto-approve Timesheets', enabled: false, description: 'Automatically approve regular hours' },
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.1 },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
};

export default function SettingsPage() {
    return (
        <MainLayout>
            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="space-y-6"
            >
                {/* Page Header */}
                <motion.div variants={itemVariants}>
                    <h1 className="text-2xl font-bold text-text-primary">Settings</h1>
                    <p className="text-text-muted mt-1">Manage your PayFlow Pro configuration</p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Settings Navigation */}
                    <motion.div variants={itemVariants} className="lg:col-span-2 space-y-4">
                        {settingsSections.map((section, index) => (
                            <motion.div
                                key={section.id}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <Card hoverable className="cursor-pointer">
                                    <div className="flex items-start gap-4">
                                        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                                            {section.icon}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center justify-between">
                                                <h3 className="font-semibold text-text-primary">{section.name}</h3>
                                                <ChevronRight size={18} className="text-text-muted" />
                                            </div>
                                            <p className="text-sm text-text-muted mt-1">{section.description}</p>
                                            <div className="flex flex-wrap gap-2 mt-3">
                                                {section.items.map((item) => (
                                                    <span
                                                        key={item}
                                                        className="text-xs px-2 py-1 rounded-full bg-background text-text-muted"
                                                    >
                                                        {item}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </Card>
                            </motion.div>
                        ))}
                    </motion.div>

                    {/* Quick Settings Sidebar */}
                    <motion.div variants={itemVariants} className="space-y-6">
                        <Card>
                            <h3 className="text-lg font-semibold text-text-primary mb-4">Quick Settings</h3>
                            <div className="space-y-4">
                                {quickSettings.map((setting) => (
                                    <div key={setting.label} className="flex items-start justify-between gap-4">
                                        <div className="flex-1">
                                            <p className="text-sm font-medium text-text-primary">{setting.label}</p>
                                            <p className="text-xs text-text-muted mt-0.5">{setting.description}</p>
                                        </div>
                                        <motion.button
                                            className={`relative w-11 h-6 rounded-full transition-colors ${setting.enabled ? 'bg-success' : 'bg-border'
                                                }`}
                                            whileTap={{ scale: 0.95 }}
                                        >
                                            <motion.div
                                                className="absolute top-1 w-4 h-4 bg-white rounded-full shadow"
                                                animate={{ left: setting.enabled ? '24px' : '4px' }}
                                                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                                            />
                                        </motion.button>
                                    </div>
                                ))}
                            </div>
                        </Card>

                        <Card>
                            <h3 className="text-lg font-semibold text-text-primary mb-4">Account Status</h3>
                            <div className="space-y-3">
                                <div className="flex items-center justify-between p-3 rounded-lg bg-success/10">
                                    <div className="flex items-center gap-2">
                                        <Check size={16} className="text-[#2E7D32]" />
                                        <span className="text-sm text-text-primary">Account Active</span>
                                    </div>
                                    <span className="text-xs text-text-muted">Pro Plan</span>
                                </div>
                                <div className="flex items-center justify-between p-3 rounded-lg bg-background">
                                    <span className="text-sm text-text-muted">Employees</span>
                                    <span className="text-sm font-medium text-text-primary">48 / 100</span>
                                </div>
                                <div className="flex items-center justify-between p-3 rounded-lg bg-background">
                                    <span className="text-sm text-text-muted">Billing Cycle</span>
                                    <span className="text-sm font-medium text-text-primary">Monthly</span>
                                </div>
                                <div className="flex items-center justify-between p-3 rounded-lg bg-background">
                                    <span className="text-sm text-text-muted">Next Invoice</span>
                                    <span className="text-sm font-medium text-text-primary">Feb 1, 2026</span>
                                </div>
                            </div>
                            <button className="w-full mt-4 text-sm text-primary font-medium hover:underline">
                                Manage Subscription →
                            </button>
                        </Card>

                        <Card>
                            <div className="flex items-start gap-3">
                                <AlertCircle size={20} className="text-warning-orange flex-shrink-0 mt-0.5" />
                                <div>
                                    <p className="text-sm font-medium text-text-primary">Action Needed</p>
                                    <p className="text-xs text-text-muted mt-1">
                                        Your tax tables will update on Feb 1. Review the changes before they take effect.
                                    </p>
                                    <Button variant="ghost" size="sm" className="mt-2 -ml-2">
                                        Review Changes
                                    </Button>
                                </div>
                            </div>
                        </Card>
                    </motion.div>
                </div>
            </motion.div>
        </MainLayout>
    );
}
