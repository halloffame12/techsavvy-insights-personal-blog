
import React from 'react';

interface SocialShareButtonsProps {
  url: string;
  title: string;
}

const SocialShareButtons: React.FC<SocialShareButtonsProps> = ({ url, title }) => {
  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  const platforms = [
    { name: 'Twitter', url: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`, color: 'bg-[#1DA1F2] hover:bg-[#0c85d0]' },
    { name: 'LinkedIn', url: `https://www.linkedin.com/shareArticle?mini=true&url=${encodedUrl}&title=${encodedTitle}`, color: 'bg-[#0A66C2] hover:bg-[#0854a0]' },
    { name: 'Facebook', url: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`, color: 'bg-[#1877F2] hover:bg-[#125dbf]' },
    { name: 'Reddit', url: `https://www.reddit.com/submit?url=${encodedUrl}&title=${encodedTitle}`, color: 'bg-[#FF4500] hover:bg-[#cc3700]' },
  ];

  return (
    <div className="flex items-center space-x-2">
      <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Share:</span>
      {platforms.map(platform => (
        <a
          key={platform.name}
          href={platform.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`px-3 py-1 text-white text-sm font-semibold rounded-full transition-colors duration-200 ${platform.color}`}
          aria-label={`Share on ${platform.name}`}
        >
          {platform.name}
        </a>
      ))}
    </div>
  );
};

export default SocialShareButtons;
