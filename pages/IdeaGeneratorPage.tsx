
import React, { useState } from 'react';
import { generateBlogIdeas } from '../services/geminiService';
import { GeneratedIdea } from '../types';

const IdeaGeneratorPage: React.FC = () => {
  const [topic, setTopic] = useState('');
  const [ideas, setIdeas] = useState<GeneratedIdea[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateIdeas = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) {
      setError('Please enter a topic.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setIdeas([]);

    try {
      const result = await generateBlogIdeas(topic);
      if (result) {
        setIdeas(result);
      }
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('An unknown error occurred.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const SkeletonCard = () => (
    <div className="p-4 bg-gray-200 dark:bg-gray-700 rounded-lg animate-pulse">
        <div className="h-6 bg-gray-300 dark:bg-gray-600 rounded w-3/4 mb-2"></div>
        <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-full"></div>
        <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-5/6 mt-1"></div>
    </div>
  )

  return (
    <div className="max-w-2xl mx-auto">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-5xl">
          Blog Post Idea Generator
        </h1>
        <p className="mt-4 text-xl text-gray-600 dark:text-gray-400">
          Powered by Gemini AI. Never run out of content ideas again.
        </p>
      </div>

      <form onSubmit={handleGenerateIdeas} className="mb-8">
        <div className="flex flex-col sm:flex-row gap-4">
          <input
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="Enter a topic (e.g., 'React Hooks')"
            className="flex-grow w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-brand-primary focus:border-brand-primary dark:bg-gray-800 dark:text-white"
            disabled={isLoading}
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-brand-primary hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-primary disabled:bg-gray-400 disabled:cursor-not-allowed"
            disabled={isLoading}
          >
            {isLoading ? 'Generating...' : 'Generate Ideas'}
          </button>
        </div>
      </form>

      {error && (
        <div className="p-4 mb-4 text-sm text-red-700 bg-red-100 rounded-lg dark:bg-red-200 dark:text-red-800" role="alert">
          <span className="font-medium">Error:</span> {error}
        </div>
      )}

      <div className="space-y-4">
        {isLoading && Array.from({ length: 5 }).map((_, i) => <SkeletonCard key={i} />)}
        
        {ideas.length > 0 && (
            <div className="space-y-4">
            {ideas.map((idea, index) => (
                <div key={index} className="p-5 bg-white dark:bg-gray-800 rounded-lg shadow-md border border-gray-200 dark:border-gray-700">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{idea.title}</h3>
                <p className="mt-1 text-gray-600 dark:text-gray-400">{idea.description}</p>
                </div>
            ))}
            </div>
        )}
      </div>
    </div>
  );
};

export default IdeaGeneratorPage;
