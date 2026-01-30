'use client';

import { motion } from 'framer-motion';
import {
    FileText,
    Download,
    Calendar,
    TrendingUp,
    Users,
    DollarSign,
    PieChart,
    BarChart3,
    Clock,
    Filter,
    Plus,
    Star,
    ArrowRight,
} from 'lucide-react';
import { MainLayout } from '@/components/layout';
import { Button, Card, ChartContainer, PayrollTrendChart, DepartmentBreakdownChart } from '@/components/ui';

const reportCategories = [
    {
        id: 'payroll',
        name: 'Payroll Reports',
        icon: <DollarSign size={24} />,
        reports: [
            { name: 'Payroll Summary', description: 'Overview of all payroll runs', starred: true },
            { name: 'Payroll Register', description: 'Detailed breakdown by employee', starred: false },
            { name: 'Tax Liability', description: 'Federal, state, and local tax summary', starred: true },
            { name: 'Deductions Report', description: 'All employee deductions breakdown', starred: false },
        ],
    },
    {
        id: 'employee',
        name: 'Employee Reports',
        icon: <Users size={24} />,
        reports: [
            { name: 'Headcount Report', description: 'Current employee count by department', starred: false },
            { name: 'Compensation Analysis', description: 'Salary ranges and distributions', starred: true },
            { name: 'Turnover Report', description: 'Hiring and termination trends', starred: false },
            { name: 'New Hire Report', description: 'Recent onboarding summary', starred: false },
        ],
    },
    {
        id: 'time',
        name: 'Time & Attendance',
        icon: <Clock size={24} />,
        reports: [
            { name: 'Hours Worked', description: 'Regular and overtime hours by employee', starred: false },
            { name: 'PTO Balance', description: 'Vacation and sick leave balances', starred: true },
            { name: 'Attendance Summary', description: 'Tardiness and absence tracking', starred: false },
        ],
    },
    {
        id: 'compliance',
        name: 'Compliance Reports',
        icon: <FileText size={24} />,
        reports: [
            { name: 'EEO-1 Report', description: 'Equal employment opportunity data', starred: false },
            { name: 'ACA Compliance', description: 'Affordable Care Act reporting', starred: false },
            { name: 'Workers Comp', description: 'Workers compensation summary', starred: false },
        ],
    },
];

const recentReports = [
    { name: 'Payroll Summary - Jan 2026', date: 'Jan 30, 2026', type: 'Auto-generated' },
    { name: 'Tax Liability Q4 2025', date: 'Jan 15, 2026', type: 'Scheduled' },
    { name: 'Headcount Report', date: 'Jan 10, 2026', type: 'Manual' },
];

const trendData = [
    { month: 'Aug', payroll: 145000, taxes: 32000, benefits: 18000 },
    { month: 'Sep', payroll: 148000, taxes: 33500, benefits: 18500 },
    { month: 'Oct', payroll: 152000, taxes: 34200, benefits: 19000 },
    { month: 'Nov', payroll: 149000, taxes: 33800, benefits: 18800 },
    { month: 'Dec', payroll: 158000, taxes: 35600, benefits: 19500 },
    { month: 'Jan', payroll: 162000, taxes: 36400, benefits: 20000 },
];

const deptData = [
    { department: 'Engineering', headcount: 18, cost: 72000 },
    { department: 'Sales', headcount: 12, cost: 45000 },
    { department: 'Marketing', headcount: 8, cost: 28000 },
    { department: 'Operations', headcount: 6, cost: 21000 },
    { department: 'HR', headcount: 4, cost: 14000 },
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

export default function ReportsPage() {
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
                        <h1 className="text-2xl font-bold text-text-primary">Reports & Analytics</h1>
                        <p className="text-text-muted mt-1">Generate insights and export data</p>
                    </div>
                    <div className="flex gap-3">
                        <Button variant="ghost" leftIcon={<Calendar size={18} />}>
                            Schedule Report
                        </Button>
                        <Button leftIcon={<Plus size={18} />}>
                            Custom Report
                        </Button>
                    </div>
                </motion.div>

                {/* Quick Charts */}
                <motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <ChartContainer
                        title="Payroll Trend"
                        subtitle="Last 6 months"
                        action={
                            <Button variant="ghost" size="sm" leftIcon={<Download size={14} />}>
                                Export
                            </Button>
                        }
                    >
                        <PayrollTrendChart data={trendData} />
                    </ChartContainer>

                    <ChartContainer
                        title="Cost by Department"
                        subtitle="January 2026"
                        action={
                            <Button variant="ghost" size="sm" leftIcon={<Download size={14} />}>
                                Export
                            </Button>
                        }
                    >
                        <DepartmentBreakdownChart data={deptData} />
                    </ChartContainer>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Report Categories */}
                    <motion.div variants={itemVariants} className="lg:col-span-2 space-y-6">
                        {reportCategories.map((category, catIndex) => (
                            <Card key={category.id}>
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                                        {category.icon}
                                    </div>
                                    <h3 className="text-lg font-semibold text-text-primary">{category.name}</h3>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                    {category.reports.map((report, index) => (
                                        <motion.div
                                            key={report.name}
                                            initial={{ opacity: 0, x: -10 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: catIndex * 0.1 + index * 0.05 }}
                                            className="flex items-center gap-3 p-3 rounded-lg bg-background hover:bg-border/50 
                                 transition-colors cursor-pointer group"
                                        >
                                            <FileText size={18} className="text-text-muted group-hover:text-primary transition-colors" />
                                            <div className="flex-1 min-w-0">
                                                <div className="flex items-center gap-2">
                                                    <p className="font-medium text-text-primary truncate">{report.name}</p>
                                                    {report.starred && <Star size={14} className="text-warning-orange fill-warning-orange flex-shrink-0" />}
                                                </div>
                                                <p className="text-xs text-text-muted truncate">{report.description}</p>
                                            </div>
                                            <ArrowRight size={16} className="text-text-muted group-hover:text-primary group-hover:translate-x-1 transition-all flex-shrink-0" />
                                        </motion.div>
                                    ))}
                                </div>
                            </Card>
                        ))}
                    </motion.div>

                    {/* Recent Reports Sidebar */}
                    <motion.div variants={itemVariants} className="space-y-6">
                        <Card>
                            <h3 className="text-lg font-semibold text-text-primary mb-4">Recent Reports</h3>
                            <div className="space-y-3">
                                {recentReports.map((report, index) => (
                                    <motion.div
                                        key={report.name}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: index * 0.1 }}
                                        className="flex items-center gap-3 p-3 rounded-lg bg-background hover:bg-border/50 
                               transition-colors cursor-pointer"
                                    >
                                        <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                                            <FileText size={16} />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="text-sm font-medium text-text-primary truncate">{report.name}</p>
                                            <p className="text-xs text-text-muted">{report.date} • {report.type}</p>
                                        </div>
                                        <motion.button
                                            className="p-1.5 rounded-lg text-text-muted hover:text-primary hover:bg-primary/10 transition-colors"
                                            whileHover={{ scale: 1.1 }}
                                            whileTap={{ scale: 0.9 }}
                                        >
                                            <Download size={14} />
                                        </motion.button>
                                    </motion.div>
                                ))}
                            </div>
                            <button className="w-full mt-4 text-center text-sm text-primary font-medium hover:underline">
                                View all reports
                            </button>
                        </Card>

                        {/* Quick Stats */}
                        <Card className="bg-gradient-to-br from-dark-teal to-air-force-blue text-beige">
                            <h3 className="font-semibold mb-4">This Month's Highlights</h3>
                            <div className="space-y-4">
                                <div className="flex justify-between items-center">
                                    <span className="text-beige/70">Total Payroll</span>
                                    <span className="font-bold">$162,000</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-beige/70">Employees Paid</span>
                                    <span className="font-bold">48</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-beige/70">Tax Filings</span>
                                    <span className="font-bold">3 completed</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-beige/70">Reports Generated</span>
                                    <span className="font-bold">12</span>
                                </div>
                            </div>
                        </Card>

                        {/* Scheduled Reports */}
                        <Card>
                            <h3 className="text-lg font-semibold text-text-primary mb-4">Scheduled Reports</h3>
                            <div className="space-y-3">
                                {[
                                    { name: 'Weekly Payroll Summary', next: 'Every Monday, 9 AM' },
                                    { name: 'Monthly Tax Report', next: 'Feb 1, 2026' },
                                ].map((schedule) => (
                                    <div key={schedule.name} className="flex items-center gap-3 p-3 rounded-lg bg-background">
                                        <Calendar size={16} className="text-primary" />
                                        <div className="flex-1">
                                            <p className="text-sm font-medium text-text-primary">{schedule.name}</p>
                                            <p className="text-xs text-text-muted">{schedule.next}</p>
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
