import React from 'react';
import BlogCard from './BlogCard';

const RelatedPosts = ({ posts }) => {
  if (!posts || posts.length === 0) return null;

  return (
    <div className="mt-16 pt-12 border-t border-primary/20">
      <h3 className="text-2xl font-bold text-white mb-8">Related Articles</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {posts.map(post => (
          <BlogCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
};

export default RelatedPosts;