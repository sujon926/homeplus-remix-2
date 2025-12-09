import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const Privacy = () => {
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
          prose-strong:text-foreground prose-strong:font-bold
          prose-a:text-accent prose-a:no-underline hover:prose-a:underline">
          
          <h1>Privacy Policy</h1>
          
          <p className="text-muted-foreground text-xl mb-12">Last updated: November 6, 2025</p>

          <p>This Privacy Policy explains how Home+ ("we", "our", or "us") collects, uses, discloses, and safeguards your information when you visit our website.</p>

          <h2>Information we collect</h2>

          <p>We may collect information you provide directly (for example, contact details you submit), information collected automatically (such as usage and analytics data), and information from third parties when you consent to such sharing.</p>

          <h2>How we use your information</h2>

          <ul>
            <li>To provide, operate and maintain our services.</li>
            <li>To improve, personalize, and expand our website.</li>
            <li>To communicate with you, including for support and marketing (where permitted).</li>
          </ul>

          <h2>Cookies and tracking</h2>

          <p>We use cookies and similar tracking technologies to track activity on our site and hold certain information. You can control cookie preferences through your browser settings.</p>

          <h2>Sharing and disclosure</h2>

          <p>We may share information with vendors, service providers, and where required by law. We do not sell personal information to third parties.</p>

          <h2>Your rights</h2>

          <p>Depending on your jurisdiction, you may have rights to access, correct, or delete your personal data, and to object to or restrict certain processing. Contact us to exercise these rights (see below).</p>

          <h2>Contact</h2>

          <p>If you have questions about this policy, contact us at <a href="mailto:hello@myhomeplus.io">hello@myhomeplus.io</a>.</p>

        </article>
      </div>
    </div>
  );
};

export default Privacy;
