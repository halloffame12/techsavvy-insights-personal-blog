import React from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { PostWithAuthor, User } from '../types';
import PostCard from '../components/PostCard';
import Badge from '../components/Badge';

interface AuthorPageProps {
  posts: PostWithAuthor[];
  users: User[];
}

const AuthorPage: React.FC<AuthorPageProps> = ({ posts, users }) => {
  const { authorSlug } = useParams<{ authorSlug: string }>();
  
  const author = users.find(u => u.slug === authorSlug);
  
  if (!author) {
    return <Navigate to="/404" replace />;
  }

  const authorPosts = posts.filter(p => p.authorId === author.id);

  // Dynamic badge calculation
  const authorBadges = [...author.badges];
  if(authorPosts.length > 4 && !authorBadges.includes('Prolific Author')) {
      authorBadges.push('Prolific Author');
  }

  return (
    <div className="space-y-12">
      {/* Author Header */}
      <div className="p-8 bg-gray-100 dark:bg-gray-800 rounded-2xl">
        <div className="flex flex-col sm:flex-row items-center gap-6">
          <img
            className="h-24 w-24 sm:h-32 sm:w-32 rounded-full ring-4 ring-white dark:ring-gray-900 object-cover"
            src={author.avatarUrl}
            alt={`Avatar of ${author.name}`}
          />
          <div className="text-center sm:text-left">
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white">{author.name}</h1>
            <div className="mt-2 flex flex-wrap justify-center sm:justify-start gap-2">
                {authorBadges.map(badge => <Badge key={badge} text={badge} />)}
            </div>
            <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">{author.bio}</p>
            <div className="mt-4 flex justify-center sm:justify-start space-x-4">
              <a href={author.social.twitter} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-brand-primary dark:hover:text-brand-secondary">
                <span className="sr-only">Twitter</span>
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.71v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" /></svg>
              </a>
              <a href={author.social.linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-brand-primary dark:hover:text-brand-secondary">
                <span className="sr-only">LinkedIn</span>
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" clipRule="evenodd"/></svg>
              </a>
            </div>
          </div>
        </div>
      </div>
      
      {/* Posts by Author */}
      <div>
        <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl mb-6">
          Posts by {author.name}
        </h2>
        {authorPosts.length > 0 ? (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {authorPosts.map(post => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <p className="text-gray-500 dark:text-gray-400">This author hasn't published any posts yet.</p>
        )}
      </div>
    </div>
  );
};

export default AuthorPage;