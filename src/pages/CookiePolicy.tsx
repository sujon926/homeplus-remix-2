import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const CookiePolicy = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      
      {/* --- NAVIGATION --- */}
      <nav className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4">
        <div className="bg-card/90 backdrop-blur-xl border border-border rounded-full pl-6 pr-2 py-2 flex items-center justify-between w-full max-w-[1000px] shadow-sm">
          <Link to="/" className="font-bold text-xl tracking-tighter">Home+</Link>
          <Link to="/">
            <button className="px-5 py-2.5 text-[15px] font-medium hover:bg-muted rounded-full transition-colors">
              Back to Home
            </button>
          </Link>
        </div>
      </nav>

      {/* --- CONTENT --- */}
      <div className="pt-40 pb-20 px-6 md:px-10 max-w-[900px] mx-auto">
        <Link to="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors font-medium mb-8">
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>

        <article className="prose prose-lg max-w-none
          prose-headings:font-bold prose-headings:tracking-tight prose-headings:text-foreground
          prose-h1:text-5xl prose-h1:mb-8
          prose-h2:text-3xl prose-h2:mt-12 prose-h2:mb-4
          prose-p:text-lg prose-p:leading-relaxed prose-p:mb-6 prose-p:text-foreground
          prose-ul:my-6 prose-ul:space-y-2 prose-li:text-lg prose-li:text-foreground
          prose-strong:text-foreground prose-strong:font-bold">
          
          <h1>Cookie Policy</h1>
          
          <p className="text-muted-foreground text-xl mb-12">Last updated: November 6, 2025</p>

          <p>This Cookie Policy explains how Home+ uses cookies and similar tracking technologies when you visit our website.</p>

          <h2>What Are Cookies</h2>

          <p>Cookies are small text files that are placed on your device when you visit a website. They are widely used to make websites work more efficiently and provide information to website owners.</p>

          <h2>How We Use Cookies</h2>

          <p>We use cookies for the following purposes:</p>

          <ul>
            <li><strong>Essential Cookies:</strong> These cookies are necessary for the website to function properly</li>
            <li><strong>Analytics Cookies:</strong> These help us understand how visitors interact with our website</li>
            <li><strong>Functionality Cookies:</strong> These enable enhanced functionality and personalization</li>
            <li><strong>Marketing Cookies:</strong> These track your browsing habits to show you relevant advertisements</li>
          </ul>

          <h2>Types of Cookies We Use</h2>

          <p><strong>Session Cookies:</strong> These are temporary cookies that expire when you close your browser.</p>

          <p><strong>Persistent Cookies:</strong> These remain on your device for a set period or until you delete them.</p>

          <h2>Managing Cookies</h2>

          <p>Most web browsers allow you to control cookies through their settings. You can set your browser to:</p>

          <ul>
            <li>Block all cookies</li>
            <li>Allow only first-party cookies</li>
            <li>Clear cookies when you close your browser</li>
            <li>Delete existing cookies</li>
          </ul>

          <p>Please note that blocking cookies may impact your experience on our website and limit certain functionality.</p>

          <h2>Third-Party Cookies</h2>

          <p>We may use third-party services that set their own cookies on your device. These include analytics providers and advertising networks. We do not control these cookies.</p>

          <h2>Updates to This Policy</h2>

          <p>We may update this Cookie Policy from time to time. Any changes will be posted on this page with an updated revision date.</p>

          <h2>Contact Us</h2>

          <p>If you have questions about our use of cookies, please contact us at <a href="mailto:hello@myhomeplus.io">hello@myhomeplus.io</a>.</p>

        </article>
      </div>
    </div>
  );
};

export default CookiePolicy;
