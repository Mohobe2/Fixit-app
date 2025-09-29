import React from 'react';

interface BadgeProps {
    text: string;
    type: 'success' | 'danger' | 'warning' | 'info' | 'default';
}

const Badge: React.FC<BadgeProps> = ({ text, type }) => {
    const typeClasses = {
        success: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
        danger: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
        warning: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
        info: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
        default: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300',
    };

    return (
        <span className={`px-2 py-1 text-xs font-semibold leading-tight rounded-full ${typeClasses[type]}`}>
            {text}
        </span>
    );
};

export default Badge;
