import React, { useEffect, useState } from 'react';
import { useParams, Link, Navigate, useNavigate } from 'react-router-dom';
import { Post, Comment, User } from '../types';
import { calculateReadingTime } from '../utils/helpers';
import SocialShareButtons from '../components/SocialShareButtons';
import AdPlaceholder from '../components/AdPlaceholder';
import PostCard from '../components/PostCard';
import { useAuth } from '../AuthContext';
import { useToast } from '../ToastContext';
import { BookmarkIcon } from '../components/icons/BookmarkIcon';
import AuthorLine from '../components/AuthorLine';

interface PostPageProps {
  posts: Post[];
  setPosts: React.Dispatch<React.SetStateAction<Post[]>>;
  users: User[];
}

const PostPage: React.FC<PostPageProps> = ({ posts, setPosts, users }) => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { currentUser, isBookmarked, addBookmark, removeBookmark } = useAuth();
  const { addToast } = useToast();
  
  const post = posts.find(p => p.slug === slug);
  const author = post ? users.find(u => u.id === post.authorId) : null;
  const bookmarked = post ? isBookmarked(post.id) : false;

  useEffect(() => {
    if (post) {
      document.title = `${post.title} | TechSavvy Insights`;
      // Mock view counter
      setPosts(currentPosts => 
        currentPosts.map(p => p.id === post.id ? {...p, views: (p.views || 0) + 1} : p)
      );
      window.scrollTo(0, 0);
    }
    return () => { document.title = 'TechSavvy Insights'; };
     // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [post?.id]);

  if (!post || !author) return <Navigate to="/404" replace />;

  const handleLike = () => {
    setPosts(currentPosts => 
      currentPosts.map(p => p.id === post!.id ? {...p, likes: p.likes + 1} : p)
    );
    addToast('Thanks for the feedback!', 'info');
  };

  const handleAddComment = (commentText: string) => {
    if (!currentUser || !post) return;
    const newComment: Comment = {
      id: `comment_${Date.now()}`,
      authorId: currentUser.id,
      text: commentText,
      date: new Date().toISOString(),
    };
    setPosts(currentPosts => 
      currentPosts.map(p => p.id === post.id ? {...p, comments: [newComment, ...p.comments]} : p)
    );
    addToast('Comment posted successfully!', 'success');
  };
  
  const handleDelete = () => {
    if (window.confirm("Are you sure you want to delete this post?")) {
        setPosts(currentPosts => currentPosts.filter(p => p.id !== post!.id));
        addToast('Post deleted successfully.', 'success');
        navigate('/posts');
    }
  }

  const handleBookmarkToggle = () => {
      if (!currentUser || !post) {
          addToast('Please log in to bookmark posts.', 'error');
          return;
      }
      if (bookmarked) {
          removeBookmark(post.id);
      } else {
          addBookmark(post.id);
      }
  }

  const readingTime = calculateReadingTime(post.content);
  const relatedPosts = posts
    .filter(p => p.category === post.category && p.id !== post.id && p.status === 'published')
    .map(p => ({...p, author: users.find(u => u.id === p.authorId)!}))
    .slice(0, 2);
  const isAuthor = currentUser && currentUser.id === post.authorId;

  const renderContent = (content: string) => content.split('\n\n').map((paragraph, index) => {
    const bolded = paragraph.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    if (bolded.trim().startsWith('* ')) {
      return <li key={index} className="list-disc ml-5" dangerouslySetInnerHTML={{ __html: bolded.substring(2) }}></li>;
    }
    return <p key={index} dangerouslySetInnerHTML={{ __html: bolded }}></p>;
  });

  return (
    <div className="max-w-4xl mx-auto">
      <article>
        <header className="mb-8">
          <Link to={`/category/${post.category}`} className="text-base font-semibold text-brand-primary dark:text-brand-secondary hover:underline">{post.category}</Link>
          <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-5xl">{post.title}</h1>
          <div className="mt-6 flex items-center justify-between">
              <AuthorLine author={author} date={post.publishedDate} readingTime={readingTime} large={true} />
            {isAuthor && (
                <div className="flex gap-2">
                    <Link to={`/post/${post.slug}/edit`} className="px-3 py-1 text-sm font-medium rounded-md bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600">Edit</Link>
                    <button onClick={handleDelete} className="px-3 py-1 text-sm font-medium rounded-md bg-red-600 text-white hover:bg-red-700">Delete</button>
                </div>
            )}
          </div>
        </header>
        
        <img className="w-full rounded-2xl shadow-lg mb-8" src={post.coverImage} alt={post.title} />

        <div className="prose prose-lg dark:prose-invert max-w-none">
          {renderContent(post.content)}
        </div>

        <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700 flex flex-wrap gap-4 justify-between items-center">
            <div className="flex items-center flex-wrap gap-2">
                <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Tags:</span>
                {post.tags.map(tag => (
                    <Link to={`/tags/${tag}`} key={tag} className="bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 px-2 py-1 rounded-full text-xs font-medium hover:bg-gray-300 dark:hover:bg-gray-600">
                        {tag}
                    </Link>
                ))}
            </div>
            <SocialShareButtons url={window.location.href} title={post.title} />
        </div>
         <div className="mt-8 flex items-center space-x-4">
            <button onClick={handleLike} className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-brand-primary dark:hover:text-brand-secondary transition-colors duration-200 p-2 rounded-full bg-gray-100 dark:bg-gray-800">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
                <span className="font-semibold">{post.likes}</span>
            </button>
            <button onClick={handleBookmarkToggle} className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-brand-primary dark:hover:text-brand-secondary transition-colors duration-200 p-2 rounded-md bg-gray-100 dark:bg-gray-800">
                <BookmarkIcon filled={bookmarked} className="h-5 w-5" />
                <span className="text-sm font-semibold">{bookmarked ? 'Saved' : 'Save for Later'}</span>
            </button>
        </div>
      </article>

      <div className="mt-12 p-6 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center space-x-4">
        <Link to={`/author/${author.slug}`}><img className="h-20 w-20 rounded-full" src={author.avatarUrl} alt={author.name} /></Link>
        <div>
          <h4 className="text-lg font-bold text-gray-900 dark:text-white">
            <Link to={`/author/${author.slug}`} className="hover:underline">About {author.name}</Link>
          </h4>
          <p className="mt-1 text-gray-600 dark:text-gray-400">{author.bio}</p>
        </div>
      </div>
      
      <div className="my-12"><AdPlaceholder type="banner" /></div>
      
      {relatedPosts.length > 0 && (
          <div className="mt-12">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Related Posts</h3>
              <div className="grid md:grid-cols-2 gap-8">{relatedPosts.map(p => <PostCard key={p.id} post={p} />)}</div>
          </div>
      )}
      
      <CommentsSection comments={post.comments} onAddComment={handleAddComment} users={users} />
    </div>
  );
};

interface CommentsSectionProps {
    comments: Comment[];
    onAddComment: (text: string) => void;
    users: User[];
}

const CommentsSection: React.FC<CommentsSectionProps> = ({ comments, onAddComment, users }) => {
    const { currentUser } = useAuth();
    const [commentText, setCommentText] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if(commentText.trim()){
            onAddComment(commentText);
            setCommentText('');
        }
    }

    return (
      <div className="mt-12">
        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Comments ({comments.length})</h3>
        <div className="space-y-6">
            {currentUser && (
                <form onSubmit={handleSubmit} className="flex items-start space-x-4">
                    <img src={currentUser.avatarUrl} alt="Your avatar" className="h-10 w-10 rounded-full" />
                    <div className="flex-1">
                        <textarea value={commentText} onChange={e => setCommentText(e.target.value)} placeholder="Add a comment..." required className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-brand-primary focus:border-brand-primary dark:bg-gray-800"></textarea>
                        <button type="submit" className="mt-2 px-4 py-2 bg-brand-primary text-white font-semibold rounded-md hover:bg-teal-700">Post Comment</button>
                    </div>
                </form>
            )}
            {comments.slice().reverse().map(comment => {
                const author = users.find(u => u.id === comment.authorId);
                if (!author) return null; // Should not happen
                return (
                    <div key={comment.id} className="flex items-start space-x-4">
                        <Link to={`/author/${author.slug}`}><img src={author.avatarUrl} alt={author.name} className="h-10 w-10 rounded-full"/></Link>
                        <div className="flex-1">
                        <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-3">
                            <p className="font-semibold text-gray-900 dark:text-white"><Link to={`/author/${author.slug}`}>{author.name}</Link></p>
                            <p className="text-gray-700 dark:text-gray-300">{comment.text}</p>
                        </div>
                            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{new Date(comment.date).toLocaleString()}</p>
                        </div>
                    </div>
                )
            })}
            {comments.length === 0 && <p className="text-gray-500 dark:text-gray-400">No comments yet. Be the first to comment!</p>}
        </div>
      </div>
    );
}

export default PostPage;