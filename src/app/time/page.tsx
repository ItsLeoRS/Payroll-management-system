'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Clock,
    Calendar,
    CheckCircle,
    XCircle,
    AlertCircle,
    ChevronLeft,
    ChevronRight,
    Users,
    LogIn,
    LogOut,
    MapPin,
    Coffee,
    FileText,
    Plus,
    Edit3,
    Eye,
} from 'lucide-react';
import { MainLayout } from '@/components/layout';
import { Button, Card, MetricCard, Progress } from '@/components/ui';
import { useLocale } from '@/contexts/LocaleContext';

// Types
interface AttendanceRecord {
    date: string;
    status: 'present' | 'absent' | 'half-day' | 'holiday' | 'weekend' | 'leave';
    inTime?: string;
    outTime?: string;
    totalHours?: number;
}

interface TeamMember {
    id: string;
    name: string;
    department: string;
    status: 'clocked-in' | 'clocked-out' | 'on-break' | 'on-leave';
    inTime?: string;
    location?: string;
}

interface RegularizationRequest {
    id: string;
    employeeName: string;
    date: string;
    type: 'missed-in' | 'missed-out' | 'wrong-time';
    reason: string;
    status: 'pending' | 'approved' | 'rejected';
}

// Mock Data
const mockTeamMembers: TeamMember[] = [
    { id: '1', name: 'Rahul Sharma', department: 'Engineering', status: 'clocked-in', inTime: '09:15 AM', location: 'Mumbai Office' },
    { id: '2', name: 'Priya Patel', department: 'Engineering', status: 'clocked-in', inTime: '09:30 AM', location: 'Remote - Pune' },
    { id: '3', name: 'Amit Kumar', department: 'Marketing', status: 'on-break', inTime: '09:00 AM', location: 'Delhi Office' },
    { id: '4', name: 'Sneha Gupta', department: 'HR', status: 'clocked-out', inTime: '09:00 AM', location: 'Mumbai Office' },
    { id: '5', name: 'Vikram Singh', department: 'Sales', status: 'on-leave', location: 'Bangalore' },
    { id: '6', name: 'Anjali Verma', department: 'Finance', status: 'clocked-in', inTime: '09:45 AM', location: 'Remote - Chennai' },
];

const mockRegularizations: RegularizationRequest[] = [
    { id: '1', employeeName: 'Rahul Sharma', date: '28/01/2026', type: 'missed-out', reason: 'Forgot to punch out', status: 'pending' },
    { id: '2', employeeName: 'Priya Patel', date: '27/01/2026', type: 'missed-in', reason: 'Biometric not working', status: 'pending' },
];

// Generate mock calendar data
const generateCalendarData = (): AttendanceRecord[] => {
    const records: AttendanceRecord[] = [];
    const today = new Date();
    const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);

    for (let i = 0; i < 31; i++) {
        const date = new Date(startOfMonth);
        date.setDate(i + 1);
        if (date.getMonth() !== today.getMonth()) break;

        const dayOfWeek = date.getDay();
        let status: AttendanceRecord['status'];

        if (dayOfWeek === 0 || dayOfWeek === 6) {
            status = 'weekend';
        } else if (date.getDate() === 26) {
            status = 'holiday'; // Republic Day
        } else if (date > today) {
            status = 'absent'; // Future dates
        } else if (Math.random() > 0.9) {
            status = 'leave';
        } else if (Math.random() > 0.95) {
            status = 'half-day';
        } else {
            status = 'present';
        }

        records.push({
            date: date.toISOString().split('T')[0],
            status,
            inTime: status === 'present' ? '09:15 AM' : undefined,
            outTime: status === 'present' ? '06:30 PM' : undefined,
            totalHours: status === 'present' ? 9.25 : status === 'half-day' ? 4.5 : 0,
        });
    }
    return records;
};

const statusColors = {
    present: 'bg-success text-white',
    absent: 'bg-error/20 text-error',
    'half-day': 'bg-warning-orange text-white',
    holiday: 'bg-primary text-white',
    weekend: 'bg-border/50 text-text-muted',
    leave: 'bg-secondary text-white',
};

const teamStatusColors = {
    'clocked-in': 'bg-success',
    'clocked-out': 'bg-text-muted',
    'on-break': 'bg-warning-orange',
    'on-leave': 'bg-secondary',
};

const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
};

type TabType = 'my-attendance' | 'team' | 'leave';

export default function TimePage() {
    const { formatCurrency, leaveTypes, config } = useLocale();
    const [activeTab, setActiveTab] = useState<TabType>('my-attendance');
    const [currentTime, setCurrentTime] = useState(new Date());
    const [isClockedIn, setIsClockedIn] = useState(true);
    const [clockInTime, setClockInTime] = useState('09:15 AM');
    const [calendarData] = useState(generateCalendarData);
    const [showRegularizationModal, setShowRegularizationModal] = useState(false);

    // Update clock every second
    useEffect(() => {
        const timer = setInterval(() => setCurrentTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    const formatCurrentTime = (date: Date) => {
        return date.toLocaleTimeString('en-IN', {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: true,
        });
    };

    const formatCurrentDate = (date: Date) => {
        return date.toLocaleDateString('en-IN', {
            weekday: 'long',
            day: 'numeric',
            month: 'long',
            year: 'numeric',
        });
    };

    const handleClockAction = () => {
        if (isClockedIn) {
            setIsClockedIn(false);
        } else {
            setIsClockedIn(true);
            setClockInTime(formatCurrentTime(new Date()).replace(/:\d{2}\s/, ' '));
        }
    };

    // Calendar helpers
    const getDaysInMonth = () => {
        const today = new Date();
        return new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();
    };

    const getFirstDayOfMonth = () => {
        const today = new Date();
        return new Date(today.getFullYear(), today.getMonth(), 1).getDay();
    };

    const tabs = [
        { id: 'my-attendance' as const, label: 'My Attendance', icon: <Clock size={18} /> },
        { id: 'team' as const, label: 'Team', icon: <Users size={18} /> },
        { id: 'leave' as const, label: 'Leave', icon: <Calendar size={18} /> },
    ];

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
                        <h1 className="text-2xl font-bold text-text-primary">Time & Attendance</h1>
                        <p className="text-text-muted mt-1">Track attendance, manage leaves, and monitor team</p>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium flex items-center gap-1.5">
                            <MapPin size={14} />
                            {config.name}
                        </span>
                    </div>
                </motion.div>

                {/* Tabs */}
                <motion.div variants={itemVariants} className="flex gap-2 border-b border-border pb-1">
                    {tabs.map((tab) => (
                        <motion.button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`flex items-center gap-2 px-4 py-2.5 rounded-t-lg font-medium transition-all ${activeTab === tab.id
                                    ? 'bg-primary text-beige'
                                    : 'text-text-muted hover:text-text-primary hover:bg-background'
                                }`}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            {tab.icon}
                            {tab.label}
                        </motion.button>
                    ))}
                </motion.div>

                <AnimatePresence mode="wait">
                    {/* My Attendance Tab */}
                    {activeTab === 'my-attendance' && (
                        <motion.div
                            key="my-attendance"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            className="space-y-6"
                        >
                            {/* Clock In/Out Section */}
                            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                                {/* Clock Widget */}
                                <Card className="lg:col-span-1 text-center">
                                    <div className="py-4">
                                        <p className="text-text-muted text-sm mb-2">{formatCurrentDate(currentTime)}</p>
                                        <p className="text-4xl font-bold text-text-primary font-mono tracking-wider">
                                            {formatCurrentTime(currentTime)}
                                        </p>
                                        <p className="text-xs text-text-muted mt-1">IST (Indian Standard Time)</p>

                                        {/* Clock Button */}
                                        <motion.button
                                            onClick={handleClockAction}
                                            className={`mt-6 w-40 h-40 mx-auto rounded-full flex flex-col items-center justify-center shadow-lg ${isClockedIn
                                                    ? 'bg-gradient-to-br from-error to-error/80 text-white'
                                                    : 'bg-gradient-to-br from-success to-success/80 text-white'
                                                }`}
                                            whileHover={{ scale: 1.05 }}
                                            whileTap={{ scale: 0.95 }}
                                            animate={isClockedIn ? {} : { boxShadow: ['0 0 0 0 rgba(174, 195, 176, 0.4)', '0 0 0 20px rgba(174, 195, 176, 0)', '0 0 0 0 rgba(174, 195, 176, 0)'] }}
                                            transition={{ repeat: isClockedIn ? 0 : Infinity, duration: 2 }}
                                        >
                                            {isClockedIn ? <LogOut size={40} /> : <LogIn size={40} />}
                                            <span className="text-lg font-bold mt-2">
                                                {isClockedIn ? 'Clock Out' : 'Clock In'}
                                            </span>
                                        </motion.button>

                                        {/* Today's Status */}
                                        <div className="mt-6 grid grid-cols-3 gap-4 text-center">
                                            <div>
                                                <p className="text-xs text-text-muted">In Time</p>
                                                <p className="font-semibold text-text-primary">{clockInTime}</p>
                                            </div>
                                            <div>
                                                <p className="text-xs text-text-muted">Out Time</p>
                                                <p className="font-semibold text-text-primary">{isClockedIn ? '--:--' : '06:30 PM'}</p>
                                            </div>
                                            <div>
                                                <p className="text-xs text-text-muted">Hours</p>
                                                <p className="font-semibold text-primary">
                                                    {isClockedIn ? Math.floor((currentTime.getTime() - new Date().setHours(9, 15, 0)) / 3600000) + 'h' : '9.25h'}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </Card>

                                {/* Monthly Calendar */}
                                <Card className="lg:col-span-2">
                                    <div className="flex items-center justify-between mb-4">
                                        <h3 className="text-lg font-semibold text-text-primary">January 2026</h3>
                                        <div className="flex items-center gap-2">
                                            <motion.button
                                                className="p-2 rounded-lg text-text-muted hover:text-text-primary hover:bg-background"
                                                whileHover={{ scale: 1.1 }}
                                                whileTap={{ scale: 0.9 }}
                                            >
                                                <ChevronLeft size={18} />
                                            </motion.button>
                                            <motion.button
                                                className="p-2 rounded-lg text-text-muted hover:text-text-primary hover:bg-background"
                                                whileHover={{ scale: 1.1 }}
                                                whileTap={{ scale: 0.9 }}
                                            >
                                                <ChevronRight size={18} />
                                            </motion.button>
                                        </div>
                                    </div>

                                    {/* Calendar Grid */}
                                    <div className="grid grid-cols-7 gap-1">
                                        {/* Header */}
                                        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                                            <div key={day} className="text-center text-xs font-medium text-text-muted py-2">
                                                {day}
                                            </div>
                                        ))}

                                        {/* Empty cells for month start */}
                                        {Array.from({ length: getFirstDayOfMonth() }).map((_, i) => (
                                            <div key={`empty-${i}`} className="aspect-square" />
                                        ))}

                                        {/* Days */}
                                        {calendarData.map((record, index) => (
                                            <motion.div
                                                key={record.date}
                                                className={`aspect-square rounded-lg flex items-center justify-center text-sm font-medium cursor-pointer
                          ${statusColors[record.status]} transition-all hover:scale-105`}
                                                initial={{ opacity: 0, scale: 0.8 }}
                                                animate={{ opacity: 1, scale: 1 }}
                                                transition={{ delay: index * 0.02 }}
                                                title={`${record.status.charAt(0).toUpperCase() + record.status.slice(1)}${record.inTime ? ` - ${record.inTime}` : ''}`}
                                            >
                                                {index + 1}
                                            </motion.div>
                                        ))}
                                    </div>

                                    {/* Legend */}
                                    <div className="flex flex-wrap gap-4 mt-4 pt-4 border-t border-border text-xs">
                                        {[
                                            { label: 'Present', color: 'bg-success' },
                                            { label: 'Absent', color: 'bg-error/50' },
                                            { label: 'Half Day', color: 'bg-warning-orange' },
                                            { label: 'Holiday', color: 'bg-primary' },
                                            { label: 'Leave', color: 'bg-secondary' },
                                            { label: 'Weekend', color: 'bg-border' },
                                        ].map((item) => (
                                            <span key={item.label} className="flex items-center gap-1.5">
                                                <span className={`w-3 h-3 rounded ${item.color}`} />
                                                {item.label}
                                            </span>
                                        ))}
                                    </div>
                                </Card>
                            </div>

                            {/* Stats and Regularization */}
                            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                                <MetricCard
                                    title="Present Days"
                                    value="22"
                                    subtitle="This month"
                                    icon={<CheckCircle size={24} />}
                                    trend="up"
                                />
                                <MetricCard
                                    title="Avg. Hours/Day"
                                    value="8.5h"
                                    subtitle="Target: 8h"
                                    icon={<Clock size={24} />}
                                />
                                <MetricCard
                                    title="Late Arrivals"
                                    value="2"
                                    subtitle="Grace: 9:30 AM"
                                    icon={<AlertCircle size={24} />}
                                    trend="down"
                                />
                                <MetricCard
                                    title="Overtime"
                                    value="12h"
                                    subtitle={formatCurrency(3600)}
                                    icon={<Coffee size={24} />}
                                />
                            </div>

                            {/* Regularization Request */}
                            <Card>
                                <div className="flex items-center justify-between mb-4">
                                    <h3 className="text-lg font-semibold text-text-primary">Attendance Regularization</h3>
                                    <Button leftIcon={<Plus size={16} />} size="sm" onClick={() => setShowRegularizationModal(true)}>
                                        New Request
                                    </Button>
                                </div>
                                <p className="text-sm text-text-muted">
                                    Missed a punch? Submit a regularization request for approval.
                                </p>
                                <div className="mt-4 space-y-3">
                                    {mockRegularizations.slice(0, 2).map((req) => (
                                        <div key={req.id} className="flex items-center justify-between p-3 rounded-lg bg-background">
                                            <div className="flex items-center gap-3">
                                                <FileText size={18} className="text-primary" />
                                                <div>
                                                    <p className="text-sm font-medium text-text-primary">{req.date} - {req.type.replace('-', ' ')}</p>
                                                    <p className="text-xs text-text-muted">{req.reason}</p>
                                                </div>
                                            </div>
                                            <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-warning-orange/20 text-warning-orange">
                                                Pending
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </Card>
                        </motion.div>
                    )}

                    {/* Team Tab */}
                    {activeTab === 'team' && (
                        <motion.div
                            key="team"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            className="space-y-6"
                        >
                            {/* Who's In Stats */}
                            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                                <MetricCard
                                    title="Clocked In"
                                    value="38"
                                    subtitle="Currently working"
                                    icon={<LogIn size={24} />}
                                />
                                <MetricCard
                                    title="On Break"
                                    value="5"
                                    subtitle="Will return soon"
                                    icon={<Coffee size={24} />}
                                />
                                <MetricCard
                                    title="On Leave"
                                    value="3"
                                    subtitle="Today"
                                    icon={<Calendar size={24} />}
                                />
                                <MetricCard
                                    title="Yet to Clock In"
                                    value="2"
                                    subtitle="After 9:30 AM"
                                    icon={<AlertCircle size={24} />}
                                />
                            </div>

                            {/* Live Team Status */}
                            <Card>
                                <div className="flex items-center justify-between mb-4">
                                    <h3 className="text-lg font-semibold text-text-primary">Who's In - Live Status</h3>
                                    <div className="flex items-center gap-2 text-sm text-text-muted">
                                        <span className="w-2 h-2 bg-success rounded-full animate-pulse" />
                                        Auto-refreshing
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    {mockTeamMembers.map((member, index) => (
                                        <motion.div
                                            key={member.id}
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: index * 0.05 }}
                                            className="flex items-center justify-between p-4 rounded-lg bg-background hover:bg-border/50 transition-colors"
                                        >
                                            <div className="flex items-center gap-4">
                                                <div className="relative">
                                                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-air-force-blue to-dark-teal 
                                          flex items-center justify-center text-beige text-sm font-semibold">
                                                        {member.name.split(' ').map(n => n[0]).join('')}
                                                    </div>
                                                    <span className={`absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full border-2 border-surface
                            ${teamStatusColors[member.status]}`} />
                                                </div>
                                                <div>
                                                    <p className="font-medium text-text-primary">{member.name}</p>
                                                    <p className="text-sm text-text-muted">{member.department}</p>
                                                </div>
                                            </div>

                                            <div className="flex items-center gap-6">
                                                <div className="text-right">
                                                    <p className="text-sm font-medium text-text-primary">
                                                        {member.status === 'on-leave' ? 'On Leave' : member.inTime || '--'}
                                                    </p>
                                                    <p className="text-xs text-text-muted flex items-center gap-1">
                                                        <MapPin size={12} />
                                                        {member.location}
                                                    </p>
                                                </div>
                                                <span className={`px-3 py-1.5 rounded-full text-xs font-medium ${member.status === 'clocked-in' ? 'bg-success/20 text-[#2E7D32]' :
                                                        member.status === 'on-break' ? 'bg-warning-orange/20 text-warning-orange' :
                                                            member.status === 'on-leave' ? 'bg-secondary/20 text-secondary' :
                                                                'bg-text-muted/20 text-text-muted'
                                                    }`}>
                                                    {member.status.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
                                                </span>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            </Card>

                            {/* Pending Approvals */}
                            <Card>
                                <div className="flex items-center justify-between mb-4">
                                    <h3 className="text-lg font-semibold text-text-primary">Pending Regularization Approvals</h3>
                                    <span className="px-2.5 py-1 rounded-full bg-warning-orange/20 text-warning-orange text-xs font-medium">
                                        {mockRegularizations.length} pending
                                    </span>
                                </div>

                                <div className="space-y-3">
                                    {mockRegularizations.map((req) => (
                                        <div key={req.id} className="flex items-center justify-between p-4 rounded-lg bg-background">
                                            <div className="flex items-center gap-4">
                                                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-air-force-blue to-dark-teal 
                                        flex items-center justify-center text-beige text-sm font-semibold">
                                                    {req.employeeName.split(' ').map(n => n[0]).join('')}
                                                </div>
                                                <div>
                                                    <p className="font-medium text-text-primary">{req.employeeName}</p>
                                                    <p className="text-sm text-text-muted">{req.date} • {req.type.replace('-', ' ')}</p>
                                                    <p className="text-xs text-text-muted mt-1">"{req.reason}"</p>
                                                </div>
                                            </div>
                                            <div className="flex gap-2">
                                                <motion.button
                                                    className="p-2 rounded-lg bg-success/10 text-[#2E7D32] hover:bg-success/20 transition-colors"
                                                    whileHover={{ scale: 1.1 }}
                                                    whileTap={{ scale: 0.9 }}
                                                >
                                                    <CheckCircle size={18} />
                                                </motion.button>
                                                <motion.button
                                                    className="p-2 rounded-lg bg-error/10 text-error hover:bg-error/20 transition-colors"
                                                    whileHover={{ scale: 1.1 }}
                                                    whileTap={{ scale: 0.9 }}
                                                >
                                                    <XCircle size={18} />
                                                </motion.button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </Card>
                        </motion.div>
                    )}

                    {/* Leave Tab */}
                    {activeTab === 'leave' && (
                        <motion.div
                            key="leave"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            className="space-y-6"
                        >
                            {/* Leave Balances */}
                            <Card>
                                <div className="flex items-center justify-between mb-6">
                                    <h3 className="text-lg font-semibold text-text-primary">Leave Balance (FY 2025-26)</h3>
                                    <Button leftIcon={<Plus size={16} />}>Apply Leave</Button>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                                    {leaveTypes.slice(0, 4).map((leave, index) => (
                                        <motion.div
                                            key={leave.id}
                                            initial={{ opacity: 0, scale: 0.9 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            transition={{ delay: index * 0.1 }}
                                            className="p-4 rounded-xl border border-border"
                                            style={{ borderLeftWidth: 4, borderLeftColor: leave.color }}
                                        >
                                            <div className="flex items-center justify-between mb-3">
                                                <span className="text-sm font-medium text-text-primary">{leave.name}</span>
                                                <span className="text-xs px-2 py-0.5 rounded bg-background text-text-muted">{leave.shortName}</span>
                                            </div>
                                            <div className="flex items-end justify-between">
                                                <div>
                                                    <span className="text-3xl font-bold" style={{ color: leave.color }}>
                                                        {Math.floor(leave.defaultBalance * 0.7)}
                                                    </span>
                                                    <span className="text-text-muted text-sm"> / {leave.defaultBalance}</span>
                                                </div>
                                                <span className="text-xs text-text-muted">
                                                    {leave.carryForward ? 'Carry Forward' : 'Use or Lose'}
                                                </span>
                                            </div>
                                            <div className="mt-3">
                                                <Progress
                                                    value={(Math.floor(leave.defaultBalance * 0.3) / leave.defaultBalance) * 100}
                                                    variant="default"
                                                    size="sm"
                                                />
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            </Card>

                            {/* Additional Leave Types */}
                            <Card>
                                <h3 className="text-lg font-semibold text-text-primary mb-4">Other Leave Types</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                                    {leaveTypes.slice(4).map((leave) => (
                                        <div key={leave.id} className="flex items-center gap-3 p-3 rounded-lg bg-background">
                                            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: leave.color }} />
                                            <div>
                                                <p className="text-sm font-medium text-text-primary">{leave.name}</p>
                                                <p className="text-xs text-text-muted">{leave.shortName} • {leave.defaultBalance} days</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </Card>

                            {/* Leave History */}
                            <Card>
                                <div className="flex items-center justify-between mb-4">
                                    <h3 className="text-lg font-semibold text-text-primary">Recent Leave Applications</h3>
                                    <Button variant="ghost" size="sm">View All</Button>
                                </div>

                                <div className="space-y-3">
                                    {[
                                        { type: 'CL', dates: '15 Jan - 16 Jan 2026', days: 2, status: 'approved', reason: 'Personal work' },
                                        { type: 'SL', dates: '08 Jan 2026', days: 1, status: 'approved', reason: 'Not feeling well' },
                                        { type: 'EL', dates: '20 Feb - 25 Feb 2026', days: 4, status: 'pending', reason: 'Family vacation' },
                                    ].map((leave, index) => (
                                        <div key={index} className="flex items-center justify-between p-4 rounded-lg bg-background">
                                            <div className="flex items-center gap-4">
                                                <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-sm font-bold ${leave.type === 'CL' ? 'bg-primary/20 text-primary' :
                                                        leave.type === 'SL' ? 'bg-error/20 text-error' :
                                                            'bg-success/20 text-[#2E7D32]'
                                                    }`}>
                                                    {leave.type}
                                                </div>
                                                <div>
                                                    <p className="font-medium text-text-primary">{leave.dates}</p>
                                                    <p className="text-sm text-text-muted">{leave.reason} • {leave.days} day{leave.days > 1 ? 's' : ''}</p>
                                                </div>
                                            </div>
                                            <span className={`px-3 py-1.5 rounded-full text-xs font-medium ${leave.status === 'approved' ? 'bg-success/20 text-[#2E7D32]' : 'bg-warning-orange/20 text-warning-orange'
                                                }`}>
                                                {leave.status.charAt(0).toUpperCase() + leave.status.slice(1)}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </Card>

                            {/* Upcoming Holidays */}
                            <Card>
                                <h3 className="text-lg font-semibold text-text-primary mb-4">Upcoming Holidays</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                    {[
                                        { date: 'Mar 10', day: 'Tuesday', name: 'Holi', type: 'National' },
                                        { date: 'Apr 02', day: 'Thursday', name: 'Good Friday', type: 'National' },
                                        { date: 'Apr 14', day: 'Tuesday', name: 'Dr. Ambedkar Jayanti', type: 'National' },
                                    ].map((holiday) => (
                                        <div key={holiday.name} className="flex items-center gap-4 p-4 rounded-lg bg-primary/5 border border-primary/20">
                                            <div className="w-12 h-12 rounded-lg bg-primary/10 flex flex-col items-center justify-center">
                                                <span className="text-xs text-primary font-medium">{holiday.date.split(' ')[0]}</span>
                                                <span className="text-lg font-bold text-primary">{holiday.date.split(' ')[1]}</span>
                                            </div>
                                            <div>
                                                <p className="font-medium text-text-primary">{holiday.name}</p>
                                                <p className="text-sm text-text-muted">{holiday.day} • {holiday.type}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </Card>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.div>
        </MainLayout>
    );
}
