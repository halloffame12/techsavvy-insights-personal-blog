import React from 'react';

interface BadgeProps {
    text: string;
}

const Badge: React.FC<BadgeProps> = ({ text }) => {
    const badgeStyles: { [key: string]: string } = {
        'Admin': 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300',
        'Author': 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300',
        'Prolific Author': 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300',
        'default': 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300',
    };

    const style = badgeStyles[text] || badgeStyles.default;

    return (
        <span className={`px-2 py-1 text-xs font-medium rounded-full ${style}`}>
            {text}
        </span>
    );
};

export default Badge;
