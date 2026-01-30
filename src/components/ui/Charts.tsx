'use client';

import { motion } from 'framer-motion';
import {
    AreaChart,
    Area,
    BarChart,
    Bar,
    PieChart,
    Pie,
    Cell,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Legend,
} from 'recharts';

const COLORS = {
    primary: '#598392',
    secondary: '#124559',
    success: '#AEC3B0',
    accent: '#01161E',
    beige: '#EFF6E0',
};

interface ChartContainerProps {
    title: string;
    subtitle?: string;
    children: React.ReactNode;
    action?: React.ReactNode;
}

export function ChartContainer({ title, subtitle, children, action }: ChartContainerProps) {
    return (
        <motion.div
            className="bg-surface rounded-xl border border-border p-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
        >
            <div className="flex items-start justify-between mb-6">
                <div>
                    <h3 className="text-lg font-semibold text-text-primary">{title}</h3>
                    {subtitle && <p className="text-sm text-text-muted mt-1">{subtitle}</p>}
                </div>
                {action}
            </div>
            {children}
        </motion.div>
    );
}

interface PayrollTrendChartProps {
    data: Array<{
        month: string;
        payroll: number;
        taxes: number;
        benefits: number;
    }>;
}

export function PayrollTrendChart({ data }: PayrollTrendChartProps) {
    return (
        <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                    <linearGradient id="colorPayroll" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={COLORS.primary} stopOpacity={0.3} />
                        <stop offset="95%" stopColor={COLORS.primary} stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="colorTaxes" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={COLORS.secondary} stopOpacity={0.3} />
                        <stop offset="95%" stopColor={COLORS.secondary} stopOpacity={0} />
                    </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis
                    dataKey="month"
                    stroke="var(--text-muted)"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                />
                <YAxis
                    stroke="var(--text-muted)"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
                />
                <Tooltip
                    contentStyle={{
                        backgroundColor: 'var(--surface)',
                        border: '1px solid var(--border)',
                        borderRadius: '8px',
                        boxShadow: 'var(--shadow-lg)',
                    }}
                    formatter={(value: number | undefined) => value !== undefined ? [`$${value.toLocaleString()}`, ''] : ['', '']}
                />
                <Legend />
                <Area
                    type="monotone"
                    dataKey="payroll"
                    name="Gross Payroll"
                    stroke={COLORS.primary}
                    fillOpacity={1}
                    fill="url(#colorPayroll)"
                    strokeWidth={2}
                />
                <Area
                    type="monotone"
                    dataKey="taxes"
                    name="Taxes"
                    stroke={COLORS.secondary}
                    fillOpacity={1}
                    fill="url(#colorTaxes)"
                    strokeWidth={2}
                />
            </AreaChart>
        </ResponsiveContainer>
    );
}

interface DepartmentBreakdownProps {
    data: Array<{
        department: string;
        headcount: number;
        cost: number;
    }>;
}

export function DepartmentBreakdownChart({ data }: DepartmentBreakdownProps) {
    return (
        <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data} layout="vertical" margin={{ top: 10, right: 10, left: 60, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" horizontal={false} />
                <XAxis
                    type="number"
                    stroke="var(--text-muted)"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
                />
                <YAxis
                    type="category"
                    dataKey="department"
                    stroke="var(--text-muted)"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                    width={80}
                />
                <Tooltip
                    contentStyle={{
                        backgroundColor: 'var(--surface)',
                        border: '1px solid var(--border)',
                        borderRadius: '8px',
                    }}
                    formatter={(value: number | undefined) => value !== undefined ? [`$${value.toLocaleString()}`, 'Cost'] : ['', '']}
                />
                <Bar
                    dataKey="cost"
                    fill={COLORS.primary}
                    radius={[0, 4, 4, 0]}
                />
            </BarChart>
        </ResponsiveContainer>
    );
}

interface PayrollDistributionProps {
    data: Array<{
        name: string;
        value: number;
        color: string;
    }>;
}

export function PayrollDistributionChart({ data }: PayrollDistributionProps) {
    return (
        <ResponsiveContainer width="100%" height={280}>
            <PieChart>
                <Pie
                    data={data}
                    cx="50%"
                    cy="50%"
                    innerRadius={70}
                    outerRadius={100}
                    paddingAngle={4}
                    dataKey="value"
                    animationBegin={0}
                    animationDuration={1000}
                >
                    {data.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                </Pie>
                <Tooltip
                    contentStyle={{
                        backgroundColor: 'var(--surface)',
                        border: '1px solid var(--border)',
                        borderRadius: '8px',
                    }}
                    formatter={(value: number | undefined) => value !== undefined ? [`$${value.toLocaleString()}`, ''] : ['', '']}
                />
                <Legend
                    iconType="circle"
                    wrapperStyle={{ fontSize: '12px' }}
                />
            </PieChart>
        </ResponsiveContainer>
    );
}
