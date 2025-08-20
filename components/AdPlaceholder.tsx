
import React from 'react';

interface AdPlaceholderProps {
  type: 'banner' | 'sidebar';
}

const AdPlaceholder: React.FC<AdPlaceholderProps> = ({ type }) => {
  const bannerClasses = "w-full h-24 md:h-32 bg-gray-200 dark:bg-gray-700 flex items-center justify-center rounded-lg";
  const sidebarClasses = "w-full h-64 bg-gray-200 dark:bg-gray-700 flex items-center justify-center rounded-lg";

  return (
    <div className={type === 'banner' ? bannerClasses : sidebarClasses}>
      <div className="text-center">
        <p className="text-gray-500 dark:text-gray-400 font-bold text-lg">Advertisement</p>
        <p className="text-gray-400 dark:text-gray-500 text-sm">Your Ad Here</p>
      </div>
    </div>
  );
};

export default AdPlaceholder;
