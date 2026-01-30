'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    ChevronUp,
    ChevronDown,
    ChevronLeft,
    ChevronRight,
    Search,
    MoreHorizontal,
    ArrowUpDown,
} from 'lucide-react';

interface Column<T> {
    key: keyof T | string;
    header: string;
    sortable?: boolean;
    width?: string;
    render?: (item: T) => React.ReactNode;
}

interface DataTableProps<T> {
    data: T[];
    columns: Column<T>[];
    pageSize?: number;
    searchable?: boolean;
    searchPlaceholder?: string;
    onRowClick?: (item: T) => void;
    selectedRows?: T[];
    getRowId?: (item: T) => string;
    actions?: (item: T) => React.ReactNode;
    emptyMessage?: string;
}

export function DataTable<T extends Record<string, any>>({
    data,
    columns,
    pageSize = 10,
    searchable = false,
    searchPlaceholder = 'Search...',
    onRowClick,
    selectedRows = [],
    getRowId = (item) => item.id,
    actions,
    emptyMessage = 'No data available',
}: DataTableProps<T>) {
    const [currentPage, setCurrentPage] = useState(1);
    const [sortKey, setSortKey] = useState<string | null>(null);
    const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');
    const [searchQuery, setSearchQuery] = useState('');

    // Filter and sort data
    const processedData = useMemo(() => {
        let result = [...data];

        // Search filter
        if (searchQuery) {
            const query = searchQuery.toLowerCase();
            result = result.filter((item) =>
                Object.values(item).some((value) =>
                    String(value).toLowerCase().includes(query)
                )
            );
        }

        // Sort
        if (sortKey) {
            result.sort((a, b) => {
                const aVal = a[sortKey];
                const bVal = b[sortKey];
                const comparison = aVal < bVal ? -1 : aVal > bVal ? 1 : 0;
                return sortDirection === 'asc' ? comparison : -comparison;
            });
        }

        return result;
    }, [data, searchQuery, sortKey, sortDirection]);

    // Pagination
    const totalPages = Math.ceil(processedData.length / pageSize);
    const paginatedData = processedData.slice(
        (currentPage - 1) * pageSize,
        currentPage * pageSize
    );

    const handleSort = (key: string) => {
        if (sortKey === key) {
            setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
        } else {
            setSortKey(key);
            setSortDirection('asc');
        }
    };

    const isSelected = (item: T) => selectedRows.some((r) => getRowId(r) === getRowId(item));

    return (
        <div className="bg-surface rounded-xl border border-border overflow-hidden">
            {/* Search Header */}
            {searchable && (
                <div className="p-4 border-b border-border">
                    <div className="relative max-w-xs">
                        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
                        <input
                            type="text"
                            placeholder={searchPlaceholder}
                            value={searchQuery}
                            onChange={(e) => {
                                setSearchQuery(e.target.value);
                                setCurrentPage(1);
                            }}
                            className="w-full h-9 pl-9 pr-4 rounded-lg bg-background border border-border
                         text-sm text-text-primary placeholder:text-text-muted
                         focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20
                         transition-all duration-200"
                        />
                    </div>
                </div>
            )}

            {/* Table */}
            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead>
                        <tr className="bg-background">
                            {columns.map((column) => (
                                <th
                                    key={String(column.key)}
                                    className={`px-4 py-3 text-left text-xs font-semibold text-text-muted uppercase tracking-wider
                              ${column.sortable ? 'cursor-pointer hover:text-text-primary' : ''}
                              ${column.width || ''}`}
                                    onClick={() => column.sortable && handleSort(String(column.key))}
                                >
                                    <div className="flex items-center gap-1.5">
                                        {column.header}
                                        {column.sortable && (
                                            <span className="text-text-muted">
                                                {sortKey === column.key ? (
                                                    sortDirection === 'asc' ? (
                                                        <ChevronUp size={14} />
                                                    ) : (
                                                        <ChevronDown size={14} />
                                                    )
                                                ) : (
                                                    <ArrowUpDown size={14} className="opacity-50" />
                                                )}
                                            </span>
                                        )}
                                    </div>
                                </th>
                            ))}
                            {actions && <th className="w-12"></th>}
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                        <AnimatePresence mode="popLayout">
                            {paginatedData.length > 0 ? (
                                paginatedData.map((item, index) => (
                                    <motion.tr
                                        key={getRowId(item)}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        transition={{ duration: 0.2, delay: index * 0.03 }}
                                        className={`
                      transition-colors duration-150
                      ${onRowClick ? 'cursor-pointer hover:bg-background' : ''}
                      ${isSelected(item) ? 'bg-primary/5' : ''}
                    `}
                                        onClick={() => onRowClick?.(item)}
                                    >
                                        {columns.map((column) => (
                                            <td
                                                key={String(column.key)}
                                                className="px-4 py-3 text-sm text-text-primary"
                                            >
                                                {column.render
                                                    ? column.render(item)
                                                    : String(item[column.key] ?? '')}
                                            </td>
                                        ))}
                                        {actions && (
                                            <td className="px-2 py-3">
                                                {actions(item)}
                                            </td>
                                        )}
                                    </motion.tr>
                                ))
                            ) : (
                                <tr>
                                    <td
                                        colSpan={columns.length + (actions ? 1 : 0)}
                                        className="px-4 py-12 text-center text-text-muted"
                                    >
                                        {emptyMessage}
                                    </td>
                                </tr>
                            )}
                        </AnimatePresence>
                    </tbody>
                </table>
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
                <div className="px-4 py-3 border-t border-border flex items-center justify-between">
                    <p className="text-sm text-text-muted">
                        Showing {(currentPage - 1) * pageSize + 1} to{' '}
                        {Math.min(currentPage * pageSize, processedData.length)} of{' '}
                        {processedData.length} results
                    </p>
                    <div className="flex items-center gap-1">
                        <motion.button
                            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                            disabled={currentPage === 1}
                            className="w-8 h-8 rounded-lg flex items-center justify-center
                         text-text-muted hover:text-text-primary hover:bg-background
                         disabled:opacity-50 disabled:cursor-not-allowed
                         transition-colors duration-150"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <ChevronLeft size={18} />
                        </motion.button>
                        {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                            let pageNum = i + 1;
                            if (totalPages > 5) {
                                if (currentPage > 3) {
                                    pageNum = currentPage - 2 + i;
                                }
                                if (currentPage > totalPages - 3) {
                                    pageNum = totalPages - 4 + i;
                                }
                            }
                            return (
                                <motion.button
                                    key={pageNum}
                                    onClick={() => setCurrentPage(pageNum)}
                                    className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-medium
                              transition-colors duration-150
                              ${currentPage === pageNum
                                            ? 'bg-primary text-beige'
                                            : 'text-text-muted hover:text-text-primary hover:bg-background'
                                        }`}
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    {pageNum}
                                </motion.button>
                            );
                        })}
                        <motion.button
                            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                            disabled={currentPage === totalPages}
                            className="w-8 h-8 rounded-lg flex items-center justify-center
                         text-text-muted hover:text-text-primary hover:bg-background
                         disabled:opacity-50 disabled:cursor-not-allowed
                         transition-colors duration-150"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <ChevronRight size={18} />
                        </motion.button>
                    </div>
                </div>
            )}
        </div>
    );
}
