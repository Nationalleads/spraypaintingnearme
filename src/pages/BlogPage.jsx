import React, { useState, useMemo } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Search, Filter, Calendar } from 'lucide-react';
import { blogPosts } from '@/data/blogPosts';
import { searchBlogPosts, filterBlogsByCategory, sortBlogPosts, getPopularPosts, getRecentPosts } from '@/utils/blogUtils';
import BlogCard from '@/components/BlogCard';
import Breadcrumb from '@/components/Breadcrumb';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const BlogPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('newest');

  const categories = ['All', 'UPVC Spraying', 'Door Spraying', 'Furniture', 'Garage Doors', 'Maintenance Tips', 'Industry News'];
  const featuredPost = blogPosts[0]; 
  const popularPosts = getPopularPosts(blogPosts, 3);

  const filteredPosts = useMemo(() => {
    let result = blogPosts;
    result = searchBlogPosts(result, searchQuery);
    result = filterBlogsByCategory(result, selectedCategory);
    result = sortBlogPosts(result, sortBy);
    
    if (!searchQuery && selectedCategory === 'All') {
        result = result.filter(p => p.id !== featuredPost.id);
    }
    return result;
  }, [searchQuery, selectedCategory, sortBy, featuredPost.id]);

  return (
    <>
      <Helmet>
        <title>Spray Works Blog | Expert Tips & Industry Insights</title>
        <meta name="description" content="Read expert tips, industry insights, and project updates from Spray Works. Learn about spray painting techniques, maintenance, and more." />
      </Helmet>

      <div className="min-h-screen bg-white pt-24 pb-20">
        <section className="bg-gray-50 py-16 border-b border-secondary relative overflow-hidden">
           <div className="container mx-auto px-4 relative z-10">
             <Breadcrumb paths={[{ label: 'Blog', url: '' }]} />
             <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mt-8 text-center max-w-3xl mx-auto">
                <h1 className="text-4xl md:text-6xl font-bold text-primary mb-6">
                  Spray Works <span className="text-accent">Blog</span>
                </h1>
                <p className="text-xl text-gray-600">Expert Tips, Industry Insights & Project Updates</p>
             </motion.div>
           </div>
        </section>

        <div className="container mx-auto px-4 py-12">
          <div className="flex flex-col lg:flex-row gap-10">
            <div className="lg:w-2/3">
              {!searchQuery && selectedCategory === 'All' && (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                  className="mb-16 relative rounded-2xl overflow-hidden group cursor-pointer border border-secondary shadow-md"
                >
                  <Link to={`/blog/${featuredPost.slug}`} className="block">
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/40 to-transparent z-10"></div>
                    <img 
                      src={featuredPost.featuredImage} 
                      alt={featuredPost.title} 
                      className="w-full h-[400px] md:h-[500px] object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10 z-20">
                      <span className="inline-block bg-accent text-white font-bold text-xs px-3 py-1 rounded-md uppercase tracking-wider mb-4">
                        Featured Article
                      </span>
                      <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 group-hover:text-accent transition-colors line-clamp-2">
                        {featuredPost.title}
                      </h2>
                      <p className="text-gray-200 md:text-lg mb-4 line-clamp-2 max-w-3xl">
                        {featuredPost.excerpt}
                      </p>
                    </div>
                  </Link>
                </motion.div>
              )}

              <div className="flex justify-between items-center mb-8 pb-4 border-b border-secondary">
                <h2 className="text-2xl font-bold text-primary">
                  {searchQuery ? 'Search Results' : 'Latest Articles'}
                </h2>
                <div className="flex items-center space-x-2">
                   <span className="text-sm text-gray-500 hidden sm:inline">Sort by:</span>
                   <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger className="w-[140px] bg-white border-secondary text-primary">
                      <SelectValue placeholder="Sort by" />
                    </SelectTrigger>
                    <SelectContent className="bg-white border-secondary text-primary">
                      <SelectItem value="newest">Newest First</SelectItem>
                      <SelectItem value="oldest">Oldest First</SelectItem>
                      <SelectItem value="popular">Most Popular</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {filteredPosts.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {filteredPosts.map(post => (
                    <BlogCard key={post.id} post={post} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-20 bg-gray-50 rounded-xl border border-secondary">
                  <Search className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-primary mb-2">No articles found</h3>
                  <p className="text-gray-500">Try adjusting your search or category filter.</p>
                </div>
              )}
            </div>

            <aside className="lg:w-1/3 space-y-10">
              <div className="bg-gray-50 p-6 rounded-xl border border-secondary">
                <h3 className="text-lg font-bold text-primary mb-4 flex items-center">
                  <Search className="w-5 h-5 mr-2 text-accent" /> Search
                </h3>
                <div className="relative">
                  <Input 
                    type="text" placeholder="Search articles..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 bg-white border-secondary text-primary"
                  />
                  <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                </div>
              </div>

              <div className="bg-gray-50 p-6 rounded-xl border border-secondary">
                <h3 className="text-lg font-bold text-primary mb-4 flex items-center">
                  <Filter className="w-5 h-5 mr-2 text-accent" /> Categories
                </h3>
                <ul className="space-y-2">
                  {categories.map(category => (
                    <li key={category}>
                      <button
                        onClick={() => setSelectedCategory(category)}
                        className={`w-full text-left px-4 py-2 rounded-md transition-colors duration-200 ${
                          selectedCategory === category 
                            ? 'bg-accent text-white font-medium' 
                            : 'text-gray-600 hover:text-accent hover:bg-white'
                        }`}
                      >
                        {category}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </>
  );
};

export default BlogPage;