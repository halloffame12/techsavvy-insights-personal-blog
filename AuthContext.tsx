import React, { createContext, useState, useContext, useEffect, ReactNode } from 'react';
import { User, Post } from './types';
import { initialUsers } from './data/posts';
import { initialPosts } from './data/posts';
import { useToast } from './ToastContext';
import { slugify } from './utils/helpers';

interface AuthContextType {
  currentUser: User | null;
  users: User[];
  posts: Post[];
  setPosts: React.Dispatch<React.SetStateAction<Post[]>>;
  login: (name: string, password: string) => boolean;
  logout: () => void;
  register: (userData: Omit<User, 'id' | 'slug' | 'bookmarks' | 'role' | 'badges'>) => boolean;
  updateUserProfile: (updatedData: Partial<User>) => void;
  isBookmarked: (postId: string) => boolean;
  addBookmark: (postId: string) => void;
  removeBookmark: (postId: string) => void;
  resetToDefaults: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

// Helper functions to interact with localStorage
const getFromStorage = <T,>(key: string, defaultValue: T): T => {
  try {
    const item = window.localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (error) {
    console.error(`Error reading from localStorage key “${key}”:`, error);
    return defaultValue;
  }
};

const setInStorage = <T,>(key: string, value: T) => {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(`Error writing to localStorage key “${key}”:`, error);
  }
};


export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { addToast } = useToast();

  const [users, setUsers] = useState<User[]>(() => getFromStorage('techsavvy-users', initialUsers));
  const [posts, setPosts] = useState<Post[]>(() => getFromStorage('techsavvy-posts', initialPosts));
  const [currentUser, setCurrentUser] = useState<User | null>(() => getFromStorage('techsavvy-currentUser', null));

  // Auto-reset data when needed (e.g., after code updates)
  useEffect(() => {
    // Only reset if there's no valid user data or if we're in development mode
    const hasValidUserData = localStorage.getItem('techsavvy-users') &&
      localStorage.getItem('techsavvy-posts');

    // Check if the stored data is valid JSON
    let shouldReset = false;
    try {
      const storedUsers = localStorage.getItem('techsavvy-users');
      if (storedUsers) {
        const parsedUsers = JSON.parse(storedUsers);
        shouldReset = !Array.isArray(parsedUsers) || parsedUsers.length === 0;
      } else {
        shouldReset = true;
      }
    } catch (error) {
      shouldReset = true;
    }

    if (shouldReset) {
      // Only clear and reset if data is invalid
      localStorage.clear();
      setUsers(initialUsers);
      setPosts(initialPosts);
      setCurrentUser(null);
    }
  }, []);

  useEffect(() => setInStorage('techsavvy-users', users), [users]);
  useEffect(() => setInStorage('techsavvy-posts', posts), [posts]);
  useEffect(() => setInStorage('techsavvy-currentUser', currentUser), [currentUser]);

  const login = (name: string, password: string): boolean => {
    const user = users.find(u => u.name.toLowerCase() === name.toLowerCase() && u.password === password);
    if (user) {
      setCurrentUser(user);
      addToast('Successfully logged in!', 'success');
      return true;
    }
    return false;
  };

  const logout = () => {
    setCurrentUser(null);
    addToast('You have been logged out.', 'info');
  };

  const register = (userData: Omit<User, 'id' | 'slug' | 'bookmarks' | 'role' | 'badges'>) => {
    if (users.some(u => u.name.toLowerCase() === userData.name.toLowerCase())) {
      addToast('Username is already taken.', 'error');
      return false;
    }
    const newUser: User = {
      ...userData,
      id: `user_${Date.now()}`,
      slug: slugify(userData.name),
      bookmarks: [],
      role: 'author',
      badges: ['Author']
    };

    // Update users array
    const updatedUsers = [...users, newUser];
    setUsers(updatedUsers);

    // Set current user
    setCurrentUser(newUser);

    // Ensure data is saved to localStorage immediately
    setInStorage('techsavvy-users', updatedUsers);
    setInStorage('techsavvy-currentUser', newUser);

    addToast('Account created successfully!', 'success');
    return true;
  }

  const updateUserProfile = (updatedData: Partial<User>) => {
    if (!currentUser) return;
    const updatedUser = { ...currentUser, ...updatedData, slug: updatedData.name ? slugify(updatedData.name) : currentUser.slug };

    setUsers(prevUsers => prevUsers.map(u => u.id === currentUser.id ? updatedUser : u));
    setCurrentUser(updatedUser);
    addToast('Profile updated successfully!', 'success');
  }

  const isBookmarked = (postId: string): boolean => {
    return currentUser?.bookmarks?.includes(postId) ?? false;
  };

  const addBookmark = (postId: string) => {
    if (currentUser && !isBookmarked(postId)) {
      const updatedUser = { ...currentUser, bookmarks: [...currentUser.bookmarks, postId] };
      setCurrentUser(updatedUser);
      setUsers(prev => prev.map(u => u.id === updatedUser.id ? updatedUser : u))
      addToast('Post bookmarked!', 'success');
    }
  };

  const removeBookmark = (postId: string) => {
    if (currentUser && isBookmarked(postId)) {
      const updatedUser = { ...currentUser, bookmarks: currentUser.bookmarks.filter(id => id !== postId) };
      setCurrentUser(updatedUser);
      setUsers(prev => prev.map(u => u.id === updatedUser.id ? updatedUser : u))
      addToast('Bookmark removed.', 'info');
    }
  };

  const resetToDefaults = () => {
    setUsers(initialUsers);
    setPosts(initialPosts);
    setCurrentUser(null);
    localStorage.clear();
    addToast('Data reset to defaults. Please login with sumit/Sumit@2024', 'info');
  };

  const value = { currentUser, users, posts, setPosts, login, logout, register, updateUserProfile, isBookmarked, addBookmark, removeBookmark, resetToDefaults };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === null) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};