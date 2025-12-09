import { Navigation } from "@/components/Navigation";
import { CheckCircle, Shield, FileText, Video, Receipt, Zap, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const Platform = () => {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-accent selection:text-accent-foreground">
      <Navigation />
      
      {/* SECTION 1: HERO - THE COMMAND CENTER */}
      <section className="pt-32 md:pt-40 pb-12 md:pb-16 px-4 md:px-10 max-w-[1400px] mx-auto">
        <div className="text-center space-y-6 md:space-y-8 mb-12 md:mb-16">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 text-xs md:text-sm font-bold text-foreground bg-muted px-3 md:px-4 py-1.5 rounded-full border border-border">
            PLATFORM OVERVIEW
          </div>
          
          {/* H1 */}
          <h1 className="text-[2.5rem] sm:text-[3.5rem] md:text-[5rem] leading-[0.95] font-bold tracking-[-0.04em] max-w-5xl mx-auto">
            The operating system for homeownership.
          </h1>
          
          {/* Subtext */}
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed font-medium tracking-tight max-w-3xl mx-auto">
            One interface to manage maintenance, compliance, trades, and assets. Built for single homes and portfolios.
          </p>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center pt-2">
            <Link to="/signup">
              <button className="bg-foreground text-background text-base md:text-lg font-bold px-8 md:px-10 py-4 md:py-5 rounded-full hover:opacity-90 transition-all flex items-center justify-center">
                Get Started Free
              </button>
            </Link>
            <button className="bg-card border border-border text-foreground text-base md:text-lg font-bold px-8 md:px-10 py-4 md:py-5 rounded-full hover:bg-muted transition-all flex items-center justify-center">
              How it works
            </button>
          </div>
          
          <p className="text-xs md:text-sm text-muted-foreground font-medium pl-2">
            No credit card required · Free forever · Cancel anytime
          </p>
        </div>
        
        {/* Dashboard Screen CSS Mockup */}
        <div className="bg-card border-2 border-border rounded-[32px] p-8 md:p-12 shadow-xl">
          <div className="space-y-6">
            {/* Dashboard Header with Health Score */}
            <div className="flex flex-col md:flex-row gap-6 md:gap-8 items-start md:items-center justify-between">
              <div>
                <h3 className="text-2xl md:text-3xl font-bold tracking-tight mb-2">Command Center</h3>
                <p className="text-muted-foreground">Your home at a glance</p>
              </div>
              <div className="bg-accent rounded-[24px] px-8 py-6 text-center min-w-[180px]">
                <div className="text-sm font-bold text-accent-foreground mb-1">Health Score</div>
                <div className="text-4xl md:text-5xl font-bold text-accent-foreground tracking-tight">98/100</div>
              </div>
            </div>
            
            {/* Upcoming Tasks List */}
            <div className="space-y-3">
              <h4 className="text-lg font-bold tracking-tight mb-4">Upcoming Tasks</h4>
              
              <div className="bg-muted rounded-[20px] p-4 md:p-5 flex items-center gap-4">
                <div className="w-12 h-12 bg-accent rounded-xl flex items-center justify-center flex-shrink-0">
                  <Shield className="w-6 h-6 text-accent-foreground" />
                </div>
                <div className="flex-1">
                  <div className="font-bold text-base md:text-lg mb-1">Gas Safety Certificate (CP12)</div>
                  <div className="text-sm text-muted-foreground">Due in 14 days · Annual requirement</div>
                </div>
                <div className="text-xs font-bold bg-accent text-accent-foreground px-3 py-1.5 rounded-full">
                  DUE SOON
                </div>
              </div>
              
              <div className="bg-muted rounded-[20px] p-4 md:p-5 flex items-center gap-4">
                <div className="w-12 h-12 bg-muted-foreground/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-6 h-6 text-foreground/60" />
                </div>
                <div className="flex-1">
                  <div className="font-bold text-base md:text-lg mb-1">Boiler Service</div>
                  <div className="text-sm text-muted-foreground">Due in 42 days · Annual requirement</div>
                </div>
              </div>
              
              <div className="bg-muted rounded-[20px] p-4 md:p-5 flex items-center gap-4">
                <div className="w-12 h-12 bg-muted-foreground/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <FileText className="w-6 h-6 text-foreground/60" />
                </div>
                <div className="flex-1">
                  <div className="font-bold text-base md:text-lg mb-1">EICR (Electrical Safety)</div>
                  <div className="text-sm text-muted-foreground">Due in 89 days · 5-year requirement</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: COMPLIANCE - THE WHITE CARD */}
      <section className="py-12 md:py-16 px-4 md:px-10 max-w-[1400px] mx-auto">
        <div className="bg-white border-2 border-foreground rounded-[32px] p-8 md:p-12 lg:p-16 shadow-xl">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            {/* Text Content - Left */}
            <div className="space-y-6">
              <h2 className="text-[2rem] sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tighter text-foreground">
                Compliance on Autopilot.
              </h2>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                Forget spreadsheets. We pre-load the UK's legal & safety schedule.
              </p>
              
              {/* List */}
              <div className="space-y-3 pt-4">
                <div className="font-bold text-foreground mb-3">Includes:</div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                  <span className="text-foreground font-medium">Gas Safety (CP12)</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                  <span className="text-foreground font-medium">EICR (Electrical Safety)</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                  <span className="text-foreground font-medium">EPC (Energy Performance)</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                  <span className="text-foreground font-medium">Boiler Service</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                  <span className="text-foreground font-medium">Gutter Cleaning</span>
                </div>
              </div>
            </div>
            
            {/* Visual - Calendar List Mockup - Right */}
            <div className="space-y-3">
              <div className="bg-muted/50 rounded-[24px] p-5 border-2 border-border">
                <div className="flex items-center justify-between mb-2">
                  <div className="font-bold text-base">Gas Safety (CP12)</div>
                  <div className="text-xs font-bold bg-accent text-accent-foreground px-3 py-1.5 rounded-full">
                    DUE SOON
                  </div>
                </div>
                <div className="text-sm text-muted-foreground">Due: 10th March 2025</div>
              </div>
              
              <div className="bg-muted/50 rounded-[24px] p-5 border-2 border-border">
                <div className="flex items-center justify-between mb-2">
                  <div className="font-bold text-base">EICR</div>
                  <div className="text-xs font-bold bg-muted text-muted-foreground px-3 py-1.5 rounded-full">
                    SCHEDULED
                  </div>
                </div>
                <div className="text-sm text-muted-foreground">Due: 15th April 2025</div>
              </div>
              
              <div className="bg-muted/50 rounded-[24px] p-5 border-2 border-border">
                <div className="flex items-center justify-between mb-2">
                  <div className="font-bold text-base">Boiler Service</div>
                  <div className="text-xs font-bold bg-muted text-muted-foreground px-3 py-1.5 rounded-full">
                    SCHEDULED
                  </div>
                </div>
                <div className="text-sm text-muted-foreground">Due: 22nd April 2025</div>
              </div>
              
              <div className="bg-muted/50 rounded-[24px] p-5 border-2 border-border">
                <div className="flex items-center justify-between mb-2">
                  <div className="font-bold text-base">EPC Renewal</div>
                  <div className="text-xs font-bold bg-muted text-muted-foreground px-3 py-1.5 rounded-full">
                    UPCOMING
                  </div>
                </div>
                <div className="text-sm text-muted-foreground">Due: 30th June 2025</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: TRADES - THE BLACK CARD */}
      <section className="py-12 md:py-16 px-4 md:px-10 max-w-[1400px] mx-auto">
        <div className="bg-foreground rounded-[32px] p-8 md:p-12 lg:p-16 shadow-xl">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            {/* Visual - Trade Profile Mockup - Left */}
            <div className="order-2 md:order-1">
              <div className="relative">
                {/* Map Background */}
                <div className="bg-muted/20 rounded-[24px] h-[300px] md:h-[400px] relative overflow-hidden border-2 border-background/20">
                  {/* Simulated Map Grid */}
                  <div className="absolute inset-0 opacity-10">
                    <div className="grid grid-cols-8 h-full">
                      {Array.from({length: 64}).map((_, i) => (
                        <div key={i} className="border border-background"></div>
                      ))}
                    </div>
                  </div>
                  
                  {/* Floating Trade Card */}
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[85%] max-w-sm">
                    <div className="bg-background rounded-[24px] p-6 shadow-2xl border-2 border-accent">
                      <div className="flex items-start gap-4 mb-4">
                        <div className="w-16 h-16 bg-accent rounded-xl flex-shrink-0"></div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <div className="font-bold text-lg text-foreground">J. Matthews</div>
                            <CheckCircle className="w-5 h-5 text-accent fill-accent" />
                          </div>
                          <div className="text-sm text-muted-foreground">Gas Safe Engineer</div>
                        </div>
                      </div>
                      
                      {/* Rating */}
                      <div className="flex items-center gap-2 mb-3">
                        <div className="flex gap-1">
                          {[...Array(5)].map((_, j) => (
                            <div key={j} className="w-4 h-4 bg-accent rounded-sm"></div>
                          ))}
                        </div>
                        <span className="text-sm font-bold text-foreground">5.0 (127)</span>
                      </div>
                      
                      {/* Badges */}
                      <div className="flex flex-wrap gap-2">
                        <div className="text-xs font-bold bg-accent text-accent-foreground px-3 py-1.5 rounded-full">
                          VERIFIED
                        </div>
                        <div className="text-xs font-bold bg-muted text-foreground px-3 py-1.5 rounded-full">
                          INSURED
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Text Content - Right */}
            <div className="order-1 md:order-2 space-y-6 text-background">
              <h2 className="text-[2rem] sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tighter">
                Strictly Vetted Trades.
              </h2>
              <p className="text-lg md:text-xl text-background/80 leading-relaxed">
                Skip the directory lottery. Our network is invite-only, ensuring you match with insured, qualified professionals every time.
              </p>
              
              {/* The Specs List */}
              <div className="space-y-3 pt-4">
                <div className="font-bold text-background mb-3">Vetting Checks:</div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                  <span className="text-background font-medium">Public Liability Insurance</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                  <span className="text-background font-medium">Gas Safe/NICEIC ID</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                  <span className="text-background font-medium">Solvency Check</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                  <span className="text-background font-medium">Review Verification</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: ASSETS - THE YELLOW CARD */}
      <section className="py-12 md:py-16 px-4 md:px-10 max-w-[1400px] mx-auto">
        <div className="bg-accent rounded-[32px] p-8 md:p-12 lg:p-16 shadow-xl">
          {/* Text Content - Top */}
          <div className="text-center space-y-6 mb-12">
            <h2 className="text-[2rem] sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tighter text-accent-foreground">
              Due Diligence Defense.
            </h2>
            <p className="text-lg md:text-xl text-accent-foreground/80 leading-relaxed max-w-3xl mx-auto">
              Every receipt, warranty, and certificate stored securely. Searchable by voice or tag.
            </p>
          </div>
          
          {/* Visual - File Grid - Bottom Full Width */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {/* File Card 1 */}
            <div className="bg-background rounded-[24px] p-6 text-center space-y-4 border-2 border-foreground/10">
              <div className="w-16 h-16 bg-accent-foreground/10 rounded-2xl flex items-center justify-center mx-auto">
                <FileText className="w-8 h-8 text-accent-foreground" />
              </div>
              <div>
                <div className="font-bold text-sm text-foreground mb-1">Boiler Warranty</div>
                <div className="text-xs text-muted-foreground">PDF · 2.4 MB</div>
              </div>
            </div>
            
            {/* File Card 2 */}
            <div className="bg-background rounded-[24px] p-6 text-center space-y-4 border-2 border-foreground/10">
              <div className="w-16 h-16 bg-accent-foreground/10 rounded-2xl flex items-center justify-center mx-auto">
                <FileText className="w-8 h-8 text-accent-foreground" />
              </div>
              <div>
                <div className="font-bold text-sm text-foreground mb-1">Extension Plans</div>
                <div className="text-xs text-muted-foreground">PDF · 8.1 MB</div>
              </div>
            </div>
            
            {/* File Card 3 */}
            <div className="bg-background rounded-[24px] p-6 text-center space-y-4 border-2 border-foreground/10">
              <div className="w-16 h-16 bg-accent-foreground/10 rounded-2xl flex items-center justify-center mx-auto">
                <FileText className="w-8 h-8 text-accent-foreground" />
              </div>
              <div>
                <div className="font-bold text-sm text-foreground mb-1">Insurance Policy</div>
                <div className="text-xs text-muted-foreground">PDF · 1.2 MB</div>
              </div>
            </div>
            
            {/* File Card 4 */}
            <div className="bg-background rounded-[24px] p-6 text-center space-y-4 border-2 border-foreground/10">
              <div className="w-16 h-16 bg-accent-foreground/10 rounded-2xl flex items-center justify-center mx-auto">
                <Receipt className="w-8 h-8 text-accent-foreground" />
              </div>
              <div>
                <div className="font-bold text-sm text-foreground mb-1">Roof Repair</div>
                <div className="text-xs text-muted-foreground">JPG · 3.8 MB</div>
              </div>
            </div>
          </div>
          
          {/* Export Button */}
          <div className="text-center mt-8">
            <button className="bg-foreground text-background text-base md:text-lg font-bold px-8 md:px-10 py-4 md:py-5 rounded-full hover:opacity-90 transition-all inline-flex items-center gap-2">
              Export Digital Home Pack
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 5: THE LABS - ROADMAP */}
      <section className="py-12 md:py-24 px-4 md:px-10 max-w-[1400px] mx-auto">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-[2rem] sm:text-[2.5rem] md:text-[3rem] lg:text-[3.5rem] font-bold tracking-tighter mb-4">
            Coming Soon to the Platform
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {/* Lab Card 1: Smart Inventory */}
          <div className="bg-white border-2 border-foreground rounded-[32px] p-8 md:p-10 space-y-6 min-h-[320px] flex flex-col">
            <div className="w-14 h-14 bg-accent rounded-2xl flex items-center justify-center">
              <Video className="w-7 h-7 text-accent-foreground" />
            </div>
            <div className="flex-1">
              <h3 className="text-xl md:text-2xl lg:text-3xl font-bold tracking-tight mb-4 text-foreground">Smart Inventory</h3>
              <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                Video-based logging for insurance. Walk through your home and our AI catalogs everything.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 text-xs font-bold text-accent-foreground bg-accent px-4 py-2 rounded-full w-fit">
              COMING SOON
            </div>
          </div>

          {/* Lab Card 2: Council Tax */}
          <div className="bg-white border-2 border-foreground rounded-[32px] p-8 md:p-10 space-y-6 min-h-[320px] flex flex-col">
            <div className="w-14 h-14 bg-accent rounded-2xl flex items-center justify-center">
              <Receipt className="w-7 h-7 text-accent-foreground" />
            </div>
            <div className="flex-1">
              <h3 className="text-xl md:text-2xl lg:text-3xl font-bold tracking-tight mb-4 text-foreground">Council Tax</h3>
              <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                Direct billing integration. Check if you're overpaying, submit band challenges, and manage payments.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 text-xs font-bold text-accent-foreground bg-accent px-4 py-2 rounded-full w-fit">
              COMING SOON
            </div>
          </div>

          {/* Lab Card 3: Utility Switcher */}
          <div className="bg-white border-2 border-foreground rounded-[32px] p-8 md:p-10 space-y-6 min-h-[320px] flex flex-col">
            <div className="w-14 h-14 bg-accent rounded-2xl flex items-center justify-center">
              <Zap className="w-7 h-7 text-accent-foreground" />
            </div>
            <div className="flex-1">
              <h3 className="text-xl md:text-2xl lg:text-3xl font-bold tracking-tight mb-4 text-foreground">Utility Switcher</h3>
              <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                Auto-switch energy providers when better deals emerge. We monitor the market and handle the paperwork.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 text-xs font-bold text-accent-foreground bg-accent px-4 py-2 rounded-full w-fit">
              COMING SOON
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 px-4 md:px-10 max-w-[1400px] mx-auto">
        <div className="bg-foreground rounded-[32px] md:rounded-[48px] p-10 md:p-16 lg:p-20 text-center">
          <div className="space-y-6 md:space-y-8">
            <h2 className="text-[2rem] sm:text-3xl md:text-4xl lg:text-5xl xl:text-[4rem] font-bold tracking-tight text-background leading-[1.05]">
              Ready to upgrade<br />your homeownership?
            </h2>
            <p className="text-base md:text-lg lg:text-xl text-background/80 max-w-2xl mx-auto leading-relaxed font-medium">
              Join thousands of homeowners running their biggest asset on autopilot.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center pt-4">
              <Link to="/signup">
                <button className="bg-accent text-accent-foreground text-base md:text-lg font-bold px-8 md:px-10 py-4 md:py-5 rounded-full hover:opacity-90 transition-all flex items-center gap-2 mx-auto">
                  Sign up free forever
                  <ArrowRight className="w-5 h-5" />
                </button>
              </Link>
            </div>
            <p className="text-xs md:text-sm text-background/70 font-medium pt-2">
              No credit card required · Free forever · Cancel anytime
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-background pt-20 pb-10 px-6 md:px-10">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
            
            <div className="space-y-6">
              <div className="font-bold text-3xl tracking-tighter">Home+</div>
              <p className="text-background/70 text-sm max-w-xs">
                Your complete home management system. Maintenance, trades, documents - all sorted.
              </p>
              <button className="bg-white text-black inline-flex items-center gap-3 px-5 py-3 rounded-xl hover:bg-white/90 transition-colors">
                <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
                </svg>
                <div className="text-left">
                  <div className="text-[10px] font-medium">Download on the</div>
                  <div className="text-lg font-semibold -mt-1">App Store</div>
                </div>
              </button>
            </div>

            <div>
              <h4 className="font-bold mb-6 text-background/70 uppercase text-xs tracking-widest">Product</h4>
              <ul className="space-y-4 text-sm font-medium">
                <li><Link to="/platform" className="hover:text-accent transition-colors">Platform</Link></li>
                <li><a href="#" className="hover:text-accent transition-colors">Trades</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-6 text-background/70 uppercase text-xs tracking-widest">Company</h4>
              <ul className="space-y-4 text-sm font-medium">
                <li><Link to="/blog" className="hover:text-accent transition-colors">Blog</Link></li>
                <li><a href="#" className="hover:text-accent transition-colors">Contact</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-6 text-background/70 uppercase text-xs tracking-widest">Legal</h4>
              <ul className="space-y-4 text-sm font-medium">
                <li><Link to="/privacy" className="hover:text-accent transition-colors">Privacy</Link></li>
                <li><Link to="/terms" className="hover:text-accent transition-colors">Terms</Link></li>
                <li><Link to="/cookie-policy" className="hover:text-accent transition-colors">Cookie Policy</Link></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-background/20 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-background/70">
            <p>© 2025 Home Plus Ltd. All rights reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0 font-bold">
              <span>TWITTER</span>
              <span>LINKEDIN</span>
              <span>INSTAGRAM</span>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
};

export default Platform;
