export const getBlogPostBySlug = (posts, slug) => {
  return posts.find((post) => post.slug === slug);
};

export const getRelatedPosts = (posts, currentPostId, limit = 3) => {
  const currentPost = posts.find(p => p.id === currentPostId);
  if (!currentPost) return [];
  
  return posts
    .filter((post) => post.id !== currentPostId && post.category === currentPost.category)
    .slice(0, limit);
};

export const searchBlogPosts = (posts, query) => {
  if (!query) return posts;
  const lowerQuery = query.toLowerCase();
  return posts.filter(
    (post) =>
      post.title.toLowerCase().includes(lowerQuery) ||
      post.excerpt.toLowerCase().includes(lowerQuery) ||
      post.tags.some(tag => tag.toLowerCase().includes(lowerQuery))
  );
};

export const filterBlogsByCategory = (posts, category) => {
  if (!category || category === "All") return posts;
  return posts.filter((post) => post.category === category);
};

export const sortBlogPosts = (posts, sortBy) => {
  const sorted = [...posts];
  switch (sortBy) {
    case 'popular':
      return sorted.sort((a, b) => b.views - a.views);
    case 'oldest':
      return sorted.sort((a, b) => new Date(a.date) - new Date(b.date));
    case 'newest':
    default:
      return sorted.sort((a, b) => new Date(b.date) - new Date(a.date));
  }
};

export const getPopularPosts = (posts, limit = 3) => {
  return [...posts].sort((a, b) => b.views - a.views).slice(0, limit);
};

export const getRecentPosts = (posts, limit = 3) => {
  return [...posts].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, limit);
};