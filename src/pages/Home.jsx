import React from 'react';
import { BLOG_POSTS } from '../data/posts';
import BlogCard from '../components/BlogCard';
import Sidebar from '../components/Sidebar';

export default function Home() {
  return (
    <div className="home-wrapper">
      <main className="feed-section">
        <h2 className="section-title">Latest Dispatches</h2>
        <div>
          {BLOG_POSTS.map(post => (
             <BlogCard key={post.id} post={post} />
          ))}
        </div>
      </main>

      <Sidebar />
    </div>
  );
}
