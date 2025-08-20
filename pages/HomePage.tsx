import React from 'react';
import { Link } from 'react-router-dom';
import PostCard from '../components/PostCard';
import NewsletterSignup from '../components/NewsletterSignup';
import Advertisement from '../components/Advertisement';
import { PostWithAuthor, User } from '../types';

interface HomePageProps {
  posts: PostWithAuthor[];
  users: User[];
}

const HomePage: React.FC<HomePageProps> = ({ posts, users }) => {
  const featuredPost = posts.find(p => p.isFeatured) || (posts.length > 0 ? posts[0] : null);
  const recentPosts = posts.filter(p => p.id !== featuredPost?.id).slice(0, 6);

  return (
    <div className="space-y-16">
      {/* Featured Post Section */}
      {featuredPost && (
        <section>
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl mb-6">Featured Post</h2>
          <article className="relative w-full h-[400px] rounded-2xl overflow-hidden group">
            <img src={featuredPost.coverImage} alt={featuredPost.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
            <div className="absolute bottom-0 left-0 p-6 md:p-10">
              <Link to={`/category/${featuredPost.category}`} className="text-sm font-medium text-brand-secondary hover:underline">{featuredPost.category}</Link>
              <Link to={`/post/${featuredPost.slug}`}>
                <h3 className="mt-2 text-2xl md:text-3xl font-bold text-white hover:text-gray-200">
                  {featuredPost.title}
                </h3>
              </Link>
              <p className="mt-2 text-base text-gray-300 max-w-2xl">{featuredPost.excerpt}</p>
            </div>
          </article>
        </section>
      )}

      {/* Advertisement */}
      <section>
        <Advertisement type="banner" />
      </section>

      {/* Recent Posts Section */}
      {recentPosts.length > 0 && (
        <section>
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl mb-6">Recent Posts</h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {recentPosts.map(post => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        </section>
      )}

      {/* Newsletter Signup */}
      <section>
        <NewsletterSignup />
      </section>
    </div>
  );
};

export default HomePage;