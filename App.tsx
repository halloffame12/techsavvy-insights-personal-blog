import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import PostPage from './pages/PostPage';
import CategoryPage from './pages/CategoryPage';
import IdeaGeneratorPage from './pages/IdeaGeneratorPage';
import AllPostsPage from './pages/AllPostsPage';
import AuthorPage from './pages/AuthorPage';
import CreatePostPage from './pages/CreatePostPage';
import EditPostPage from './pages/EditPostPage';
import NotFoundPage from './pages/NotFoundPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import SettingsPage from './pages/SettingsPage';
import AdManagementPage from './pages/AdManagementPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import TagsPage from './pages/TagsPage';
import TagPostsPage from './pages/TagPostsPage';
import BookmarksPage from './pages/BookmarksPage';
import { useDarkMode } from './hooks/useDarkMode';
import { useAuth } from './AuthContext';

const App: React.FC = () => {
  const [isDarkMode, toggleDarkMode] = useDarkMode();
  const { users, posts, setPosts } = useAuth();

  const allCategories = [...new Set(posts.map(post => post.category))];
  const allTags = [...new Set(posts.flatMap(post => post.tags))];

  const publishedPosts = posts.filter(p => p.status === 'published');

  const enrichPostsWithAuthor = (postsToEnrich: typeof posts) => {
    return postsToEnrich.map(post => {
      const author = users.find(u => u.id === post.authorId);
      // Fallback to a default user object if author not found, though this shouldn't happen in a real app
      return { ...post, author: author || users[0] };
    });
  };

  return (
    <div className="flex flex-col min-h-screen font-sans text-gray-800 dark:text-gray-200">
      <Header
        isDarkMode={isDarkMode}
        toggleDarkMode={toggleDarkMode}
        categories={allCategories}
      />
      <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Routes>
          <Route path="/" element={<HomePage posts={enrichPostsWithAuthor(publishedPosts)} users={users} />} />
          <Route path="/posts" element={<AllPostsPage posts={enrichPostsWithAuthor(publishedPosts)} />} />
          <Route path="/post/:slug" element={<PostPage posts={posts} setPosts={setPosts} users={users} />} />
          <Route path="/post/:slug/edit" element={<EditPostPage posts={posts} setPosts={setPosts} users={users} />} />
          <Route path="/category/:categoryName" element={<CategoryPage posts={enrichPostsWithAuthor(publishedPosts)} />} />
          <Route path="/author/:authorSlug" element={<AuthorPage posts={enrichPostsWithAuthor(publishedPosts)} users={users} />} />
          <Route path="/idea-generator" element={<IdeaGeneratorPage />} />
          <Route path="/create" element={<CreatePostPage setPosts={setPosts} />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="/ads" element={<AdManagementPage />} />
          <Route path="/about" element={<AboutPage users={users} />} />
          <Route path="/contact" element={<ContactPage users={users} />} />
          <Route path="/tags" element={<TagsPage tags={allTags} />} />
          <Route path="/tags/:tagName" element={<TagPostsPage posts={enrichPostsWithAuthor(publishedPosts)} />} />
          <Route path="/bookmarks" element={<BookmarksPage posts={enrichPostsWithAuthor(publishedPosts)} />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
};

export default App;