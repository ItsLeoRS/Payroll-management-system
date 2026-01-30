'use client';

import { motion } from 'framer-motion';
import {
    Shield,
    Heart,
    DollarSign,
    Clock,
    FileText,
    Users,
    TrendingUp,
    Calendar,
    CheckCircle,
    AlertCircle,
    ArrowRight,
    Settings,
} from 'lucide-react';
import { MainLayout } from '@/components/layout';
import { Button, Card, MetricCard, Progress } from '@/components/ui';

const benefitPlans = [
    {
        id: 'medical',
        name: 'Medical Insurance',
        provider: 'Blue Cross Blue Shield',
        icon: <Heart size={24} />,
        enrolled: 42,
        total: 48,
        cost: '$12,600/mo',
        color: 'bg-error/10 text-error',
    },
    {
        id: '401k',
        name: '401(k) Retirement',
        provider: 'Fidelity Investments',
        icon: <DollarSign size={24} />,
        enrolled: 38,
        total: 48,
        cost: '$24,500/mo',
        color: 'bg-primary/10 text-primary',
    },
    {
        id: 'dental',
        name: 'Dental Insurance',
        provider: 'Delta Dental',
        icon: <Shield size={24} />,
        enrolled: 35,
        total: 48,
        cost: '$2,100/mo',
        color: 'bg-success/10 text-[#2E7D32]',
    },
    {
        id: 'vision',
        name: 'Vision Insurance',
        provider: 'VSP Vision Care',
        icon: <Shield size={24} />,
        enrolled: 32,
        total: 48,
        cost: '$960/mo',
        color: 'bg-secondary/10 text-secondary',
    },
];

const upcomingEvents = [
    { name: 'Open Enrollment Begins', date: 'Nov 1, 2026', type: 'enrollment' },
    { name: 'Benefits Webinar', date: 'Feb 15, 2026', type: 'event' },
    { name: 'HSA Contribution Deadline', date: 'Apr 15, 2026', type: 'deadline' },
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
};

export default function BenefitsPage() {
    return (
        <MainLayout>
            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="space-y-6"
            >
                {/* Header */}
                <motion.div variants={itemVariants} className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-text-primary">Benefits Administration</h1>
                        <p className="text-text-muted mt-1">Manage employee benefits and enrollments</p>
                    </div>
                    <Button leftIcon={<Settings size={18} />}>Manage Plans</Button>
                </motion.div>

                {/* Metrics */}
                <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <MetricCard
                        title="Total Benefits Cost"
                        value="$40,160"
                        subtitle="Monthly"
                        icon={<DollarSign size={24} />}
                    />
                    <MetricCard
                        title="Enrolled Employees"
                        value="87%"
                        subtitle="42 of 48"
                        icon={<Users size={24} />}
                        trend="up"
                    />
                    <MetricCard
                        title="401(k) Match"
                        value="$8,200"
                        subtitle="Employer contribution"
                        icon={<TrendingUp size={24} />}
                    />
                    <MetricCard
                        title="HSA Balance"
                        value="$124,500"
                        subtitle="Company-wide"
                        icon={<Shield size={24} />}
                    />
                </motion.div>

                {/* Benefit Plans */}
                <motion.div variants={itemVariants}>
                    <h2 className="text-lg font-semibold text-text-primary mb-4">Active Benefit Plans</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {benefitPlans.map((plan, index) => (
                            <motion.div
                                key={plan.id}
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <Card hoverable>
                                    <div className="flex items-start justify-between mb-4">
                                        <div className="flex items-center gap-3">
                                            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${plan.color}`}>
                                                {plan.icon}
                                            </div>
                                            <div>
                                                <h3 className="font-semibold text-text-primary">{plan.name}</h3>
                                                <p className="text-sm text-text-muted">{plan.provider}</p>
                                            </div>
                                        </div>
                                        <span className="text-sm font-semibold text-text-primary">{plan.cost}</span>
                                    </div>

                                    <div className="space-y-2">
                                        <div className="flex justify-between text-sm">
                                            <span className="text-text-muted">Enrollment</span>
                                            <span className="text-text-primary font-medium">{plan.enrolled}/{plan.total} employees</span>
                                        </div>
                                        <Progress value={(plan.enrolled / plan.total) * 100} variant="success" size="sm" />
                                    </div>

                                    <div className="mt-4 pt-4 border-t border-border flex justify-between">
                                        <button className="text-sm text-primary font-medium hover:underline flex items-center gap-1">
                                            View Details <ArrowRight size={14} />
                                        </button>
                                        <button className="text-sm text-text-muted hover:text-text-primary">
                                            Manage
                                        </button>
                                    </div>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Deductions Summary */}
                    <motion.div variants={itemVariants} className="lg:col-span-2">
                        <Card>
                            <h3 className="text-lg font-semibold text-text-primary mb-4">Monthly Deductions Summary</h3>
                            <div className="space-y-4">
                                {[
                                    { label: 'Medical Insurance (Employee)', amount: 6300, portion: 'employee' },
                                    { label: 'Medical Insurance (Employer)', amount: 6300, portion: 'employer' },
                                    { label: '401(k) Employee Contribution', amount: 16300, portion: 'employee' },
                                    { label: '401(k) Employer Match', amount: 8200, portion: 'employer' },
                                    { label: 'Dental Insurance', amount: 2100, portion: 'shared' },
                                    { label: 'Vision Insurance', amount: 960, portion: 'shared' },
                                ].map((item) => (
                                    <div key={item.label} className="flex items-center justify-between p-3 rounded-lg bg-background">
                                        <div className="flex items-center gap-3">
                                            <span className={`w-2 h-2 rounded-full ${item.portion === 'employee' ? 'bg-primary' :
                                                    item.portion === 'employer' ? 'bg-success' : 'bg-warning-orange'
                                                }`} />
                                            <span className="text-text-primary">{item.label}</span>
                                        </div>
                                        <span className="font-mono font-medium text-text-primary">
                                            ${item.amount.toLocaleString()}
                                        </span>
                                    </div>
                                ))}
                            </div>
                            <div className="mt-4 pt-4 border-t border-border flex justify-between items-center">
                                <div className="flex gap-4 text-sm">
                                    <span className="flex items-center gap-2">
                                        <span className="w-2 h-2 rounded-full bg-primary" /> Employee
                                    </span>
                                    <span className="flex items-center gap-2">
                                        <span className="w-2 h-2 rounded-full bg-success" /> Employer
                                    </span>
                                    <span className="flex items-center gap-2">
                                        <span className="w-2 h-2 rounded-full bg-warning-orange" /> Shared
                                    </span>
                                </div>
                                <div className="text-right">
                                    <p className="text-sm text-text-muted">Total Monthly</p>
                                    <p className="text-xl font-bold text-text-primary">$40,160</p>
                                </div>
                            </div>
                        </Card>
                    </motion.div>

                    {/* Upcoming Events */}
                    <motion.div variants={itemVariants}>
                        <Card>
                            <h3 className="text-lg font-semibold text-text-primary mb-4">Upcoming Events</h3>
                            <div className="space-y-3">
                                {upcomingEvents.map((event) => (
                                    <div key={event.name} className="flex items-center gap-3 p-3 rounded-lg bg-background">
                                        <Calendar size={16} className="text-primary" />
                                        <div className="flex-1">
                                            <p className="text-sm font-medium text-text-primary">{event.name}</p>
                                            <p className="text-xs text-text-muted">{event.date}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </Card>
                    </motion.div>
                </div>
            </motion.div>
        </MainLayout>
    );
}
