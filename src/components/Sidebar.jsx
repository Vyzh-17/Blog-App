import React from 'react';
import CategoryTags from './CategoryTags';

export default function Sidebar() {
  const topics = [
    "Technology", "Engineering", "Design", 
    "React.js", "Architecture", "Performance"
  ];

  return (
    <aside className="sidebar-container">
      <div className="sidebar-block">
        <h3>About DevLog</h3>
        <p>A minimalist space for high-fidelity engineering articles on React, styling paradigms, and cutting-edge web methodologies. We believe reading should be distraction-free.</p>
      </div>

      <div className="sidebar-block">
        <h3>Recommended Topics</h3>
        <CategoryTags tags={topics} /> 
      </div>
    </aside>
  );
}
