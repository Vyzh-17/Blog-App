import React from 'react';

export default function CategoryTags({ tags }) {
  return (
    <div className="tag-list">
      {tags.map((tag, i) => (
        <span key={i} className="tag-item">
          {tag}
        </span>
      ))}
    </div>
  );
}
