// Localization Configuration for PayFlow Pro
// Default: India, with support for global expansion

export interface CountryConfig {
    code: string;
    name: string;
    currency: {
        code: string;
        symbol: string;
        position: 'before' | 'after';
    };
    dateFormat: string;
    timeFormat: '12h' | '24h';
    timezone: string;
    numberFormat: {
        thousandsSeparator: string;
        decimalSeparator: string;
        grouping: number[]; // e.g., [3] for standard, [3, 2] for Indian
    };
    leaveTypes: LeaveType[];
    holidays: Holiday[];
    workWeek: number[]; // 0 = Sunday, 1 = Monday, etc.
    statutoryCompliance?: string[];
}

export interface LeaveType {
    id: string;
    name: string;
    shortName: string;
    color: string;
    defaultBalance: number;
    carryForward: boolean;
}

export interface Holiday {
    date: string; // YYYY-MM-DD
    name: string;
    type: 'national' | 'regional' | 'optional';
}

// Indian Leave Types
const indianLeaveTypes: LeaveType[] = [
    { id: 'cl', name: 'Casual Leave', shortName: 'CL', color: '#598392', defaultBalance: 12, carryForward: false },
    { id: 'sl', name: 'Sick Leave', shortName: 'SL', color: '#D64550', defaultBalance: 12, carryForward: false },
    { id: 'el', name: 'Earned Leave', shortName: 'EL', color: '#AEC3B0', defaultBalance: 15, carryForward: true },
    { id: 'pl', name: 'Privilege Leave', shortName: 'PL', color: '#124559', defaultBalance: 15, carryForward: true },
    { id: 'co', name: 'Compensatory Off', shortName: 'CO', color: '#F59E0B', defaultBalance: 0, carryForward: false },
    { id: 'lwp', name: 'Leave Without Pay', shortName: 'LWP', color: '#6B7280', defaultBalance: 0, carryForward: false },
    { id: 'ml', name: 'Maternity Leave', shortName: 'ML', color: '#EC4899', defaultBalance: 182, carryForward: false },
    { id: 'ptl', name: 'Paternity Leave', shortName: 'PTL', color: '#3B82F6', defaultBalance: 15, carryForward: false },
];

// Indian Public Holidays 2026
const indianHolidays: Holiday[] = [
    { date: '2026-01-26', name: 'Republic Day', type: 'national' },
    { date: '2026-03-10', name: 'Holi', type: 'national' },
    { date: '2026-04-02', name: 'Good Friday', type: 'national' },
    { date: '2026-04-14', name: 'Dr. Ambedkar Jayanti', type: 'national' },
    { date: '2026-05-01', name: 'May Day', type: 'national' },
    { date: '2026-08-15', name: 'Independence Day', type: 'national' },
    { date: '2026-10-02', name: 'Gandhi Jayanti', type: 'national' },
    { date: '2026-10-20', name: 'Dussehra', type: 'national' },
    { date: '2026-11-09', name: 'Diwali', type: 'national' },
    { date: '2026-11-10', name: 'Diwali Holiday', type: 'national' },
    { date: '2026-12-25', name: 'Christmas', type: 'national' },
];

// Country Configurations
export const countryConfigs: Record<string, CountryConfig> = {
    IN: {
        code: 'IN',
        name: 'India',
        currency: {
            code: 'INR',
            symbol: '₹',
            position: 'before',
        },
        dateFormat: 'DD/MM/YYYY',
        timeFormat: '12h',
        timezone: 'Asia/Kolkata',
        numberFormat: {
            thousandsSeparator: ',',
            decimalSeparator: '.',
            grouping: [3, 2], // Indian: 12,34,567
        },
        leaveTypes: indianLeaveTypes,
        holidays: indianHolidays,
        workWeek: [1, 2, 3, 4, 5], // Monday to Friday
        statutoryCompliance: ['PF', 'ESI', 'PT', 'TDS', 'Gratuity'],
    },
    US: {
        code: 'US',
        name: 'United States',
        currency: {
            code: 'USD',
            symbol: '$',
            position: 'before',
        },
        dateFormat: 'MM/DD/YYYY',
        timeFormat: '12h',
        timezone: 'America/New_York',
        numberFormat: {
            thousandsSeparator: ',',
            decimalSeparator: '.',
            grouping: [3],
        },
        leaveTypes: [
            { id: 'pto', name: 'Paid Time Off', shortName: 'PTO', color: '#598392', defaultBalance: 20, carryForward: true },
            { id: 'sick', name: 'Sick Leave', shortName: 'Sick', color: '#D64550', defaultBalance: 10, carryForward: false },
            { id: 'personal', name: 'Personal Day', shortName: 'Pers', color: '#AEC3B0', defaultBalance: 3, carryForward: false },
        ],
        holidays: [],
        workWeek: [1, 2, 3, 4, 5],
        statutoryCompliance: ['Federal Tax', 'State Tax', 'FICA', '401k'],
    },
};

// Default country
export const DEFAULT_COUNTRY = 'IN';

// Utility functions
export function formatCurrency(amount: number, countryCode: string = DEFAULT_COUNTRY): string {
    const config = countryConfigs[countryCode];
    if (!config) return String(amount);

    const { symbol, position } = config.currency;
    const { thousandsSeparator, decimalSeparator, grouping } = config.numberFormat;

    // Format number with Indian grouping (or other)
    const formatted = formatNumber(amount, grouping, thousandsSeparator, decimalSeparator);

    return position === 'before' ? `${symbol}${formatted}` : `${formatted}${symbol}`;
}

export function formatNumber(
    num: number,
    grouping: number[],
    thousandsSep: string,
    decimalSep: string
): string {
    const [intPart, decPart] = num.toFixed(2).split('.');

    let result = '';
    let remaining = intPart;
    let groupIndex = 0;

    while (remaining.length > 0) {
        const size = grouping[Math.min(groupIndex, grouping.length - 1)];
        const start = Math.max(0, remaining.length - size);
        const group = remaining.slice(start);
        remaining = remaining.slice(0, start);

        if (result) {
            result = group + thousandsSep + result;
        } else {
            result = group;
        }
        groupIndex++;
    }

    return result + decimalSep + decPart;
}

export function formatDate(date: Date, countryCode: string = DEFAULT_COUNTRY): string {
    const config = countryConfigs[countryCode];
    if (!config) return date.toLocaleDateString();

    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();

    switch (config.dateFormat) {
        case 'DD/MM/YYYY':
            return `${day}/${month}/${year}`;
        case 'MM/DD/YYYY':
            return `${month}/${day}/${year}`;
        case 'YYYY-MM-DD':
            return `${year}-${month}-${day}`;
        default:
            return `${day}/${month}/${year}`;
    }
}

export function formatTime(date: Date, countryCode: string = DEFAULT_COUNTRY): string {
    const config = countryConfigs[countryCode];
    const is24h = config?.timeFormat === '24h';

    let hours = date.getHours();
    const minutes = String(date.getMinutes()).padStart(2, '0');

    if (is24h) {
        return `${String(hours).padStart(2, '0')}:${minutes}`;
    }

    const period = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12 || 12;
    return `${hours}:${minutes} ${period}`;
}

export function getLeaveTypes(countryCode: string = DEFAULT_COUNTRY): LeaveType[] {
    return countryConfigs[countryCode]?.leaveTypes || [];
}

export function getHolidays(countryCode: string = DEFAULT_COUNTRY): Holiday[] {
    return countryConfigs[countryCode]?.holidays || [];
}
