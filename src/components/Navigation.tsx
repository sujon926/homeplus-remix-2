import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import homeLogo from "@/assets/home-logo-new.png";

export const Navigation = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center bg-card/90 backdrop-blur-xl border-b border-border">
      <div className="flex items-center justify-between w-full max-w-[1400px] px-4 md:px-10 py-3">
        <Link to="/" className="flex items-center">
          <img src={homeLogo} alt="Home+" className="h-9 md:h-10" />
        </Link>

        <div className="flex items-center gap-3 md:gap-4">
          {/* Navigation links */}
          <div className="flex items-center gap-3 md:gap-4 text-[13px] md:text-[15px] font-medium text-foreground">
            <Link
              to="/platform"
              className="hover:text-accent transition-colors"
            >
              How it works
            </Link>
            <Link to="/blog" className="hover:text-accent transition-colors">
              Blog
            </Link>
          </div>

          {/* Auth buttons */}
          <div className="flex items-center gap-3 md:gap-4">
            <a
              href="https://homeplus-eight.vercel.app/login"
              target="_blank"
              rel="noopener noreferrer"
            >
              <button className="hidden sm:block px-5 py-2.5 text-[15px] font-medium text-foreground bg-secondary hover:bg-secondary/70 rounded-full transition-colors">
                Log in
              </button>
            </a>

            <a
              href="https://homeplus-eight.vercel.app/signup"
              target="_blank"
              rel="noopener noreferrer"
            >
              <button className="bg-accent text-accent-foreground text-[13px] md:text-[15px] font-bold px-4 md:px-6 py-2.5 rounded-full border border-border hover:scale-105 transition-transform duration-200 flex items-center gap-2">
                Sign up
                <ArrowRight className="w-3 md:w-4 h-3 md:h-4" />
              </button>
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};
