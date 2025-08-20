import React from 'react';
import { useParams, Navigate } from 'react-router-dom';
import PostCard from '../components/PostCard';
import { PostWithAuthor } from '../types';

interface TagPostsPageProps {
  posts: PostWithAuthor[];
}

const TagPostsPage: React.FC<TagPostsPageProps> = ({ posts }) => {
  const { tagName } = useParams<{ tagName: string }>();

  if (!tagName) {
    return <Navigate to="/404" replace />;
  }

  const filteredPosts = posts.filter(post =>
    post.tags.some(tag => tag.toLowerCase() === tagName.toLowerCase())
  );

  return (
    <div>
      <div className="border-b border-gray-200 dark:border-gray-700 pb-5 mb-8">
        <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-5xl">
          Posts tagged: <span className="text-brand-primary">#{tagName}</span>
        </h1>
        <p className="mt-2 max-w-4xl text-lg text-gray-500 dark:text-gray-400">
          Showing all articles with the "{tagName}" tag.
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
          <p className="mt-2 text-gray-500 dark:text-gray-400">There are no posts with the tag "{tagName}".</p>
        </div>
      )}
    </div>
  );
};

export default TagPostsPage;