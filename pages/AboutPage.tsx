import React from 'react';
import { User } from '../types';
import { Link } from 'react-router-dom';

interface AboutPageProps {
  users: User[];
}

const AboutPage: React.FC<AboutPageProps> = ({ users }) => {
  const author = users[0]; // Display the primary author

  if (!author) return null;

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center">
        <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-5xl">
          About TechSavvy Insights
        </h1>
        <p className="mt-4 text-xl text-gray-600 dark:text-gray-400">
          Exploring technology, finance, and productivity for the modern world.
        </p>
      </div>

      <div className="mt-12 flex flex-col md:flex-row items-center gap-8 md:gap-12 p-8 bg-gray-100 dark:bg-gray-800 rounded-2xl">
        <div className="flex-shrink-0">
          <img
            className="h-40 w-40 rounded-full object-cover ring-4 ring-brand-primary/50"
            src={author.avatarUrl}
            alt={`Portrait of ${author.name}`}
          />
        </div>
        <div className="text-center md:text-left">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
            Meet the Author: {author.name}
          </h2>
          <p className="mt-4 text-lg text-gray-700 dark:text-gray-300">
            {author.bio}
          </p>
          <div className="mt-6 flex justify-center md:justify-start space-x-4">
            <a
              href={author.social.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors duration-200"
            >
              <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
              X (Twitter)
            </a>
            <a
              href={author.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-4 py-2 bg-blue-700 hover:bg-blue-800 text-white rounded-lg transition-colors duration-200"
            >
              <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
              LinkedIn
            </a>
          </div>
        </div>
      </div>

      <div className="mt-16 prose prose-lg dark:prose-invert max-w-none">
        <h2>Our Mission</h2>
        <p>
          TechSavvy Insights was founded on the principle that knowledge in technology, finance, and personal productivity should be accessible to everyone. In a world that's constantly changing, staying ahead of the curve is crucial. We aim to break down complex topics into easy-to-understand articles, tutorials, and guides.
        </p>
        <p>
          Whether you're a student learning to code, a professional navigating the corporate world, or an enthusiast eager to learn about the latest in AI, our goal is to provide you with valuable insights that you can apply to your own life and career.
        </p>
        <blockquote>
          <p>Our commitment is to create high-quality, well-researched content that empowers our readers.</p>
        </blockquote>
        <h2>Join Our Community</h2>
        <p>
          This blog is more than just a collection of articles; it's a community of learners and builders. We encourage you to engage with the content, leave comments, and share your own experiences. If you find our content helpful, consider subscribing to our newsletter to get the latest posts delivered straight to your inbox.
        </p>
        <p>Ready to dive in? <Link to="/posts">Check out our latest posts!</Link></p>
      </div>
    </div>
  );
};

export default AboutPage;