'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    PlayCircle,
    Calendar,
    Clock,
    DollarSign,
    CheckCircle,
    AlertCircle,
    ChevronRight,
    FileText,
    Users,
    Calculator,
    Eye,
    Download,
    RefreshCw,
    ArrowRight,
} from 'lucide-react';
import { MainLayout } from '@/components/layout';
import { Button, Card, MetricCard, SteppedProgress, Progress, CircularProgress } from '@/components/ui';

interface PayrollRun {
    id: string;
    period: string;
    status: 'completed' | 'processing' | 'pending' | 'failed';
    employeeCount: number;
    totalGross: number;
    totalNet: number;
    processedDate?: string;
}

const recentPayrolls: PayrollRun[] = [
    { id: '1', period: 'Jan 1-15, 2026', status: 'completed', employeeCount: 48, totalGross: 162000, totalNet: 125400, processedDate: 'Jan 15, 2026' },
    { id: '2', period: 'Dec 16-31, 2025', status: 'completed', employeeCount: 46, totalGross: 158000, totalNet: 122200, processedDate: 'Dec 31, 2025' },
    { id: '3', period: 'Dec 1-15, 2025', status: 'completed', employeeCount: 46, totalGross: 156000, totalNet: 120600, processedDate: 'Dec 15, 2025' },
];

const preflightChecks = [
    { id: 1, label: 'All timesheets approved', status: 'passed' as const, details: '48/48 approved' },
    { id: 2, label: 'Tax rates up to date', status: 'passed' as const, details: 'Last updated: Jan 28' },
    { id: 3, label: 'Deductions verified', status: 'passed' as const, details: '12 deduction types' },
    { id: 4, label: 'New hires setup complete', status: 'warning' as const, details: '1 pending W-4' },
    { id: 5, label: 'Bank accounts verified', status: 'passed' as const, details: 'All accounts active' },
];

const wizardSteps = [
    { label: 'Review', completed: true, active: false },
    { label: 'Approve', completed: true, active: false },
    { label: 'Process', completed: false, active: true },
    { label: 'Complete', completed: false, active: false },
];

const statusColors = {
    completed: 'bg-success/20 text-[#2E7D32]',
    processing: 'bg-primary/20 text-primary',
    pending: 'bg-warning-orange/20 text-warning-orange',
    failed: 'bg-error/20 text-error',
};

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

export default function PayrollPage() {
    const [isProcessing, setIsProcessing] = useState(false);

    const handleRunPayroll = () => {
        setIsProcessing(true);
        setTimeout(() => setIsProcessing(false), 3000);
    };

    return (
        <MainLayout>
            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="space-y-6"
            >
                {/* Page Header */}
                <motion.div variants={itemVariants} className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-text-primary">Payroll</h1>
                        <p className="text-text-muted mt-1">Process and manage payroll runs</p>
                    </div>
                    <div className="flex gap-3">
                        <Button variant="ghost" leftIcon={<Calendar size={18} />}>
                            Schedule
                        </Button>
                        <Button
                            leftIcon={isProcessing ? <RefreshCw size={18} className="animate-spin" /> : <PlayCircle size={18} />}
                            size="lg"
                            onClick={handleRunPayroll}
                            disabled={isProcessing}
                        >
                            {isProcessing ? 'Processing...' : 'Run Payroll'}
                        </Button>
                    </div>
                </motion.div>

                {/* Current Pay Period Card */}
                <motion.div variants={itemVariants}>
                    <Card className="relative overflow-hidden">
                        <div className="flex items-start justify-between mb-6">
                            <div>
                                <span className="text-xs font-medium text-primary uppercase tracking-wider">Current Pay Period</span>
                                <h2 className="text-2xl font-bold text-text-primary mt-1">January 16-31, 2026</h2>
                                <p className="text-text-muted mt-1">Bi-weekly • Processing on Jan 31</p>
                            </div>
                            <div className="text-right">
                                <p className="text-sm text-text-muted">Estimated Total</p>
                                <p className="text-3xl font-bold text-text-primary">$164,500</p>
                                <p className="text-sm text-[#2E7D32] flex items-center justify-end gap-1 mt-1">
                                    <span className="w-2 h-2 rounded-full bg-[#2E7D32]" />
                                    Ready to process
                                </p>
                            </div>
                        </div>

                        {/* Payroll Wizard Progress */}
                        <div className="mb-6">
                            <SteppedProgress steps={wizardSteps} />
                        </div>

                        {/* Quick Stats */}
                        <div className="grid grid-cols-4 gap-4 pt-6 border-t border-border">
                            <div className="text-center">
                                <p className="text-2xl font-bold text-text-primary">48</p>
                                <p className="text-sm text-text-muted">Employees</p>
                            </div>
                            <div className="text-center">
                                <p className="text-2xl font-bold text-text-primary">7,680</p>
                                <p className="text-sm text-text-muted">Total Hours</p>
                            </div>
                            <div className="text-center">
                                <p className="text-2xl font-bold text-text-primary">$36,900</p>
                                <p className="text-sm text-text-muted">Taxes</p>
                            </div>
                            <div className="text-center">
                                <p className="text-2xl font-bold text-text-primary">$20,100</p>
                                <p className="text-sm text-text-muted">Benefits</p>
                            </div>
                        </div>

                        {/* Decorative */}
                        <div className="absolute -right-20 -top-20 w-60 h-60 rounded-full bg-gradient-to-br from-primary/10 to-transparent" />
                    </Card>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Pre-flight Checklist */}
                    <motion.div variants={itemVariants} className="lg:col-span-2">
                        <Card>
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-lg font-semibold text-text-primary">Pre-flight Checklist</h3>
                                <div className="flex items-center gap-2">
                                    <span className="text-sm text-text-muted">4/5 passed</span>
                                    <CircularProgress value={80} size={36} strokeWidth={4} variant="success" showValue={false} />
                                </div>
                            </div>

                            <div className="space-y-3">
                                {preflightChecks.map((check, index) => (
                                    <motion.div
                                        key={check.id}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: index * 0.1 }}
                                        className={`flex items-center gap-4 p-4 rounded-lg ${check.status === 'passed' ? 'bg-success/5' : 'bg-warning-orange/5'
                                            }`}
                                    >
                                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${check.status === 'passed'
                                                ? 'bg-success/20 text-[#2E7D32]'
                                                : 'bg-warning-orange/20 text-warning-orange'
                                            }`}>
                                            {check.status === 'passed' ? <CheckCircle size={18} /> : <AlertCircle size={18} />}
                                        </div>
                                        <div className="flex-1">
                                            <p className="font-medium text-text-primary">{check.label}</p>
                                            <p className="text-sm text-text-muted">{check.details}</p>
                                        </div>
                                        {check.status === 'warning' && (
                                            <Button variant="ghost" size="sm">Fix Now</Button>
                                        )}
                                    </motion.div>
                                ))}
                            </div>
                        </Card>
                    </motion.div>

                    {/* Calculation Preview */}
                    <motion.div variants={itemVariants}>
                        <Card>
                            <h3 className="text-lg font-semibold text-text-primary mb-4">Calculation Preview</h3>

                            <div className="space-y-4">
                                <div className="flex justify-between items-center pb-3 border-b border-border">
                                    <span className="text-text-muted">Gross Wages</span>
                                    <span className="font-mono font-semibold text-text-primary">$164,500.00</span>
                                </div>
                                <div className="space-y-2 pb-3 border-b border-border">
                                    <div className="flex justify-between items-center text-sm">
                                        <span className="text-text-muted">Federal Taxes</span>
                                        <span className="font-mono text-error">-$24,675.00</span>
                                    </div>
                                    <div className="flex justify-between items-center text-sm">
                                        <span className="text-text-muted">State Taxes</span>
                                        <span className="font-mono text-error">-$8,225.00</span>
                                    </div>
                                    <div className="flex justify-between items-center text-sm">
                                        <span className="text-text-muted">FICA (Social Security)</span>
                                        <span className="font-mono text-error">-$10,199.00</span>
                                    </div>
                                    <div className="flex justify-between items-center text-sm">
                                        <span className="text-text-muted">Medicare</span>
                                        <span className="font-mono text-error">-$2,385.25</span>
                                    </div>
                                </div>
                                <div className="space-y-2 pb-3 border-b border-border">
                                    <div className="flex justify-between items-center text-sm">
                                        <span className="text-text-muted">401(k) Contributions</span>
                                        <span className="font-mono text-primary">-$12,337.50</span>
                                    </div>
                                    <div className="flex justify-between items-center text-sm">
                                        <span className="text-text-muted">Health Insurance</span>
                                        <span className="font-mono text-primary">-$7,200.00</span>
                                    </div>
                                </div>
                                <div className="flex justify-between items-center pt-2">
                                    <span className="font-semibold text-text-primary">Net Pay</span>
                                    <span className="font-mono text-xl font-bold text-[#2E7D32]">$99,478.25</span>
                                </div>
                            </div>

                            <motion.button
                                className="mt-4 w-full text-center text-sm text-primary font-medium 
                           flex items-center justify-center gap-2 hover:underline"
                                whileHover={{ x: 4 }}
                            >
                                <Calculator size={16} />
                                View Full Breakdown
                                <ArrowRight size={14} />
                            </motion.button>
                        </Card>
                    </motion.div>
                </div>

                {/* Recent Payroll Runs */}
                <motion.div variants={itemVariants}>
                    <Card>
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-lg font-semibold text-text-primary">Recent Payroll Runs</h3>
                            <Button variant="ghost" size="sm">View All</Button>
                        </div>

                        <div className="space-y-3">
                            {recentPayrolls.map((payroll, index) => (
                                <motion.div
                                    key={payroll.id}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                    className="flex items-center justify-between p-4 rounded-lg bg-background hover:bg-border/50 
                             transition-colors cursor-pointer group"
                                >
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                                            <FileText size={20} />
                                        </div>
                                        <div>
                                            <p className="font-medium text-text-primary">{payroll.period}</p>
                                            <p className="text-sm text-text-muted">
                                                {payroll.employeeCount} employees • Processed {payroll.processedDate}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-6">
                                        <div className="text-right">
                                            <p className="font-mono font-semibold text-text-primary">
                                                ${payroll.totalGross.toLocaleString()}
                                            </p>
                                            <p className="text-xs text-text-muted">Gross</p>
                                        </div>
                                        <div className="text-right">
                                            <p className="font-mono font-semibold text-[#2E7D32]">
                                                ${payroll.totalNet.toLocaleString()}
                                            </p>
                                            <p className="text-xs text-text-muted">Net</p>
                                        </div>
                                        <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${statusColors[payroll.status]}`}>
                                            {payroll.status.charAt(0).toUpperCase() + payroll.status.slice(1)}
                                        </span>
                                        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <motion.button
                                                className="p-2 rounded-lg text-text-muted hover:text-primary hover:bg-primary/10 transition-colors"
                                                whileHover={{ scale: 1.1 }}
                                                whileTap={{ scale: 0.9 }}
                                            >
                                                <Eye size={16} />
                                            </motion.button>
                                            <motion.button
                                                className="p-2 rounded-lg text-text-muted hover:text-primary hover:bg-primary/10 transition-colors"
                                                whileHover={{ scale: 1.1 }}
                                                whileTap={{ scale: 0.9 }}
                                            >
                                                <Download size={16} />
                                            </motion.button>
                                        </div>
                                        <ChevronRight size={18} className="text-text-muted group-hover:text-primary group-hover:translate-x-1 transition-all" />
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </Card>
                </motion.div>

                {/* Quick Actions */}
                <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {[
                        { icon: <Clock size={24} />, title: 'Off-Cycle Payroll', desc: 'Process bonuses, corrections, or severance' },
                        { icon: <FileText size={24} />, title: 'Payroll Reports', desc: 'Generate detailed payroll reports' },
                        { icon: <Calculator size={24} />, title: 'Tax Calculator', desc: 'Preview tax calculations for employees' },
                    ].map((action, index) => (
                        <motion.div
                            key={action.title}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <Card hoverable className="flex items-start gap-4">
                                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                                    {action.icon}
                                </div>
                                <div>
                                    <h4 className="font-semibold text-text-primary">{action.title}</h4>
                                    <p className="text-sm text-text-muted mt-1">{action.desc}</p>
                                </div>
                            </Card>
                        </motion.div>
                    ))}
                </motion.div>
            </motion.div>
        </MainLayout>
    );
}
