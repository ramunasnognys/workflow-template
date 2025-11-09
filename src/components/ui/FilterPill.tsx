import React from 'react';

interface FilterPillProps {
    value: string;
    activeValue: string;
    onClick: (value: string) => void;
    children: React.ReactNode;
    color?: string;
}

export const FilterPill: React.FC<FilterPillProps> = ({ value, activeValue, onClick, children, color }) => {
    const isActive = activeValue === value;
    const bgColor = color && !isActive ? color : (isActive ? 'bg-brand-blue' : 'bg-dark-card');
    const textColor = color && !isActive ? 'text-white' : (isActive ? 'text-white' : 'text-dark-text-secondary');
    const hoverColor = color && !isActive ? '' : 'hover:bg-gray-700';

    return (
        <button
            onClick={() => onClick(value)}
            className={`px-3 py-1 text-sm font-medium rounded-md transition-colors whitespace-nowrap flex items-center gap-2 ${bgColor} ${textColor} ${hoverColor}`}
        >
            {children}
        </button>
    );
};

export default FilterPill;
