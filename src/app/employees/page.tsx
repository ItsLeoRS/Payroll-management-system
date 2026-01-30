'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Search,
    Plus,
    Filter,
    Download,
    MoreHorizontal,
    Mail,
    Phone,
    MapPin,
    Building2,
    UserCheck,
    UserX,
    Edit,
    Trash2,
    Eye,
    Grid3X3,
    List,
} from 'lucide-react';
import { MainLayout } from '@/components/layout';
import { Button, Card, DataTable } from '@/components/ui';

interface Employee {
    id: string;
    name: string;
    email: string;
    department: string;
    position: string;
    status: 'active' | 'onboarding' | 'on_leave' | 'terminated';
    startDate: string;
    salary: number;
    avatar?: string;
}

const mockEmployees: Employee[] = [
    { id: '1', name: 'Sarah Johnson', email: 'sarah.johnson@acme.com', department: 'Engineering', position: 'Senior Developer', status: 'active', startDate: '2024-03-15', salary: 125000 },
    { id: '2', name: 'Michael Chen', email: 'michael.chen@acme.com', department: 'Engineering', position: 'Tech Lead', status: 'active', startDate: '2023-01-10', salary: 145000 },
    { id: '3', name: 'Emily Davis', email: 'emily.davis@acme.com', department: 'Marketing', position: 'Marketing Manager', status: 'active', startDate: '2023-06-20', salary: 95000 },
    { id: '4', name: 'James Wilson', email: 'james.wilson@acme.com', department: 'Sales', position: 'Sales Representative', status: 'active', startDate: '2024-01-08', salary: 75000 },
    { id: '5', name: 'Lisa Wang', email: 'lisa.wang@acme.com', department: 'HR', position: 'HR Specialist', status: 'active', startDate: '2023-02-05', salary: 72000 },
    { id: '6', name: 'David Kim', email: 'david.kim@acme.com', department: 'Engineering', position: 'Junior Developer', status: 'onboarding', startDate: '2026-01-28', salary: 85000 },
    { id: '7', name: 'Rachel Green', email: 'rachel.green@acme.com', department: 'Design', position: 'UI/UX Designer', status: 'active', startDate: '2023-09-12', salary: 92000 },
    { id: '8', name: 'Tom Anderson', email: 'tom.anderson@acme.com', department: 'Finance', position: 'Financial Analyst', status: 'on_leave', startDate: '2022-11-01', salary: 88000 },
    { id: '9', name: 'Amanda Lopez', email: 'amanda.lopez@acme.com', department: 'Operations', position: 'Operations Manager', status: 'active', startDate: '2022-05-17', salary: 105000 },
    { id: '10', name: 'Chris Taylor', email: 'chris.taylor@acme.com', department: 'Engineering', position: 'DevOps Engineer', status: 'active', startDate: '2023-08-21', salary: 115000 },
];

const statusColors = {
    active: 'bg-success/20 text-[#2E7D32]',
    onboarding: 'bg-primary/20 text-primary',
    on_leave: 'bg-warning-orange/20 text-warning-orange',
    terminated: 'bg-error/20 text-error',
};

const statusLabels = {
    active: 'Active',
    onboarding: 'Onboarding',
    on_leave: 'On Leave',
    terminated: 'Terminated',
};

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.05 },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
};

export default function EmployeesPage() {
    const [viewMode, setViewMode] = useState<'grid' | 'list'>('list');
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedDepartment, setSelectedDepartment] = useState('all');

    const departments = ['all', ...new Set(mockEmployees.map(e => e.department))];

    const filteredEmployees = mockEmployees.filter(emp => {
        const matchesSearch = emp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            emp.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
            emp.position.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesDept = selectedDepartment === 'all' || emp.department === selectedDepartment;
        return matchesSearch && matchesDept;
    });

    const columns = [
        {
            key: 'name',
            header: 'Employee',
            sortable: true,
            render: (emp: Employee) => (
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-air-force-blue to-dark-teal 
                          flex items-center justify-center text-beige text-sm font-semibold">
                        {emp.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                        <p className="font-medium text-text-primary">{emp.name}</p>
                        <p className="text-xs text-text-muted">{emp.email}</p>
                    </div>
                </div>
            ),
        },
        {
            key: 'department',
            header: 'Department',
            sortable: true,
        },
        {
            key: 'position',
            header: 'Position',
            sortable: true,
        },
        {
            key: 'status',
            header: 'Status',
            sortable: true,
            render: (emp: Employee) => (
                <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${statusColors[emp.status]}`}>
                    {statusLabels[emp.status]}
                </span>
            ),
        },
        {
            key: 'salary',
            header: 'Salary',
            sortable: true,
            render: (emp: Employee) => (
                <span className="font-mono text-text-primary">
                    ${emp.salary.toLocaleString()}
                </span>
            ),
        },
        {
            key: 'startDate',
            header: 'Start Date',
            sortable: true,
            render: (emp: Employee) => (
                <span className="text-text-muted">
                    {new Date(emp.startDate).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric'
                    })}
                </span>
            ),
        },
    ];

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
                        <h1 className="text-2xl font-bold text-text-primary">Employees</h1>
                        <p className="text-text-muted mt-1">Manage your team members and their information</p>
                    </div>
                    <Button leftIcon={<Plus size={18} />} size="lg">
                        Add Employee
                    </Button>
                </motion.div>

                {/* Stats Cards */}
                <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    {[
                        { label: 'Total Employees', value: '48', icon: <UserCheck size={20} />, color: 'bg-primary/10 text-primary' },
                        { label: 'Active', value: '44', icon: <UserCheck size={20} />, color: 'bg-success/10 text-[#2E7D32]' },
                        { label: 'On Leave', value: '3', icon: <UserX size={20} />, color: 'bg-warning-orange/10 text-warning-orange' },
                        { label: 'New This Month', value: '2', icon: <Plus size={20} />, color: 'bg-secondary/10 text-secondary' },
                    ].map((stat, index) => (
                        <motion.div
                            key={stat.label}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <Card className="flex items-center gap-4">
                                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${stat.color}`}>
                                    {stat.icon}
                                </div>
                                <div>
                                    <p className="text-2xl font-bold text-text-primary">{stat.value}</p>
                                    <p className="text-sm text-text-muted">{stat.label}</p>
                                </div>
                            </Card>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Filters and View Toggle */}
                <motion.div variants={itemVariants} className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3 flex-1">
                        {/* Search */}
                        <div className="relative flex-1 max-w-md">
                            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
                            <input
                                type="text"
                                placeholder="Search employees..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full h-10 pl-10 pr-4 rounded-lg bg-surface border border-border
                           text-text-primary placeholder:text-text-muted
                           focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20
                           transition-all duration-200"
                            />
                        </div>

                        {/* Department Filter */}
                        <select
                            value={selectedDepartment}
                            onChange={(e) => setSelectedDepartment(e.target.value)}
                            className="h-10 px-4 rounded-lg bg-surface border border-border
                         text-text-primary
                         focus:outline-none focus:border-primary
                         transition-all duration-200"
                        >
                            {departments.map((dept) => (
                                <option key={dept} value={dept}>
                                    {dept === 'all' ? 'All Departments' : dept}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="flex items-center gap-2">
                        {/* View Toggle */}
                        <div className="flex items-center bg-surface border border-border rounded-lg p-1">
                            <motion.button
                                onClick={() => setViewMode('list')}
                                className={`p-2 rounded-md transition-colors ${viewMode === 'list' ? 'bg-primary text-beige' : 'text-text-muted hover:text-text-primary'
                                    }`}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <List size={18} />
                            </motion.button>
                            <motion.button
                                onClick={() => setViewMode('grid')}
                                className={`p-2 rounded-md transition-colors ${viewMode === 'grid' ? 'bg-primary text-beige' : 'text-text-muted hover:text-text-primary'
                                    }`}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <Grid3X3 size={18} />
                            </motion.button>
                        </div>

                        <Button variant="ghost" leftIcon={<Download size={16} />}>
                            Export
                        </Button>
                    </div>
                </motion.div>

                {/* Employee List/Grid */}
                <motion.div variants={itemVariants}>
                    <AnimatePresence mode="wait">
                        {viewMode === 'list' ? (
                            <motion.div
                                key="list"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                            >
                                <DataTable
                                    data={filteredEmployees}
                                    columns={columns}
                                    pageSize={8}
                                    onRowClick={(emp) => console.log('View employee:', emp.id)}
                                    actions={(emp) => (
                                        <div className="flex items-center gap-1">
                                            <motion.button
                                                className="p-1.5 rounded-lg text-text-muted hover:text-primary hover:bg-primary/10 transition-colors"
                                                whileHover={{ scale: 1.1 }}
                                                whileTap={{ scale: 0.9 }}
                                            >
                                                <Eye size={16} />
                                            </motion.button>
                                            <motion.button
                                                className="p-1.5 rounded-lg text-text-muted hover:text-primary hover:bg-primary/10 transition-colors"
                                                whileHover={{ scale: 1.1 }}
                                                whileTap={{ scale: 0.9 }}
                                            >
                                                <Edit size={16} />
                                            </motion.button>
                                        </div>
                                    )}
                                />
                            </motion.div>
                        ) : (
                            <motion.div
                                key="grid"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
                            >
                                {filteredEmployees.map((emp, index) => (
                                    <motion.div
                                        key={emp.id}
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{ delay: index * 0.05 }}
                                    >
                                        <Card hoverable className="text-center">
                                            <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-air-force-blue to-dark-teal 
                                      flex items-center justify-center text-beige text-xl font-bold mb-4">
                                                {emp.name.split(' ').map(n => n[0]).join('')}
                                            </div>
                                            <h3 className="font-semibold text-text-primary">{emp.name}</h3>
                                            <p className="text-sm text-text-muted">{emp.position}</p>
                                            <span className={`inline-block mt-3 px-2.5 py-1 rounded-full text-xs font-medium ${statusColors[emp.status]}`}>
                                                {statusLabels[emp.status]}
                                            </span>
                                            <div className="mt-4 pt-4 border-t border-border space-y-2">
                                                <div className="flex items-center justify-center gap-2 text-sm text-text-muted">
                                                    <Building2 size={14} />
                                                    {emp.department}
                                                </div>
                                                <div className="flex items-center justify-center gap-2 text-sm text-text-muted">
                                                    <Mail size={14} />
                                                    {emp.email}
                                                </div>
                                            </div>
                                        </Card>
                                    </motion.div>
                                ))}
                            </motion.div>
                        )}
                    </AnimatePresence>
                </motion.div>
            </motion.div>
        </MainLayout>
    );
}
