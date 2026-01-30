'use client';

import { motion } from 'framer-motion';
import {
    Zap,
    CheckCircle,
    AlertCircle,
    Plus,
    Settings,
    RefreshCw,
    ArrowRight,
    ExternalLink,
} from 'lucide-react';
import { MainLayout } from '@/components/layout';
import { Button, Card } from '@/components/ui';

const connectedIntegrations = [
    {
        id: 'quickbooks',
        name: 'QuickBooks Online',
        category: 'Accounting',
        status: 'connected',
        lastSync: '5 minutes ago',
        logo: '📊',
    },
    {
        id: 'slack',
        name: 'Slack',
        category: 'Communication',
        status: 'connected',
        lastSync: '2 hours ago',
        logo: '💬',
    },
    {
        id: 'gusto',
        name: 'Google Workspace',
        category: 'Productivity',
        status: 'connected',
        lastSync: '1 day ago',
        logo: '📧',
    },
];

const availableIntegrations = [
    { name: 'Xero', category: 'Accounting', description: 'Sync payroll data with Xero', logo: '📈' },
    { name: 'BambooHR', category: 'HR', description: 'Import employee data', logo: '🎋' },
    { name: 'Deputy', category: 'Time Tracking', description: 'Sync time and attendance', logo: '⏱️' },
    { name: 'Fidelity', category: '401(k)', description: 'Retirement plan integration', logo: '💰' },
    { name: 'Guideline', category: '401(k)', description: 'Automated 401(k) contributions', logo: '📋' },
    { name: 'Microsoft Teams', category: 'Communication', description: 'Team notifications', logo: '💼' },
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
};

export default function IntegrationsPage() {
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
                        <h1 className="text-2xl font-bold text-text-primary">Integrations</h1>
                        <p className="text-text-muted mt-1">Connect your favorite tools with PayFlow Pro</p>
                    </div>
                    <Button leftIcon={<Plus size={18} />}>
                        Browse Marketplace
                    </Button>
                </motion.div>

                {/* Connected Integrations */}
                <motion.div variants={itemVariants}>
                    <h2 className="text-lg font-semibold text-text-primary mb-4">Connected ({connectedIntegrations.length})</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {connectedIntegrations.map((integration, index) => (
                            <motion.div
                                key={integration.id}
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <Card hoverable>
                                    <div className="flex items-start justify-between mb-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-12 h-12 rounded-xl bg-background flex items-center justify-center text-2xl">
                                                {integration.logo}
                                            </div>
                                            <div>
                                                <h3 className="font-semibold text-text-primary">{integration.name}</h3>
                                                <p className="text-sm text-text-muted">{integration.category}</p>
                                            </div>
                                        </div>
                                        <span className="flex items-center gap-1.5 text-xs font-medium text-[#2E7D32]">
                                            <CheckCircle size={14} />
                                            Connected
                                        </span>
                                    </div>

                                    <div className="flex items-center justify-between pt-4 border-t border-border">
                                        <span className="text-xs text-text-muted">
                                            Last sync: {integration.lastSync}
                                        </span>
                                        <div className="flex gap-2">
                                            <motion.button
                                                className="p-2 rounded-lg text-text-muted hover:text-primary hover:bg-primary/10 transition-colors"
                                                whileHover={{ scale: 1.1, rotate: 180 }}
                                                whileTap={{ scale: 0.9 }}
                                            >
                                                <RefreshCw size={16} />
                                            </motion.button>
                                            <motion.button
                                                className="p-2 rounded-lg text-text-muted hover:text-primary hover:bg-primary/10 transition-colors"
                                                whileHover={{ scale: 1.1 }}
                                                whileTap={{ scale: 0.9 }}
                                            >
                                                <Settings size={16} />
                                            </motion.button>
                                        </div>
                                    </div>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* Available Integrations */}
                <motion.div variants={itemVariants}>
                    <h2 className="text-lg font-semibold text-text-primary mb-4">Available Integrations</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {availableIntegrations.map((integration, index) => (
                            <motion.div
                                key={integration.name}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.05 }}
                            >
                                <Card hoverable className="cursor-pointer group">
                                    <div className="flex items-start gap-4">
                                        <div className="w-12 h-12 rounded-xl bg-background flex items-center justify-center text-2xl flex-shrink-0">
                                            {integration.logo}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center justify-between">
                                                <h3 className="font-semibold text-text-primary">{integration.name}</h3>
                                                <ArrowRight size={16} className="text-text-muted group-hover:text-primary group-hover:translate-x-1 transition-all" />
                                            </div>
                                            <p className="text-xs text-primary mt-0.5">{integration.category}</p>
                                            <p className="text-sm text-text-muted mt-2">{integration.description}</p>
                                        </div>
                                    </div>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* API Section */}
                <motion.div variants={itemVariants}>
                    <Card className="bg-gradient-to-br from-ink-black to-dark-teal text-beige">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className="w-14 h-14 rounded-xl bg-white/20 flex items-center justify-center">
                                    <Zap size={28} />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold">Build Custom Integrations</h3>
                                    <p className="text-beige/80 mt-1">Use our REST API and webhooks to build your own integrations.</p>
                                </div>
                            </div>
                            <Button variant="ghost" className="text-beige border-beige/30 hover:bg-white/10">
                                View API Docs <ExternalLink size={16} className="ml-2" />
                            </Button>
                        </div>
                    </Card>
                </motion.div>
            </motion.div>
        </MainLayout>
    );
}
