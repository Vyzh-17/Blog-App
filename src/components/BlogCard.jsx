import React from 'react';
import { Link } from 'react-router-dom';

export default function BlogCard({ post }) {
  return (
    <article className="blog-card">
      <div className="card-content">
        <div className="card-meta">
          <img src={post.authorAvatar} alt={post.author} />
          <span className="author-name">{post.author}</span>
          <span>·</span>
          <span>{post.date}</span>
        </div>
        
        <Link to={`/post/${post.id}`} className="card-title">
          {post.title}
        </Link>
        
        <p className="card-excerpt">{post.excerpt}</p>
        
        <div className="card-footer-stats">
          <span className="card-category">{post.category}</span>
          <span>{post.readTime}</span>
        </div>
      </div>

      <Link to={`/post/${post.id}`} className="card-thumbnail">
        <img src={post.coverImage} alt={post.title} />
      </Link>
    </article>
  );
}
