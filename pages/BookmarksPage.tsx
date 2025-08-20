import React from 'react';
import { Navigate, Link } from 'react-router-dom';
import { useAuth } from '../AuthContext';
import { PostWithAuthor } from '../types';
import PostCard from '../components/PostCard';
import { BookmarkIcon } from '../components/icons/BookmarkIcon';

interface BookmarksPageProps {
  posts: PostWithAuthor[];
}

const BookmarksPage: React.FC<BookmarksPageProps> = ({ posts }) => {
  const { currentUser } = useAuth();

  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  const bookmarkedPosts = posts.filter(post => currentUser.bookmarks.includes(post.id));

  return (
    <div className="space-y-8">
      <div className="border-b border-gray-200 dark:border-gray-700 pb-5">
        <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-5xl">
          My Bookmarks
        </h1>
        <p className="mt-2 max-w-4xl text-lg text-gray-500 dark:text-gray-400">
          Articles you've saved for later.
        </p>
      </div>

      {bookmarkedPosts.length > 0 ? (
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {bookmarkedPosts.map(post => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-gray-50 dark:bg-gray-800 rounded-lg">
          <BookmarkIcon filled={false} className="mx-auto h-12 w-12 text-gray-400" />
          <h2 className="mt-4 text-2xl font-semibold text-gray-900 dark:text-white">No bookmarks yet</h2>
          <p className="mt-2 text-gray-500 dark:text-gray-400">
            You haven't saved any posts. Look for the bookmark icon to save articles.
          </p>
           <div className="mt-6">
            <Link
              to="/posts"
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-brand-primary hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-primary"
            >
              Explore Posts
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default BookmarksPage;