import React, { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { Post } from '../types';
import { slugify } from '../utils/helpers';
import { useAuth } from '../AuthContext';
import { useToast } from '../ToastContext';

interface CreatePostPageProps {
  setPosts: React.Dispatch<React.SetStateAction<Post[]>>;
}

const CreatePostPage: React.FC<CreatePostPageProps> = ({ setPosts }) => {
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const { addToast } = useToast();

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('Coding');
  const [tags, setTags] = useState('');
  const [coverImage, setCoverImage] = useState('https://picsum.photos/seed/new-post/1200/630');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim() || !currentUser) {
      addToast('Title and Content are required.', 'error');
      return;
    }

    const newPost: Post = {
      id: `post_${Date.now()}`,
      slug: slugify(title),
      title: title.trim(),
      content: content.trim(),
      category: category.trim(),
      tags: tags.split(',').map(tag => tag.trim()).filter(Boolean),
      coverImage: coverImage.trim(),
      authorId: currentUser.id,
      publishedDate: new Date().toISOString().split('T')[0],
      excerpt: content.trim().substring(0, 150) + '...',
      isFeatured: false,
      isSponsored: false,
      likes: 0,
      comments: [],
      status: 'published', // Or 'pending' for moderation flow
      views: 0,
    };
    
    setPosts(prevPosts => [newPost, ...prevPosts]);
    addToast('Post created successfully!', 'success');
    navigate(`/post/${newPost.slug}`);
  };

  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }
  
  const formRowClasses = "mb-6";
  const labelClasses = "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1";
  const inputClasses = "w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-brand-primary focus:border-brand-primary dark:bg-gray-800 dark:text-white";

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-5xl">
          Create a New Post
        </h1>
        <p className="mt-4 text-xl text-gray-600 dark:text-gray-400">
          Share your thoughts and ideas with the world.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="p-8 bg-white dark:bg-gray-800 rounded-lg shadow-md">
        <div className={formRowClasses}>
          <label htmlFor="title" className={labelClasses}>Post Title</label>
          <input
            id="title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className={inputClasses}
            placeholder="e.g., How to Build a React App"
            required
          />
        </div>

        <div className={formRowClasses}>
          <label htmlFor="content" className={labelClasses}>Content</label>
          <textarea
            id="content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className={`${inputClasses} min-h-[250px]`}
            placeholder="Write your post content here. You can use markdown-like syntax such as **bold**."
            required
          />
        </div>

        <div className="grid md:grid-cols-2 gap-6">
            <div className={formRowClasses}>
              <label htmlFor="category" className={labelClasses}>Category</label>
              <input
                id="category"
                type="text"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className={inputClasses}
                placeholder="e.g., Tech or Finance"
                required
              />
            </div>

            <div className={formRowClasses}>
              <label htmlFor="tags" className={labelClasses}>Tags (comma-separated)</label>
              <input
                id="tags"
                type="text"
                value={tags}
                onChange={(e) => setTags(e.target.value)}
                className={inputClasses}
                placeholder="e.g., react, javascript, webdev"
              />
            </div>
        </div>

        <div className={formRowClasses}>
          <label htmlFor="coverImage" className={labelClasses}>Cover Image URL</label>
          <input
            id="coverImage"
            type="url"
            value={coverImage}
            onChange={(e) => setCoverImage(e.target.value)}
            className={inputClasses}
            placeholder="https://example.com/image.jpg"
          />
        </div>

        <div className="flex justify-end pt-4 border-t border-gray-200 dark:border-gray-700">
          <button
            type="submit"
            className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-brand-primary hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-primary disabled:bg-gray-400"
          >
            Publish Post
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreatePostPage;