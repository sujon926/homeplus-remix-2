import { ArrowRight, Calendar, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Navigation } from '@/components/Navigation';
import blogHomeCosts from '@/assets/blog-home-costs.jpg';
import blogBoilerService from '@/assets/blog-boiler-service.jpg';
import blogTradespeople from '@/assets/blog-tradespeople.jpg';
import blogPropertyValue from '@/assets/blog-property-value.jpg';
import blogEmergencyVsPlanned from '@/assets/blog-emergency-vs-planned.jpg';
import blogEstateAgents from '@/assets/blog-estate-agents.jpg';
import blogDiySafety from '@/assets/blog-diy-safety.jpg';
import blogEpcRatings from '@/assets/blog-epc-ratings.jpg';
import blogMaintenanceChecklist from '@/assets/blog-maintenance-checklist.jpg';
import blogCommonProblems from '@/assets/blog-common-problems.jpg';
import blogCostIgnoring from '@/assets/blog-cost-ignoring.jpg';

const Blog = () => {
  const featuredPost = {
    id: 1,
    title: "DIY vs Professional: The UK Home Maintenance Jobs You Shouldn't Ignore",
    excerpt: "Learn when to DIY and when to call a qualified pro in the UK. Stay safe, avoid costly mistakes and use Home+ to book trusted trades.",
    date: "18 Nov 2024",
    readTime: "8 min read",
    category: "Advice",
    image: blogDiySafety,
    author: "Oliver Bennett",
    featured: true
  };

  const posts = [
    {
      id: 2,
      title: "How Much Does Home Maintenance Actually Cost in the UK? Hidden Bills Every Homeowner Should Know",
      excerpt: "Discover the real cost of maintaining a UK home, hidden repair bills, and how to cut expenses with Home+",
      date: "18 Nov 2024",
      readTime: "6 min read",
      category: "Finance",
      image: blogHomeCosts
    },
    {
      id: 3,
      title: "The Ultimate Home Maintenance Checklist for UK Homeowners: What to Do Monthly, Quarterly & Yearly",
      excerpt: "Keep your UK home safe, efficient and valuable with this essential maintenance checklist.",
      date: "18 Nov 2024",
      readTime: "10 min read",
      category: "Guides",
      image: blogMaintenanceChecklist
    },
    {
      id: 4,
      title: "The 12 Most Common Home Maintenance Problems in UK Homes and How to Prevent Them",
      excerpt: "Learn the most common home maintenance issues in UK homes, how to prevent them, and how Home+ helps you stay ahead.",
      date: "20 Nov 2024",
      readTime: "7 min read",
      category: "Maintenance",
      image: blogCommonProblems
    },
    {
      id: 5,
      title: "The True Cost of Ignoring Home Maintenance in the UK and How to Avoid Expensive Repairs",
      excerpt: "Learn how ignoring small home maintenance tasks leads to expensive UK repair bills and how Home+ helps you stay ahead.",
      date: "21 Nov 2024",
      readTime: "9 min read",
      category: "Finance",
      image: blogCostIgnoring
    },
    {
      id: 6,
      title: "Why Your Boiler Needs an Annual Service (And What Happens If You Skip It)",
      excerpt: "Most homeowners ignore this until it's too late. Here's why the annual boiler service isn't just recommended—it's essential.",
      date: "12 Jan 2025",
      readTime: "6 min read",
      category: "Maintenance",
      image: blogBoilerService
    },
    {
      id: 7,
      title: "How to Find Reliable Tradespeople: A UK Homeowner's Guide",
      excerpt: "Stop gambling with Google searches. Our step-by-step guide helps you find, vet, and hire trustworthy professionals every time.",
      date: "9 Jan 2025",
      readTime: "10 min read",
      category: "Guides",
      image: blogTradespeople
    },
    {
      id: 8,
      title: "The Hidden Property Value Killer: Poor Maintenance Records",
      excerpt: "When selling your home, incomplete records can cost you thousands. Here's how to keep documentation that actually adds value.",
      date: "5 Jan 2025",
      readTime: "7 min read",
      category: "Property Value",
      image: blogPropertyValue
    }
  ];

  const categories = ["All", "Finance", "Maintenance", "Guides", "Property Value", "Insights", "Safety", "Energy"];

  return (
    <div className="min-h-screen bg-background text-foreground">
      
      {/* --- NAVIGATION (The Floating Pill) --- */}
      <Navigation />

      {/* --- HERO / PAGE HEADER --- */}
      <section className="pt-40 pb-16 px-6 md:px-10 max-w-[1400px] mx-auto">
        <div className="max-w-4xl">
          <div className="inline-block bg-accent px-4 py-1.5 rounded-full text-sm font-bold text-accent-foreground mb-6">
            Resources
          </div>
          <h1 className="text-[2.5rem] sm:text-[3.5rem] md:text-[5rem] leading-[0.95] font-bold tracking-[-0.04em] mb-6">
            Everything you need to know about your home
          </h1>
          <p className="text-2xl text-muted-foreground font-medium tracking-tight max-w-2xl">
            Practical guides, maintenance tips, and insights from UK homeownership experts.
          </p>
        </div>
      </section>

      {/* --- CATEGORY FILTER --- */}
      <section className="px-6 md:px-10 max-w-[1400px] mx-auto mb-12">
        <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-hide">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`px-6 py-3 rounded-full font-bold text-sm whitespace-nowrap transition-all border ${
                cat === "All" 
                  ? "bg-foreground text-background border-foreground" 
                  : "bg-card border-border hover:border-foreground"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* --- FEATURED POST (Large Card) --- */}
      <section className="px-6 md:px-10 max-w-[1400px] mx-auto mb-20">
        <Link to={`/blog/${featuredPost.id}`} className="group block">
          <div className="bg-card border border-border rounded-[32px] overflow-hidden hover:border-foreground transition-all duration-300">
            <div className="grid md:grid-cols-2 gap-8 p-8 md:p-12">
              <div className="flex flex-col justify-between">
                <div>
                  <div className="inline-block bg-accent px-3 py-1 rounded-lg text-xs font-bold text-accent-foreground mb-4">
                    FEATURED
                  </div>
                  <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-6 group-hover:text-muted-foreground transition-colors">
                    {featuredPost.title}
                  </h2>
                  <p className="text-xl text-muted-foreground leading-relaxed mb-8">
                    {featuredPost.excerpt}
                  </p>
                </div>
                <div className="flex items-center gap-6 text-sm font-medium text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    {featuredPost.date}
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    {featuredPost.readTime}
                  </div>
                  <div className="bg-accent/20 px-3 py-1 rounded-md text-accent-foreground font-bold">
                    {featuredPost.category}
                  </div>
                </div>
              </div>
              <div className="relative h-[400px] rounded-[24px] overflow-hidden">
                <img 
                  src={featuredPost.image} 
                  alt={featuredPost.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
          </div>
        </Link>
      </section>

      {/* --- BLOG GRID --- */}
      <section className="px-6 md:px-10 max-w-[1400px] mx-auto pb-32">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <Link key={post.id} to={`/blog/${post.id}`} className="group">
              <article className="bg-card border border-border rounded-[32px] overflow-hidden hover:border-foreground transition-all duration-300 h-full flex flex-col">
                <div className="relative h-[240px] overflow-hidden">
                  <img 
                    src={post.image} 
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-8 flex flex-col flex-1">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="bg-muted px-3 py-1 rounded-md text-xs font-bold">
                      {post.category}
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold tracking-tight mb-3 group-hover:text-muted-foreground transition-colors flex-1">
                    {post.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between text-sm text-muted-foreground font-medium pt-4 border-t border-border">
                    <span>{post.date}</span>
                    <span>{post.readTime}</span>
                  </div>
                </div>
              </article>
            </Link>
          ))}
        </div>

        {/* Load More */}
        <div className="flex justify-center mt-16">
          <button className="bg-foreground text-background font-bold px-12 py-5 rounded-full hover:opacity-90 transition-all flex items-center gap-3">
            Load More Articles
            <ArrowRight className="w-5 h-5" />
          </button>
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

export default Blog;
