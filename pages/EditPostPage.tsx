import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Navigate } from 'react-router-dom';
import { Post, User } from '../types';
import { slugify } from '../utils/helpers';
import { useAuth } from '../AuthContext';
import { useToast } from '../ToastContext';

interface EditPostPageProps {
  posts: Post[];
  setPosts: React.Dispatch<React.SetStateAction<Post[]>>;
  users: User[];
}

const EditPostPage: React.FC<EditPostPageProps> = ({ posts, setPosts }) => {
  const { currentUser } = useAuth();
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { addToast } = useToast();

  const [postToEdit, setPostToEdit] = useState<Post | null | undefined>(null);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('');
  const [tags, setTags] = useState('');
  const [coverImage, setCoverImage] = useState('');
  
  useEffect(() => {
    const foundPost = posts.find(p => p.slug === slug);
    setPostToEdit(foundPost);
    if (foundPost) {
        setTitle(foundPost.title);
        setContent(foundPost.content);
        setCategory(foundPost.category);
        setTags(foundPost.tags.join(', '));
        setCoverImage(foundPost.coverImage);
    }
  }, [slug, posts]);
  
  if (postToEdit === undefined) {
    return <Navigate to="/404" replace />;
  }
  
  // This check ensures that only the author of the post can see the edit page.
  if (!currentUser || (postToEdit && currentUser.id !== postToEdit.authorId)) {
    addToast('You are not authorized to edit this post.', 'error');
    return <Navigate to="/login" replace />;
  }
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim() || !postToEdit) return;

    const updatedPost: Post = {
      ...postToEdit,
      title: title.trim(),
      slug: slugify(title.trim()), // Re-slugify in case title changes
      content: content.trim(),
      category: category.trim(),
      tags: tags.split(',').map(tag => tag.trim()).filter(Boolean),
      coverImage: coverImage.trim(),
      excerpt: content.trim().substring(0, 150) + '...',
    };
    
    setPosts(currentPosts => currentPosts.map(p => p.id === updatedPost.id ? updatedPost : p));
    addToast('Post updated successfully!', 'success');
    navigate(`/post/${updatedPost.slug}`);
  };
  
  const formRowClasses = "mb-6";
  const labelClasses = "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1";
  const inputClasses = "w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-brand-primary focus:border-brand-primary dark:bg-gray-800 dark:text-white";

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-5xl">
          Edit Post
        </h1>
      </div>

      <form onSubmit={handleSubmit} className="p-8 bg-white dark:bg-gray-800 rounded-lg shadow-md">
        <div className={formRowClasses}>
          <label htmlFor="title" className={labelClasses}>Post Title</label>
          <input id="title" type="text" value={title} onChange={(e) => setTitle(e.target.value)} className={inputClasses} required />
        </div>

        <div className={formRowClasses}>
          <label htmlFor="content" className={labelClasses}>Content</label>
          <textarea id="content" value={content} onChange={(e) => setContent(e.target.value)} className={`${inputClasses} min-h-[250px]`} required />
        </div>

        <div className="grid md:grid-cols-2 gap-6">
            <div className={formRowClasses}>
              <label htmlFor="category" className={labelClasses}>Category</label>
              <input id="category" type="text" value={category} onChange={(e) => setCategory(e.target.value)} className={inputClasses} required />
            </div>

            <div className={formRowClasses}>
              <label htmlFor="tags" className={labelClasses}>Tags (comma-separated)</label>
              <input id="tags" type="text" value={tags} onChange={(e) => setTags(e.target.value)} className={inputClasses} />
            </div>
        </div>

        <div className={formRowClasses}>
          <label htmlFor="coverImage" className={labelClasses}>Cover Image URL</label>
          <input id="coverImage" type="url" value={coverImage} onChange={(e) => setCoverImage(e.target.value)} className={inputClasses}/>
        </div>

        <div className="flex justify-end pt-4 border-t border-gray-200 dark:border-gray-700">
          <button
            type="submit"
            className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-brand-primary hover:bg-teal-700"
          >
            Update Post
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditPostPage;