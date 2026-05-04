import React from 'react';

export default function AuthorBadge({ name, avatar, readTime, date }) {
  return (
    <div className="author-badge">
      <img src={avatar} alt={name} />
      <div className="author-details">
        <span className="name">{name}</span>
        <span className="meta">{readTime} · {date}</span>
      </div>
    </div>
  );
}
