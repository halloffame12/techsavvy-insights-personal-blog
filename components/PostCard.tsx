import React from 'react';
import { Link } from 'react-router-dom';
import { PostWithAuthor } from '../types';
import { calculateReadingTime } from '../utils/helpers';
import { useAuth } from '../AuthContext';
import { BookmarkIcon } from './icons/BookmarkIcon';
import AuthorLine from './AuthorLine';

interface PostCardProps {
  post: PostWithAuthor;
}

const PostCard: React.FC<PostCardProps> = ({ post }) => {
  const readingTime = calculateReadingTime(post.content);
  const { currentUser, isBookmarked, addBookmark, removeBookmark } = useAuth();
  
  const bookmarked = currentUser ? isBookmarked(post.id) : false;

  const handleBookmarkClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!currentUser) return; // Or prompt to login
    
    if (bookmarked) {
      removeBookmark(post.id);
    } else {
      addBookmark(post.id);
    }
  };

  return (
    <article className="group relative flex flex-col rounded-lg shadow-lg overflow-hidden bg-white dark:bg-gray-800 transition-transform duration-300 hover:-translate-y-1">
      {currentUser && (
         <button onClick={handleBookmarkClick} className="absolute top-2 right-2 z-10 p-2 bg-black/50 rounded-full text-white hover:bg-black/75 transition-colors" aria-label={bookmarked ? 'Remove bookmark' : 'Add bookmark'}>
            <BookmarkIcon filled={bookmarked} />
         </button>
      )}
      <Link to={`/post/${post.slug}`} className="flex-shrink-0">
        <img className="h-48 w-full object-cover" src={post.coverImage} alt={post.title} loading="lazy" />
      </Link>
      <div className="flex-1 p-6 flex flex-col justify-between">
        <div className="flex-1">
          <div className="flex justify-between items-center">
            <p className="text-sm font-medium text-brand-primary dark:text-brand-secondary">
              <Link to={`/category/${post.category}`} className="hover:underline">
                {post.category}
              </Link>
            </p>
            {post.isSponsored && <span className="text-xs font-semibold uppercase tracking-wide bg-yellow-400 text-yellow-900 px-2 py-1 rounded-full">Sponsored</span>}
          </div>
          <Link to={`/post/${post.slug}`} className="block mt-2">
            <p className="text-xl font-semibold text-gray-900 dark:text-white group-hover:text-brand-primary dark:group-hover:text-brand-secondary">{post.title}</p>
            <p className="mt-3 text-base text-gray-500 dark:text-gray-400">{post.excerpt}</p>
          </Link>
        </div>
        <div className="mt-6 flex items-center">
            <AuthorLine author={post.author} date={post.publishedDate} readingTime={readingTime} />
        </div>
      </div>
    </article>
  );
};

export default PostCard;