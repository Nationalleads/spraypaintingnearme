import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Clock, User, ArrowRight } from 'lucide-react';

const BlogCard = ({ post }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-white rounded-xl border border-secondary overflow-hidden flex flex-col group hover:shadow-md hover:border-accent/50 transition-all duration-300"
    >
      <Link to={`/blog/${post.slug}`} className="relative h-56 overflow-hidden block">
        <div className="absolute inset-0 bg-primary/10 group-hover:bg-transparent transition-all z-10"></div>
        <img 
          src={post.featuredImage} 
          alt={post.title} 
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute top-4 left-4 z-20">
          <span className="bg-accent text-white text-xs font-bold px-3 py-1.5 rounded-md uppercase tracking-wider shadow-sm">
            {post.category}
          </span>
        </div>
      </Link>
      
      <div className="p-6 flex flex-col flex-grow bg-white">
        <div className="flex items-center text-xs text-gray-500 mb-3 space-x-4">
          <span className="flex items-center"><User className="w-3 h-3 mr-1" /> {post.author}</span>
          <span className="flex items-center"><Clock className="w-3 h-3 mr-1" /> {post.readTime}</span>
        </div>
        
        <Link to={`/blog/${post.slug}`}>
          <h3 className="text-xl font-bold text-primary mb-3 line-clamp-2 group-hover:text-accent transition-colors">
            {post.title}
          </h3>
        </Link>
        
        <p className="text-gray-600 mb-6 line-clamp-3 text-sm flex-grow">
          {post.excerpt}
        </p>
        
        <Link 
          to={`/blog/${post.slug}`} 
          className="inline-flex items-center text-sm font-bold text-accent group-hover:text-primary transition-colors mt-auto"
        >
          Read Article <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </motion.div>
  );
};

export default BlogCard;