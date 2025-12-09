import { ArrowLeft, Calendar, Clock, Share2 } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { Navigation } from '@/components/Navigation';
import { blogPosts } from '@/data/blogPosts';
import blogHomeCosts from '@/assets/blog-home-costs.jpg';
import blogBoilerService from '@/assets/blog-boiler-service.jpg';
import blogTradespeople from '@/assets/blog-tradespeople.jpg';
import blogPropertyValue from '@/assets/blog-property-value.jpg';
import blogDiySafety from '@/assets/blog-diy-safety.jpg';
import blogMaintenanceChecklist from '@/assets/blog-maintenance-checklist.jpg';
import blogCommonProblems from '@/assets/blog-common-problems.jpg';
import blogCostIgnoring from '@/assets/blog-cost-ignoring.jpg';

const BlogPost = () => {
  const { id } = useParams();
  
  // Get the post data or fallback to first post
  const postData = blogPosts[id || "1"] || blogPosts["1"];
  
  // Map image names to imports
  const imageMap: Record<string, string> = {
    "blog-home-costs": blogHomeCosts,
    "blog-boiler-service": blogBoilerService,
    "blog-tradespeople": blogTradespeople,
    "blog-property-value": blogPropertyValue,
    "blog-diy-safety": blogDiySafety,
    "blog-maintenance-checklist": blogMaintenanceChecklist,
    "blog-common-problems": blogCommonProblems,
    "blog-cost-ignoring": blogCostIgnoring,
  };

  const post = {
    ...postData,
    image: imageMap[postData.image] || blogHomeCosts
  };

  // Get 3 random related posts excluding the current one
  const relatedPosts = Object.entries(blogPosts)
    .filter(([key]) => key !== id)
    .sort(() => Math.random() - 0.5)
    .slice(0, 3)
    .map(([key, post]) => ({
      id: key,
      title: post.title,
      category: post.category,
      image: imageMap[post.image] || blogHomeCosts
    }));

  return (
    <div className="min-h-screen bg-background text-foreground">
      
      {/* --- NAVIGATION --- */}
      <Navigation />

      {/* --- BACK BUTTON --- */}
      <div className="pt-32 pb-8 px-6 md:px-10 max-w-[1200px] mx-auto">
        <Link to="/blog" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors font-medium">
          <ArrowLeft className="w-4 h-4" />
          Back to all articles
        </Link>
      </div>

      {/* --- ARTICLE HEADER --- */}
      <article className="px-6 md:px-10 max-w-[1200px] mx-auto pb-16">
        
        {/* Meta */}
        <div className="flex items-center gap-4 mb-6 flex-wrap">
          <span className="bg-accent px-4 py-1.5 rounded-full text-sm font-bold text-accent-foreground">
            {post.category}
          </span>
          <div className="flex items-center gap-4 text-sm font-medium text-muted-foreground">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              {post.date}
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              {post.readTime}
            </div>
          </div>
        </div>

        {/* Title */}
        <h1 className="text-[3.5rem] md:text-[5rem] leading-[0.95] font-bold tracking-[-0.04em] mb-8">
          {post.title}
        </h1>

        {/* Author & Share */}
        <div className="flex items-center justify-between pb-12 mb-12 border-b border-border">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-accent rounded-full flex items-center justify-center font-bold text-2xl text-accent-foreground">
              {post.author.split(' ').map(n => n[0]).join('')}
            </div>
            <div>
              <div className="font-bold text-lg">{post.author}</div>
              <div className="text-sm text-muted-foreground">{post.authorRole}</div>
            </div>
          </div>
          <button className="flex items-center gap-2 px-6 py-3 bg-card border border-border rounded-full font-bold hover:border-foreground transition-all">
            <Share2 className="w-4 h-4" />
            Share
          </button>
        </div>

        {/* Featured Image */}
        <div className="relative h-[500px] rounded-[32px] overflow-hidden mb-16">
          <img 
            src={post.image} 
            alt={post.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Article Content */}
        <div 
          className="article-content prose prose-lg max-w-none
            prose-headings:font-bold prose-headings:tracking-tight prose-headings:text-foreground
            prose-h2:text-4xl prose-h2:mt-16 prose-h2:mb-6
            prose-h3:text-3xl prose-h3:mt-12 prose-h3:mb-4
            prose-p:text-lg prose-p:leading-[1.8] prose-p:mb-8 prose-p:text-foreground
            prose-strong:text-foreground prose-strong:font-bold
            prose-em:text-foreground prose-em:italic
            prose-ul:my-8 prose-ul:space-y-3 prose-li:text-lg prose-li:leading-relaxed prose-li:text-foreground
            prose-blockquote:border-l-4 prose-blockquote:border-accent prose-blockquote:pl-8 prose-blockquote:py-6 prose-blockquote:my-12 
            prose-blockquote:text-2xl prose-blockquote:font-medium prose-blockquote:italic prose-blockquote:text-foreground
            prose-blockquote:bg-muted prose-blockquote:rounded-r-2xl
            prose-cite:text-sm prose-cite:not-italic prose-cite:text-muted-foreground prose-cite:block prose-cite:mt-4
            [&_p.lead]:text-2xl [&_p.lead]:font-medium [&_p.lead]:leading-relaxed [&_p.lead]:mb-12 [&_p.lead]:text-foreground
            [&>p:first-of-type]:first-letter:text-7xl [&>p:first-of-type]:first-letter:font-bold 
            [&>p:first-of-type]:first-letter:float-left [&>p:first-of-type]:first-letter:mr-3 
            [&>p:first-of-type]:first-letter:leading-[0.8] [&>p:first-of-type]:first-letter:mt-2
            [&_table]:w-full [&_table]:my-12 [&_table]:border-collapse [&_table]:table-auto [&_table]:text-sm
            [&_thead]:bg-muted
            [&_th]:border [&_th]:border-border [&_th]:px-4 [&_th]:py-3 [&_th]:text-left [&_th]:font-bold [&_th]:text-foreground [&_th]:whitespace-normal [&_th]:min-w-[120px]
            [&_td]:border [&_td]:border-border [&_td]:px-4 [&_td]:py-3 [&_td]:text-foreground [&_td]:whitespace-normal [&_td]:align-top [&_td]:leading-relaxed
            [&_tr]:border-b [&_tr]:border-border
            [&_table]:block [&_table]:overflow-x-auto [&_table]:lg:table"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />

      </article>

      {/* CTA Section */}
      <section className="px-6 md:px-10 max-w-[1400px] mx-auto pb-32">
        <div className="bg-accent rounded-[32px] p-12 md:p-16 text-center">
          <h3 className="text-3xl md:text-4xl font-bold tracking-tight text-accent-foreground mb-4">
            Sign up for Home+ today, free forever
          </h3>
          <p className="text-lg text-accent-foreground/90 mb-8 max-w-2xl mx-auto">
            Start tracking maintenance, finding trades, and storing documents—all in one place.
          </p>
          <button className="bg-foreground text-background font-bold px-12 py-5 rounded-full hover:opacity-90 transition-all">
            Get Started Free
          </button>
        </div>
      </section>

      {/* --- RELATED ARTICLES --- */}
      <section className="px-6 md:px-10 max-w-[1400px] mx-auto pb-32">
        <div className="mb-12">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tighter">Related articles</h2>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6">
          {relatedPosts.map((relatedPost) => (
            <Link 
              key={relatedPost.id} 
              to={`/blog/${relatedPost.id}`} 
              className="group"
            >
              <article className="bg-card border border-border rounded-[32px] overflow-hidden hover:border-foreground transition-all duration-300">
                <div className="relative h-[240px] overflow-hidden">
                  <img 
                    src={relatedPost.image} 
                    alt={relatedPost.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <span className="bg-muted px-3 py-1 rounded-md text-xs font-bold mb-4 inline-block">
                    {relatedPost.category}
                  </span>
                  <h3 className="text-xl font-bold tracking-tight group-hover:text-muted-foreground transition-colors">
                    {relatedPost.title}
                  </h3>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="bg-foreground text-background pt-20 pb-10 px-6 md:px-10">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
            
            <div className="space-y-6">
              <div className="font-bold text-3xl tracking-tighter">Home+</div>
              <p className="text-muted-foreground text-sm max-w-xs">
                Your complete home management system. Maintenance, trades, documents - all sorted.
              </p>
            </div>

            <div>
              <h4 className="font-bold mb-6 text-muted-foreground uppercase text-xs tracking-widest">Product</h4>
              <ul className="space-y-4 text-sm font-medium">
                <li><a href="#" className="hover:text-accent transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-accent transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-accent transition-colors">Trades</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-6 text-muted-foreground uppercase text-xs tracking-widest">Company</h4>
              <ul className="space-y-4 text-sm font-medium">
                <li><Link to="/blog" className="hover:text-accent transition-colors">Blog</Link></li>
                <li><a href="#" className="hover:text-accent transition-colors">Contact</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-6 text-muted-foreground uppercase text-xs tracking-widest">Legal</h4>
              <ul className="space-y-4 text-sm font-medium">
                <li><Link to="/privacy" className="hover:text-accent transition-colors">Privacy</Link></li>
                <li><Link to="/terms" className="hover:text-accent transition-colors">Terms</Link></li>
                <li><Link to="/cookie-policy" className="hover:text-accent transition-colors">Cookie Policy</Link></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-border pt-8 text-center text-xs text-muted-foreground">
            <p>© 2025 Home Plus Ltd. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default BlogPost;
