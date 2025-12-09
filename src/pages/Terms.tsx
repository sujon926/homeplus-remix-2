import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const Terms = () => {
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
          
          <h1>Terms & Conditions</h1>
          
          <p className="text-muted-foreground text-xl mb-12">Last updated: November 6, 2025</p>

          <h2>1. Acceptance of Terms</h2>

          <p>By accessing and using Home+ services, you accept and agree to be bound by these Terms & Conditions.</p>

          <h2>2. Use of Service</h2>

          <p>You agree to use our service only for lawful purposes and in accordance with these Terms. You must not use our service:</p>

          <ul>
            <li>In any way that violates any applicable law or regulation</li>
            <li>To transmit any harmful or malicious code</li>
            <li>To impersonate or attempt to impersonate Home+ or another user</li>
            <li>In any way that infringes upon the rights of others</li>
          </ul>

          <h2>3. User Accounts</h2>

          <p>When you create an account with us, you must provide accurate and complete information. You are responsible for safeguarding your account credentials and for any activities that occur under your account.</p>

          <h2>4. Intellectual Property</h2>

          <p>The service and its original content, features, and functionality are owned by Home+ and are protected by international copyright, trademark, and other intellectual property laws.</p>

          <h2>5. Limitation of Liability</h2>

          <p>Home+ shall not be liable for any indirect, incidental, special, consequential or punitive damages resulting from your use of or inability to use the service.</p>

          <h2>6. Changes to Terms</h2>

          <p>We reserve the right to modify these terms at any time. We will notify users of any material changes via email or through the service.</p>

          <h2>7. Contact Us</h2>

          <p>If you have any questions about these Terms, please contact us at <a href="mailto:hello@myhomeplus.io">hello@myhomeplus.io</a>.</p>

        </article>
      </div>
    </div>
  );
};

export default Terms;
