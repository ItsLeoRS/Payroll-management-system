'use client';

import { motion } from 'framer-motion';
import {
    FileText,
    AlertTriangle,
    CheckCircle,
    Calendar,
    Clock,
    DollarSign,
    MapPin,
    Building2,
    Download,
    ArrowRight,
    Shield,
} from 'lucide-react';
import { MainLayout } from '@/components/layout';
import { Button, Card, MetricCard, Progress } from '@/components/ui';

const upcomingFilings = [
    { name: 'Form 941 - Q1 2026', dueDate: 'Apr 30, 2026', status: 'upcoming', daysLeft: 90 },
    { name: 'State UI Tax - CA', dueDate: 'Jan 31, 2026', status: 'due_soon', daysLeft: 1 },
    { name: 'Form 940 - Annual', dueDate: 'Jan 31, 2026', status: 'due_soon', daysLeft: 1 },
];

const recentFilings = [
    { name: 'Form 941 - Q4 2025', filedDate: 'Jan 15, 2026', status: 'accepted' },
    { name: 'State Withholding - CA', filedDate: 'Jan 10, 2026', status: 'accepted' },
    { name: 'Form 940 - 2025', filedDate: 'Jan 8, 2026', status: 'pending' },
];

const stateJurisdictions = [
    { state: 'California', employees: 28, rate: '9.3%', status: 'active' },
    { state: 'Texas', employees: 12, rate: '0%', status: 'active' },
    { state: 'New York', employees: 5, rate: '8.82%', status: 'active' },
    { state: 'Florida', employees: 3, rate: '0%', status: 'active' },
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
};

export default function TaxPage() {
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
                        <h1 className="text-2xl font-bold text-text-primary">Tax & Compliance</h1>
                        <p className="text-text-muted mt-1">Manage tax filings and stay compliant</p>
                    </div>
                    <div className="flex gap-3">
                        <Button variant="ghost" leftIcon={<Calendar size={18} />}>
                            Compliance Calendar
                        </Button>
                        <Button leftIcon={<FileText size={18} />}>
                            Generate Forms
                        </Button>
                    </div>
                </motion.div>

                {/* Alert Banner */}
                <motion.div variants={itemVariants}>
                    <div className="flex items-center gap-4 p-4 rounded-xl bg-warning-orange/10 border border-warning-orange/30">
                        <AlertTriangle size={24} className="text-warning-orange flex-shrink-0" />
                        <div className="flex-1">
                            <p className="font-medium text-text-primary">Upcoming Deadline</p>
                            <p className="text-sm text-text-muted">Form 940 and State UI Tax filings are due in 1 day. Review and submit to avoid penalties.</p>
                        </div>
                        <Button size="sm">Review Now</Button>
                    </div>
                </motion.div>

                {/* Metrics */}
                <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <MetricCard
                        title="YTD Tax Liability"
                        value="$36,400"
                        subtitle="January 2026"
                        icon={<DollarSign size={24} />}
                    />
                    <MetricCard
                        title="Filings Due"
                        value="2"
                        subtitle="Next 7 days"
                        icon={<FileText size={24} />}
                    />
                    <MetricCard
                        title="Tax Jurisdictions"
                        value="4"
                        subtitle="States"
                        icon={<MapPin size={24} />}
                    />
                    <MetricCard
                        title="Compliance Score"
                        value="98%"
                        subtitle="Excellent"
                        icon={<Shield size={24} />}
                        trend="up"
                    />
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Upcoming Filings */}
                    <motion.div variants={itemVariants}>
                        <Card>
                            <h3 className="text-lg font-semibold text-text-primary mb-4">Upcoming Filings</h3>
                            <div className="space-y-3">
                                {upcomingFilings.map((filing, index) => (
                                    <motion.div
                                        key={filing.name}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: index * 0.1 }}
                                        className={`flex items-center justify-between p-4 rounded-lg ${filing.status === 'due_soon' ? 'bg-warning-orange/10' : 'bg-background'
                                            }`}
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${filing.status === 'due_soon'
                                                    ? 'bg-warning-orange/20 text-warning-orange'
                                                    : 'bg-primary/10 text-primary'
                                                }`}>
                                                <FileText size={20} />
                                            </div>
                                            <div>
                                                <p className="font-medium text-text-primary">{filing.name}</p>
                                                <p className="text-sm text-text-muted">Due: {filing.dueDate}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <span className={`text-sm font-medium ${filing.daysLeft <= 7 ? 'text-warning-orange' : 'text-text-muted'
                                                }`}>
                                                {filing.daysLeft} days left
                                            </span>
                                            <Button variant="ghost" size="sm">Prepare</Button>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </Card>
                    </motion.div>

                    {/* Recent Filings */}
                    <motion.div variants={itemVariants}>
                        <Card>
                            <h3 className="text-lg font-semibold text-text-primary mb-4">Recent Filings</h3>
                            <div className="space-y-3">
                                {recentFilings.map((filing, index) => (
                                    <motion.div
                                        key={filing.name}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: index * 0.1 }}
                                        className="flex items-center justify-between p-4 rounded-lg bg-background"
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${filing.status === 'accepted'
                                                    ? 'bg-success/20 text-[#2E7D32]'
                                                    : 'bg-warning-orange/20 text-warning-orange'
                                                }`}>
                                                {filing.status === 'accepted' ? <CheckCircle size={16} /> : <Clock size={16} />}
                                            </div>
                                            <div>
                                                <p className="font-medium text-text-primary">{filing.name}</p>
                                                <p className="text-sm text-text-muted">Filed: {filing.filedDate}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${filing.status === 'accepted'
                                                    ? 'bg-success/20 text-[#2E7D32]'
                                                    : 'bg-warning-orange/20 text-warning-orange'
                                                }`}>
                                                {filing.status === 'accepted' ? 'Accepted' : 'Pending'}
                                            </span>
                                            <motion.button
                                                className="p-2 rounded-lg text-text-muted hover:text-primary hover:bg-primary/10 transition-colors"
                                                whileHover={{ scale: 1.1 }}
                                                whileTap={{ scale: 0.9 }}
                                            >
                                                <Download size={16} />
                                            </motion.button>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </Card>
                    </motion.div>
                </div>

                {/* State Jurisdictions */}
                <motion.div variants={itemVariants}>
                    <Card>
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-lg font-semibold text-text-primary">State Tax Jurisdictions</h3>
                            <Button variant="ghost" size="sm">Add State</Button>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                            {stateJurisdictions.map((state, index) => (
                                <motion.div
                                    key={state.state}
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: index * 0.1 }}
                                    className="p-4 rounded-lg bg-background"
                                >
                                    <div className="flex items-center gap-2 mb-3">
                                        <MapPin size={16} className="text-primary" />
                                        <h4 className="font-semibold text-text-primary">{state.state}</h4>
                                    </div>
                                    <div className="space-y-2 text-sm">
                                        <div className="flex justify-between">
                                            <span className="text-text-muted">Employees</span>
                                            <span className="text-text-primary font-medium">{state.employees}</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-text-muted">Top Rate</span>
                                            <span className="text-text-primary font-medium">{state.rate}</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-text-muted">Status</span>
                                            <span className="text-[#2E7D32] font-medium">Active</span>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </Card>
                </motion.div>

                {/* Tax Calculator CTA */}
                <motion.div variants={itemVariants}>
                    <Card className="bg-gradient-to-br from-dark-teal to-air-force-blue text-beige">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className="w-14 h-14 rounded-xl bg-white/20 flex items-center justify-center">
                                    <DollarSign size={28} />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold">Transparent Calculation Engine</h3>
                                    <p className="text-beige/80 mt-1">See exactly how every tax calculation is made. Click any number for a full breakdown.</p>
                                </div>
                            </div>
                            <Button variant="ghost" className="text-beige border-beige/30 hover:bg-white/10">
                                Try Calculator <ArrowRight size={16} className="ml-2" />
                            </Button>
                        </div>
                    </Card>
                </motion.div>
            </motion.div>
        </MainLayout>
    );
}
