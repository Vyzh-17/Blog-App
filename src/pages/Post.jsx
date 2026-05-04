import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { BLOG_POSTS } from '../data/posts';
import { ArrowLeft } from 'lucide-react';
import AuthorBadge from '../components/AuthorBadge';

export default function Post() {
  const { id } = useParams();
  const post = BLOG_POSTS.find(p => p.id === id);

  if (!post) {
    return <div className="not-found">Story not found. Invalid ID.</div>;
  }

  return (
    <article className="post-container">
      <Link to="/" className="back-link">
      
        <ArrowLeft size={18} />
        Back to feed
      </Link>

      <header className="post-header">
        <h1>{post.title}</h1>
        <AuthorBadge 
           name={post.author} 
           avatar={post.authorAvatar} 
           readTime={post.readTime} 
           date={post.date} 
        />
      </header>

      <img src={post.coverImage} alt={post.title} className="post-cover" />

      <div className="post-content">
        {post.content}
      </div>
    </article>
  );
}
