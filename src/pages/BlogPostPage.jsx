import React, { useEffect } from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { ArrowLeft, Clock, User, Calendar, Tag } from 'lucide-react';
import { blogPosts } from '@/data/blogPosts';
import { getBlogPostBySlug, getRelatedPosts } from '@/utils/blogUtils';
import Breadcrumb from '@/components/Breadcrumb';
import SocialShareButtons from '@/components/SocialShareButtons';
import RelatedPosts from '@/components/RelatedPosts';

const BlogPostPage = () => {
  const { slug } = useParams();
  const post = getBlogPostBySlug(blogPosts, slug);

  // Scroll to top when slug changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!post) {
    return <Navigate to="/blog" replace />;
  }

  const relatedPosts = getRelatedPosts(blogPosts, post.id, 3);
  const currentUrl = window.location.href;
  const formattedDate = new Date(post.date).toLocaleDateString('en-GB', { 
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' 
  });

  const schemaBlogPosting = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": currentUrl
    },
    "headline": post.title,
    "image": post.featuredImage,  
    "author": {
      "@type": "Person",
      "name": post.author
    },  
    "publisher": {
      "@type": "Organization",
      "name": "Spray Works",
      "logo": {
        "@type": "ImageObject",
        "url": window.location.origin + "/favicon.ico"
      }
    },
    "datePublished": post.date,
    "description": post.excerpt
  };

  return (
    <>
      <Helmet>
        <title>{`${post.title} | Spray Works Blog`}</title>
        <meta name="description" content={post.excerpt} />
        <meta name="keywords" content={post.tags.join(', ')} />
        <link rel="canonical" href={currentUrl} />
        
        <meta property="og:title" content={post.title} />
        <meta property="og:description" content={post.excerpt} />
        <meta property="og:image" content={post.featuredImage} />
        <meta property="og:url" content={currentUrl} />
        <meta property="og:type" content="article" />
        
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={post.title} />
        <meta name="twitter:description" content={post.excerpt} />
        <meta name="twitter:image" content={post.featuredImage} />
        
        <script type="application/ld+json">
          {JSON.stringify(schemaBlogPosting)}
        </script>
      </Helmet>

      <div className="min-h-screen bg-black pt-24 pb-20">
        
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="mb-8">
            <Breadcrumb paths={[
              { label: 'Blog', url: '/blog' },
              { label: post.title, url: '' }
            ]} />
          </div>

          <Link to="/blog" className="inline-flex items-center text-gray-400 hover:text-primary transition-colors mb-8 text-sm font-medium">
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to all articles
          </Link>

          <motion.article 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="bg-[#0A0A0A] rounded-2xl overflow-hidden border border-gray-800 shadow-xl"
          >
            {/* Header Featured Image */}
            <div className="w-full h-[300px] md:h-[450px] relative overflow-hidden group">
              <img 
                src={post.featuredImage} 
                alt={post.featuredAlt || `${post.title} - professional spray painting services banner`} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/40 to-transparent"></div>
            </div>

            {/* Content Area */}
            <div className="p-6 md:p-12 -mt-16 relative z-10">
              
              {/* Meta info */}
              <div className="flex flex-wrap gap-3 mb-6">
                <span className="bg-primary/20 text-primary border border-primary/30 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  {post.category}
                </span>
                {post.tags.slice(0,2).map(tag => (
                   <span key={tag} className="bg-gray-800 text-gray-300 text-xs font-medium px-3 py-1 rounded-full flex items-center">
                    <Tag className="w-3 h-3 mr-1" /> {tag}
                  </span>
                ))}
              </div>

              <h1 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
                {post.title}
              </h1>

              <div className="flex flex-wrap items-center gap-6 text-sm text-gray-400 mb-8 pb-8 border-b border-gray-800">
                <div className="flex items-center">
                  <User className="w-4 h-4 mr-2 text-accent" />
                  <span className="font-medium text-gray-300">{post.author}</span>
                </div>
                <div className="flex items-center">
                  <Calendar className="w-4 h-4 mr-2 text-primary" />
                  <span>{formattedDate}</span>
                </div>
                <div className="flex items-center">
                  <Clock className="w-4 h-4 mr-2 text-secondary" />
                  <span>{post.readTime}</span>
                </div>
              </div>

              {/* HTML Content rendering safely */}
              <div 
                className="prose prose-invert prose-lg max-w-none 
                           prose-headings:text-white prose-headings:font-bold 
                           prose-h2:text-3xl prose-h2:mt-10 prose-h2:mb-4 prose-h2:text-primary
                           prose-h3:text-2xl prose-h3:mt-8 prose-h3:mb-4
                           prose-p:text-gray-300 prose-p:leading-relaxed prose-p:mb-6
                           prose-a:text-accent prose-a:no-underline hover:prose-a:underline
                           prose-li:text-gray-300"
                dangerouslySetInnerHTML={{ __html: post.content }}
              />

              {/* Footer Actions */}
              <div className="mt-12 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gray-800 rounded-full flex items-center justify-center text-primary font-bold text-xl">
                    {post.author.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Written by</p>
                    <p className="font-bold text-white">{post.author}</p>
                  </div>
                </div>
                
                <SocialShareButtons url={currentUrl} title={post.title} />
              </div>
            </div>
          </motion.article>

          <RelatedPosts posts={relatedPosts} />

        </div>
      </div>
    </>
  );
};

export default BlogPostPage;