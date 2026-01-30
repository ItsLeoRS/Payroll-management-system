'use client';

import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import {
    CountryConfig,
    countryConfigs,
    DEFAULT_COUNTRY,
    formatCurrency as formatCurrencyUtil,
    formatDate as formatDateUtil,
    formatTime as formatTimeUtil,
    getLeaveTypes,
    getHolidays,
} from '@/lib/localization';

interface LocaleContextType {
    country: string;
    config: CountryConfig;
    setCountry: (code: string) => void;
    formatCurrency: (amount: number) => string;
    formatDate: (date: Date) => string;
    formatTime: (date: Date) => string;
    leaveTypes: ReturnType<typeof getLeaveTypes>;
    holidays: ReturnType<typeof getHolidays>;
    availableCountries: { code: string; name: string }[];
}

const LocaleContext = createContext<LocaleContextType | undefined>(undefined);

export function LocaleProvider({ children }: { children: ReactNode }) {
    const [country, setCountryState] = useState(DEFAULT_COUNTRY);
    const config = countryConfigs[country] || countryConfigs[DEFAULT_COUNTRY];

    const setCountry = useCallback((code: string) => {
        if (countryConfigs[code]) {
            setCountryState(code);
            // Persist to localStorage
            if (typeof window !== 'undefined') {
                localStorage.setItem('payflow-country', code);
            }
        }
    }, []);

    const formatCurrency = useCallback((amount: number) => {
        return formatCurrencyUtil(amount, country);
    }, [country]);

    const formatDate = useCallback((date: Date) => {
        return formatDateUtil(date, country);
    }, [country]);

    const formatTime = useCallback((date: Date) => {
        return formatTimeUtil(date, country);
    }, [country]);

    const availableCountries = Object.values(countryConfigs).map((c) => ({
        code: c.code,
        name: c.name,
    }));

    const value: LocaleContextType = {
        country,
        config,
        setCountry,
        formatCurrency,
        formatDate,
        formatTime,
        leaveTypes: getLeaveTypes(country),
        holidays: getHolidays(country),
        availableCountries,
    };

    return (
        <LocaleContext.Provider value={value}>
            {children}
        </LocaleContext.Provider>
    );
}

export function useLocale(): LocaleContextType {
    const context = useContext(LocaleContext);
    if (!context) {
        throw new Error('useLocale must be used within a LocaleProvider');
    }
    return context;
}
