'use client';

import { useState, createContext, useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Users,
  DollarSign,
  Clock,
  FileText,
  BarChart3,
  Settings,
  HelpCircle,
  ChevronLeft,
  ChevronRight,
  Building2,
  Shield,
  CreditCard,
  Bell,
  Zap,
} from 'lucide-react';

// Sidebar Context
interface SidebarContextType {
  isCollapsed: boolean;
  toggleCollapse: () => void;
}

const SidebarContext = createContext<SidebarContextType>({
  isCollapsed: false,
  toggleCollapse: () => {},
});

export const useSidebar = () => useContext(SidebarContext);

interface NavItem {
  label: string;
  icon: React.ReactNode;
  href: string;
  badge?: number;
}

const mainNavItems: NavItem[] = [
  { label: 'Dashboard', icon: <LayoutDashboard size={20} />, href: '/' },
  { label: 'Employees', icon: <Users size={20} />, href: '/employees' },
  { label: 'Payroll', icon: <DollarSign size={20} />, href: '/payroll' },
  { label: 'Time & Attendance', icon: <Clock size={20} />, href: '/time' },
  { label: 'Benefits', icon: <Shield size={20} />, href: '/benefits' },
  { label: 'Tax & Compliance', icon: <FileText size={20} />, href: '/tax' },
  { label: 'Reports', icon: <BarChart3 size={20} />, href: '/reports' },
];

const bottomNavItems: NavItem[] = [
  { label: 'Integrations', icon: <Zap size={20} />, href: '/integrations' },
  { label: 'Settings', icon: <Settings size={20} />, href: '/settings' },
  { label: 'Help & Support', icon: <HelpCircle size={20} />, href: '/help' },
];

function NavLink({ item, isCollapsed }: { item: NavItem; isCollapsed: boolean }) {
  const pathname = usePathname();
  const isActive = pathname === item.href;

  return (
    <Link href={item.href}>
      <motion.div
        className={`
          relative flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer
          transition-colors duration-200
          ${isActive 
            ? 'bg-air-force-blue text-beige' 
            : 'text-beige/70 hover:text-beige hover:bg-dark-teal/50'
          }
        `}
        whileHover={{ x: isCollapsed ? 0 : 4 }}
        whileTap={{ scale: 0.98 }}
      >
        {/* Active Indicator */}
        {isActive && (
          <motion.div
            layoutId="activeIndicator"
            className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-ash-grey rounded-r-full"
            initial={false}
            transition={{ type: 'spring', stiffness: 350, damping: 30 }}
          />
        )}
        
        <span className="flex-shrink-0">{item.icon}</span>
        
        <AnimatePresence mode="wait">
          {!isCollapsed && (
            <motion.span
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: 'auto' }}
              exit={{ opacity: 0, width: 0 }}
              transition={{ duration: 0.2 }}
              className="text-sm font-medium whitespace-nowrap overflow-hidden"
            >
              {item.label}
            </motion.span>
          )}
        </AnimatePresence>
        
        {item.badge && !isCollapsed && (
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="ml-auto bg-error-red text-white text-xs font-medium px-2 py-0.5 rounded-full"
          >
            {item.badge}
          </motion.span>
        )}
      </motion.div>
    </Link>
  );
}

export function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const toggleCollapse = () => setIsCollapsed(!isCollapsed);

  return (
    <SidebarContext.Provider value={{ isCollapsed, toggleCollapse }}>
      <motion.aside
        className="fixed left-0 top-0 h-screen bg-ink-black flex flex-col z-50"
        initial={false}
        animate={{ width: isCollapsed ? 72 : 260 }}
        transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
      >
        {/* Logo */}
        <div className="h-16 flex items-center px-4 border-b border-beige/10">
          <motion.div 
            className="flex items-center gap-3"
            animate={{ justifyContent: isCollapsed ? 'center' : 'flex-start' }}
          >
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-air-force-blue to-dark-teal flex items-center justify-center">
              <CreditCard size={20} className="text-beige" />
            </div>
            <AnimatePresence mode="wait">
              {!isCollapsed && (
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.2 }}
                >
                  <h1 className="text-lg font-bold text-beige">PayFlow</h1>
                  <p className="text-xs text-beige/50 -mt-1">Pro</p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Company Selector */}
        <div className="px-3 py-4 border-b border-beige/10">
          <motion.button
            className={`
              w-full flex items-center gap-3 px-3 py-2.5 rounded-lg
              bg-dark-teal/30 hover:bg-dark-teal/50 transition-colors
              ${isCollapsed ? 'justify-center' : ''}
            `}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="w-8 h-8 rounded-lg bg-ash-grey/20 flex items-center justify-center flex-shrink-0">
              <Building2 size={16} className="text-ash-grey" />
            </div>
            {!isCollapsed && (
              <div className="flex-1 text-left overflow-hidden">
                <p className="text-sm font-medium text-beige truncate">Acme Corp</p>
                <p className="text-xs text-beige/50">12 Employees</p>
              </div>
            )}
          </motion.button>
        </div>

        {/* Main Navigation */}
        <nav className="flex-1 px-3 py-4 overflow-y-auto">
          <div className="space-y-1">
            {mainNavItems.map((item) => (
              <NavLink key={item.href} item={item} isCollapsed={isCollapsed} />
            ))}
          </div>
        </nav>

        {/* Bottom Navigation */}
        <div className="px-3 py-4 border-t border-beige/10 space-y-1">
          {bottomNavItems.map((item) => (
            <NavLink key={item.href} item={item} isCollapsed={isCollapsed} />
          ))}
        </div>

        {/* Collapse Toggle */}
        <motion.button
          onClick={toggleCollapse}
          className="absolute -right-3 top-20 w-6 h-6 bg-dark-teal rounded-full 
                     flex items-center justify-center text-beige shadow-lg
                     hover:bg-air-force-blue transition-colors"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          {isCollapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
        </motion.button>
      </motion.aside>
    </SidebarContext.Provider>
  );
}
