'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
    HelpCircle,
    MessageCircle,
    BookOpen,
    Video,
    Mail,
    Phone,
    ChevronRight,
    Search,
    ExternalLink,
    Star,
    ThumbsUp,
} from 'lucide-react';
import { MainLayout } from '@/components/layout';
import { Button, Card } from '@/components/ui';

const helpCategories = [
    { name: 'Getting Started', icon: '🚀', articles: 12 },
    { name: 'Payroll Processing', icon: '💵', articles: 24 },
    { name: 'Employee Management', icon: '👥', articles: 18 },
    { name: 'Tax & Compliance', icon: '📋', articles: 32 },
    { name: 'Reports & Analytics', icon: '📊', articles: 15 },
    { name: 'Integrations', icon: '🔌', articles: 21 },
];

const popularArticles = [
    { title: 'How to Run Your First Payroll', views: '12.5k', rating: 4.9 },
    { title: 'Setting Up Direct Deposit', views: '8.2k', rating: 4.8 },
    { title: 'Understanding Tax Withholdings', views: '6.8k', rating: 4.7 },
    { title: 'Adding a New Employee', views: '5.4k', rating: 4.9 },
    { title: 'Generating W-2 Forms', views: '4.1k', rating: 4.6 },
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
};

export default function HelpPage() {
    const [searchQuery, setSearchQuery] = useState('');

    return (
        <MainLayout>
            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="space-y-6"
            >
                {/* Header with Search */}
                <motion.div variants={itemVariants} className="text-center py-8">
                    <h1 className="text-3xl font-bold text-text-primary">How can we help you?</h1>
                    <p className="text-text-muted mt-2">Search our knowledge base or browse categories below</p>

                    <div className="max-w-xl mx-auto mt-6">
                        <div className="relative">
                            <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" />
                            <input
                                type="text"
                                placeholder="Search for help articles..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full h-14 pl-12 pr-4 rounded-xl bg-surface border border-border
                           text-lg text-text-primary placeholder:text-text-muted
                           focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/20
                           transition-all duration-200 shadow-sm"
                            />
                        </div>
                    </div>
                </motion.div>

                {/* Quick Actions */}
                <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {[
                        { icon: <MessageCircle size={24} />, title: 'Live Chat', desc: 'Chat with our support team', action: 'Start Chat', highlight: true },
                        { icon: <Video size={24} />, title: 'Video Tutorials', desc: 'Watch step-by-step guides', action: 'Browse Videos', highlight: false },
                        { icon: <Phone size={24} />, title: 'Phone Support', desc: '1-800-PAYFLOW', action: 'Call Now', highlight: false },
                    ].map((item, index) => (
                        <motion.div
                            key={item.title}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <Card
                                hoverable
                                className={item.highlight ? 'bg-gradient-to-br from-dark-teal to-air-force-blue text-beige' : ''}
                            >
                                <div className="flex items-center gap-4">
                                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${item.highlight ? 'bg-white/20' : 'bg-primary/10 text-primary'
                                        }`}>
                                        {item.icon}
                                    </div>
                                    <div className="flex-1">
                                        <h3 className={`font-semibold ${item.highlight ? '' : 'text-text-primary'}`}>{item.title}</h3>
                                        <p className={`text-sm ${item.highlight ? 'text-beige/80' : 'text-text-muted'}`}>{item.desc}</p>
                                    </div>
                                    <ChevronRight size={20} className={item.highlight ? '' : 'text-text-muted'} />
                                </div>
                            </Card>
                        </motion.div>
                    ))}
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Categories */}
                    <motion.div variants={itemVariants} className="lg:col-span-2">
                        <h2 className="text-lg font-semibold text-text-primary mb-4">Browse by Category</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {helpCategories.map((category, index) => (
                                <motion.div
                                    key={category.name}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: index * 0.05 }}
                                >
                                    <Card hoverable className="cursor-pointer group">
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 rounded-xl bg-background flex items-center justify-center text-2xl">
                                                {category.icon}
                                            </div>
                                            <div className="flex-1">
                                                <h3 className="font-semibold text-text-primary group-hover:text-primary transition-colors">
                                                    {category.name}
                                                </h3>
                                                <p className="text-sm text-text-muted">{category.articles} articles</p>
                                            </div>
                                            <ChevronRight size={18} className="text-text-muted group-hover:text-primary group-hover:translate-x-1 transition-all" />
                                        </div>
                                    </Card>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Popular Articles */}
                    <motion.div variants={itemVariants}>
                        <Card>
                            <h3 className="text-lg font-semibold text-text-primary mb-4">Popular Articles</h3>
                            <div className="space-y-3">
                                {popularArticles.map((article, index) => (
                                    <motion.div
                                        key={article.title}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: index * 0.1 }}
                                        className="flex items-start gap-3 p-3 rounded-lg bg-background hover:bg-border/50 
                               transition-colors cursor-pointer group"
                                    >
                                        <BookOpen size={16} className="text-primary mt-0.5 flex-shrink-0" />
                                        <div className="flex-1 min-w-0">
                                            <p className="text-sm font-medium text-text-primary group-hover:text-primary transition-colors">
                                                {article.title}
                                            </p>
                                            <div className="flex items-center gap-3 mt-1">
                                                <span className="text-xs text-text-muted">{article.views} views</span>
                                                <span className="flex items-center gap-1 text-xs text-warning-orange">
                                                    <Star size={12} className="fill-warning-orange" />
                                                    {article.rating}
                                                </span>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                            <button className="w-full mt-4 text-center text-sm text-primary font-medium hover:underline">
                                View all articles
                            </button>
                        </Card>
                    </motion.div>
                </div>

                {/* Contact Support */}
                <motion.div variants={itemVariants}>
                    <Card>
                        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                            <div className="flex items-center gap-4">
                                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                                    <HelpCircle size={28} />
                                </div>
                                <div>
                                    <h3 className="text-lg font-semibold text-text-primary">Still need help?</h3>
                                    <p className="text-text-muted">Our support team is available 24/7 to assist you.</p>
                                </div>
                            </div>
                            <div className="flex gap-3">
                                <Button variant="ghost" leftIcon={<Mail size={18} />}>
                                    Email Support
                                </Button>
                                <Button leftIcon={<MessageCircle size={18} />}>
                                    Live Chat
                                </Button>
                            </div>
                        </div>
                    </Card>
                </motion.div>
            </motion.div>
        </MainLayout>
    );
}
