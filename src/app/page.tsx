'use client';

import { motion } from 'framer-motion';
import {
  IndianRupee,
  Users,
  Clock,
  TrendingUp,
  Calendar,
  AlertCircle,
  CheckCircle,
  ArrowRight,
  PlayCircle,
  FileText,
  Cake,
  UserPlus,
  UserMinus,
} from 'lucide-react';
import { MainLayout } from '@/components/layout';
import {
  MetricCard,
  ActionCard,
  Card,
  ChartContainer,
  PayrollTrendChart,
  PayrollDistributionChart,
  Progress,
  CircularProgress,
  Button,
} from '@/components/ui';
import { useLocale } from '@/contexts/LocaleContext';

// Mock data for charts (in INR - Lakhs)
const payrollTrendData = [
  { month: 'Aug', payroll: 4500000, taxes: 980000, benefits: 550000 },
  { month: 'Sep', payroll: 4650000, taxes: 1020000, benefits: 570000 },
  { month: 'Oct', payroll: 4800000, taxes: 1050000, benefits: 590000 },
  { month: 'Nov', payroll: 4700000, taxes: 1030000, benefits: 580000 },
  { month: 'Dec', payroll: 4950000, taxes: 1090000, benefits: 600000 },
  { month: 'Jan', payroll: 5100000, taxes: 1120000, benefits: 620000 },
];

const distributionData = [
  { name: 'Salaries', value: 5100000, color: '#598392' },
  { name: 'Taxes (TDS/PF/ESI)', value: 1120000, color: '#124559' },
  { name: 'Benefits', value: 620000, color: '#AEC3B0' },
  { name: 'Other', value: 260000, color: '#01161E' },
];

const actionItems = [
  {
    id: 1,
    title: 'Review pending timesheets',
    description: '5 employees have pending timesheet approvals',
    priority: 'high' as const,
    icon: <Clock size={18} />,
  },
  {
    id: 2,
    title: 'Complete tax reporting',
    description: 'Form 941 due in 5 days',
    priority: 'high' as const,
    icon: <FileText size={18} />,
  },
  {
    id: 3,
    title: 'New hire onboarding',
    description: 'Sarah Johnson needs to complete W-4',
    priority: 'medium' as const,
    icon: <UserPlus size={18} />,
  },
];

const teamUpdates = [
  {
    id: 1,
    type: 'birthday',
    name: 'Mike Chen',
    message: 'Birthday on Feb 2',
    icon: <Cake size={16} />,
  },
  {
    id: 2,
    type: 'new_hire',
    name: 'Sarah Johnson',
    message: 'Started Jan 28',
    icon: <UserPlus size={16} />,
  },
  {
    id: 3,
    type: 'anniversary',
    name: 'Lisa Wang',
    message: '3 years on Feb 5',
    icon: <Calendar size={16} />,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function DashboardPage() {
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
            <h1 className="text-2xl font-bold text-text-primary">Dashboard</h1>
            <p className="text-text-muted mt-1">Welcome back, John. Here&apos;s your payroll overview.</p>
          </div>
          <Button
            leftIcon={<PlayCircle size={18} />}
            size="lg"
          >
            Run Payroll
          </Button>
        </motion.div>

        {/* Payroll Countdown */}
        <motion.div variants={itemVariants}>
          <Card className="relative overflow-hidden">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-6">
                <CircularProgress value={75} size={80} variant="success" />
                <div>
                  <h3 className="text-lg font-semibold text-text-primary">Next Payroll: January 31</h3>
                  <p className="text-text-muted mt-1">Processing in <span className="font-semibold text-primary">1 day, 3 hours</span></p>
                  <div className="mt-3 flex items-center gap-4">
                    <span className="flex items-center gap-1.5 text-sm text-[#2E7D32]">
                      <CheckCircle size={14} />
                      Timesheets approved
                    </span>
                    <span className="flex items-center gap-1.5 text-sm text-[#2E7D32]">
                      <CheckCircle size={14} />
                      Deductions verified
                    </span>
                    <span className="flex items-center gap-1.5 text-sm text-warning-orange">
                      <AlertCircle size={14} />
                      2 pending items
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex gap-3">
                <Button variant="ghost">View Details</Button>
                <Button variant="secondary">Pre-Flight Check</Button>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mt-6">
              <Progress value={75} size="sm" variant="success" />
            </div>

            {/* Decorative Element */}
            <div className="absolute -right-16 -bottom-16 w-48 h-48 rounded-full bg-gradient-to-br from-success/20 to-transparent" />
          </Card>
        </motion.div>

        {/* Metrics Grid */}
        <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <MetricCard
            title="Total Payroll"
            value="₹51,00,000"
            change={{ value: 5.2, isPositive: true }}
            icon={<IndianRupee size={24} />}
            trend="up"
          />
          <MetricCard
            title="Employees"
            value="48"
            change={{ value: 2, isPositive: true }}
            icon={<Users size={24} />}
            subtitle="4 contractors"
          />
          <MetricCard
            title="Hours Logged"
            value="7,680"
            change={{ value: 1.8, isPositive: true }}
            icon={<Clock size={24} />}
            trend="up"
          />
          <MetricCard
            title="YTD Expenses"
            value="₹6.1 Cr"
            change={{ value: 3.5, isPositive: false }}
            icon={<TrendingUp size={24} />}
            trend="neutral"
          />
        </motion.div>

        {/* Charts Row */}
        <motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Payroll Trend Chart */}
          <div className="lg:col-span-2">
            <ChartContainer
              title="Payroll Trend"
              subtitle="Last 6 months"
              action={
                <select className="text-sm bg-background border border-border rounded-lg px-3 py-1.5 text-text-primary">
                  <option>Last 6 months</option>
                  <option>Last 12 months</option>
                  <option>This year</option>
                </select>
              }
            >
              <PayrollTrendChart data={payrollTrendData} />
            </ChartContainer>
          </div>

          {/* Distribution Chart */}
          <ChartContainer title="Cost Breakdown" subtitle="January 2026">
            <PayrollDistributionChart data={distributionData} />
          </ChartContainer>
        </motion.div>

        {/* Action Items & Team Updates */}
        <motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Action Items */}
          <Card>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-text-primary">Action Items</h3>
              <span className="px-2.5 py-1 bg-error/10 text-error text-xs font-semibold rounded-full">
                {actionItems.length} pending
              </span>
            </div>
            <div className="space-y-3">
              {actionItems.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start gap-3 p-3 rounded-lg bg-background hover:bg-border/50 
                             cursor-pointer transition-colors group"
                >
                  <div className={`
                    w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0
                    ${item.priority === 'high' ? 'bg-error/10 text-error' : 'bg-warning-orange/10 text-warning-orange'}
                  `}>
                    {item.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-text-primary">{item.title}</p>
                    <p className="text-xs text-text-muted mt-0.5">{item.description}</p>
                  </div>
                  <ArrowRight
                    size={16}
                    className="text-text-muted group-hover:text-primary group-hover:translate-x-1 
                               transition-all flex-shrink-0"
                  />
                </motion.div>
              ))}
            </div>
            <button className="w-full mt-4 text-center text-sm text-primary font-medium hover:underline">
              View all action items
            </button>
          </Card>

          {/* Team Pulse */}
          <Card>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-text-primary">Team Pulse</h3>
              <Calendar size={18} className="text-text-muted" />
            </div>
            <div className="space-y-3">
              {teamUpdates.map((update, index) => (
                <motion.div
                  key={update.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-3 p-3 rounded-lg bg-background"
                >
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-air-force-blue to-dark-teal 
                                  flex items-center justify-center text-beige text-sm font-semibold">
                    {update.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-text-primary">{update.name}</p>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <span className="text-text-muted">{update.icon}</span>
                      <span className="text-xs text-text-muted">{update.message}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Quick Stats */}
            <div className="mt-4 pt-4 border-t border-border grid grid-cols-3 gap-4">
              <div className="text-center">
                <p className="text-2xl font-bold text-text-primary">48</p>
                <p className="text-xs text-text-muted">Active</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-[#2E7D32]">+2</p>
                <p className="text-xs text-text-muted">New Hires</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-error">-1</p>
                <p className="text-xs text-text-muted">Departures</p>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Quick Actions */}
        <motion.div variants={itemVariants}>
          <h3 className="text-lg font-semibold text-text-primary mb-4">Quick Actions</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <ActionCard
              title="Run Payroll"
              description="Process next pay period for 48 employees"
              icon={<PlayCircle size={24} />}
              action={{ label: 'Start Now', onClick: () => { } }}
              variant="gradient"
            />
            <ActionCard
              title="Add Employee"
              description="Onboard a new team member"
              icon={<UserPlus size={24} />}
              action={{ label: 'Add Employee', onClick: () => { } }}
            />
            <ActionCard
              title="Generate Report"
              description="Create custom payroll reports"
              icon={<FileText size={24} />}
              action={{ label: 'Create Report', onClick: () => { } }}
            />
          </div>
        </motion.div>
      </motion.div>
    </MainLayout>
  );
}
