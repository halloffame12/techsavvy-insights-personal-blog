
import React from 'react';
import { Link } from 'react-router-dom';

interface TagsPageProps {
  tags: string[];
}

const TagsPage: React.FC<TagsPageProps> = ({ tags }) => {
  // Simple algorithm to vary tag size, can be improved with actual post counts
  const getTagSize = (tag: string) => {
    const sizes = ['text-sm', 'text-base', 'text-lg', 'text-xl', 'text-2xl'];
    return sizes[tag.length % sizes.length];
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-5xl">
          Explore Tags
        </h1>
        <p className="mt-4 text-xl text-gray-600 dark:text-gray-400">
          Find posts by the topics that interest you most.
        </p>
      </div>

      <div className="p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-lg flex flex-wrap justify-center items-center gap-4">
        {tags.sort().map(tag => (
          <Link
            key={tag}
            to={`/tags/${tag}`}
            className={`font-semibold text-gray-600 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 px-4 py-2 rounded-full hover:bg-brand-primary hover:text-white dark:hover:bg-brand-secondary transition-all duration-200 ease-in-out transform hover:scale-110 ${getTagSize(tag)}`}
          >
            # {tag}
          </Link>
        ))}
      </div>
    </div>
  );
};

export default TagsPage;
