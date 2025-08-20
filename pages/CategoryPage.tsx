import React from 'react';
import { useParams, Navigate } from 'react-router-dom';
import PostCard from '../components/PostCard';
import { PostWithAuthor } from '../types';

interface CategoryPageProps {
  posts: PostWithAuthor[];
}

const CategoryPage: React.FC<CategoryPageProps> = ({ posts }) => {
  const { categoryName } = useParams<{ categoryName: string }>();

  if (!categoryName) {
    return <Navigate to="/404" replace />;
  }

  const normalizedCategoryName = categoryName.toLowerCase();
  const filteredPosts = posts.filter(
    post => post.category.toLowerCase() === normalizedCategoryName
  );

  const allCategories = [...new Set(posts.map(post => post.category.toLowerCase()))];
  if (!allCategories.includes(normalizedCategoryName)) {
    return <Navigate to="/404" replace />;
  }

  // Capitalize first letter for display
  const displayCategoryName = categoryName.charAt(0).toUpperCase() + categoryName.slice(1);

  return (
    <div>
      <div className="border-b border-gray-200 dark:border-gray-700 pb-5 mb-8">
        <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-5xl">
          Category: {displayCategoryName}
        </h1>
        <p className="mt-2 max-w-4xl text-lg text-gray-500 dark:text-gray-400">
          Showing all posts filed under the "{displayCategoryName}" category.
        </p>
      </div>

      {filteredPosts.length > 0 ? (
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filteredPosts.map(post => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">No posts found</h2>
          <p className="mt-2 text-gray-500 dark:text-gray-400">There are currently no posts in the "{displayCategoryName}" category.</p>
        </div>
      )}
    </div>
  );
};

export default CategoryPage;