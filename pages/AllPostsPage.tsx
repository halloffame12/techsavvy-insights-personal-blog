import React, { useState, useMemo } from 'react';
import { PostWithAuthor } from '../types';
import PostCard from '../components/PostCard';
import Pagination from '../components/Pagination';

interface AllPostsPageProps {
  posts: PostWithAuthor[];
}

const POSTS_PER_PAGE = 9;

const AllPostsPage: React.FC<AllPostsPageProps> = ({ posts }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  const filteredPosts = useMemo(() => {
    const sortedPosts = [...posts].sort((a, b) => new Date(b.publishedDate).getTime() - new Date(a.publishedDate).getTime());
    if (!searchTerm) {
      return sortedPosts;
    }
    const lowercasedTerm = searchTerm.toLowerCase();
    return sortedPosts.filter(post =>
      post.title.toLowerCase().includes(lowercasedTerm) ||
      post.excerpt.toLowerCase().includes(lowercasedTerm) ||
      post.category.toLowerCase().includes(lowercasedTerm) ||
      post.tags.some(tag => tag.toLowerCase().includes(lowercasedTerm))
    );
  }, [posts, searchTerm]);

  // Pagination logic
  const indexOfLastPost = currentPage * POSTS_PER_PAGE;
  const indexOfFirstPost = indexOfLastPost - POSTS_PER_PAGE;
  const currentPosts = filteredPosts.slice(indexOfFirstPost, indexOfLastPost);

  const paginate = (pageNumber: number) => setCurrentPage(pageNumber);
  
  // Reset to page 1 when search term changes
  React.useEffect(() => {
      setCurrentPage(1);
  }, [searchTerm]);

  return (
    <div className="space-y-8">
      <div className="border-b border-gray-200 dark:border-gray-700 pb-5">
        <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-5xl">
          All Posts
        </h1>
        <p className="mt-2 max-w-4xl text-lg text-gray-500 dark:text-gray-400">
          Browse through all of our articles or use the search to find something specific.
        </p>
      </div>

      <div>
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search articles by title, tag, or category..."
          className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-brand-primary focus:border-brand-primary dark:bg-gray-800 dark:text-white"
          aria-label="Search articles"
        />
      </div>

      {currentPosts.length > 0 ? (
        <>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {currentPosts.map(post => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
          <Pagination 
            postsPerPage={POSTS_PER_PAGE}
            totalPosts={filteredPosts.length}
            paginate={paginate}
            currentPage={currentPage}
          />
        </>
      ) : (
        <div className="text-center py-16">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">No posts found</h2>
          <p className="mt-2 text-gray-500 dark:text-gray-400">
            {searchTerm ? `Your search for "${searchTerm}" did not match any posts.` : 'There are no posts to display.'}
          </p>
        </div>
      )}
    </div>
  );
};

export default AllPostsPage;