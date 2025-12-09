import React from 'react';
import { ArrowRight, Star, Check, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Navigation } from '@/components/Navigation';
import heroDashboard from '@/assets/hero-dashboard.jpg';
import ipadMaintenanceCalendar from '@/assets/ipad-maintenance-calendar.png';
import appScreenshot from '@/assets/app-screenshot.png';
const Index = () => {
  const scrollContainerRef = React.useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = React.useState(false);
  const [canScrollRight, setCanScrollRight] = React.useState(true);
  const checkScrollPosition = () => {
    const container = scrollContainerRef.current;
    if (!container) return;
    setCanScrollLeft(container.scrollLeft > 10);
    setCanScrollRight(container.scrollLeft < container.scrollWidth - container.clientWidth - 10);
  };
  const scrollLeft = () => {
    scrollContainerRef.current?.scrollBy({
      left: -400,
      behavior: 'smooth'
    });
  };
  const scrollRight = () => {
    scrollContainerRef.current?.scrollBy({
      left: 400,
      behavior: 'smooth'
    });
  };
  React.useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;
    checkScrollPosition();
    container.addEventListener('scroll', checkScrollPosition);
    window.addEventListener('resize', checkScrollPosition);
    return () => {
      container.removeEventListener('scroll', checkScrollPosition);
      window.removeEventListener('resize', checkScrollPosition);
    };
  }, []);
  return <div className="min-h-screen bg-background text-foreground font-sans selection:bg-accent selection:text-accent-foreground">
      
      {/* --- NAVIGATION (The Floating Pill) --- */}
      <Navigation />

      {/* --- HERO SECTION (Impact Header) --- */}
      <section className="min-h-[calc(100vh-80px)] md:min-h-0 pt-32 md:pt-40 pb-12 md:pb-20 px-4 md:px-10 max-w-[1400px] mx-auto flex flex-col">
        <div className="grid lg:grid-cols-2 gap-10 md:gap-16 items-center flex-1">
          
          {/* Left: Typography */}
          <div className="space-y-6 md:space-y-8">
            <h1 className="text-[2.5rem] sm:text-[3.5rem] md:text-[5rem] leading-[0.95] font-bold tracking-[-0.04em]">
              A Smarter Way<br />to Look After<br />Your Home
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground max-w-md leading-relaxed font-medium tracking-tight">
              Everything your home needs — in one organised place. <span className="font-bold text-foreground">Forever free.</span>
            </p>

            <div className="flex flex-col sm:flex-row gap-3 md:gap-4 pt-2">
              <button className="bg-foreground text-background text-base md:text-lg font-bold px-8 md:px-10 py-4 md:py-5 rounded-full hover:opacity-90 transition-all flex items-center justify-center">
                Get Started Free
              </button>
              <button className="bg-card border border-border text-foreground text-base md:text-lg font-bold px-8 md:px-10 py-4 md:py-5 rounded-full hover:bg-muted transition-all flex items-center justify-center">
                How it works
              </button>
            </div>
            
            <p className="text-xs md:text-sm text-muted-foreground font-medium text-center md:text-left pl-0 md:pl-2">
              No credit card required · Free forever · Cancel anytime
            </p>
          </div>

          {/* Right: Phone Mockup */}
          <div className="relative h-[500px] md:h-[600px] lg:h-[700px] flex items-center justify-center mt-8 lg:mt-0">
            {/* Background Blob */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-accent/20 rounded-full blur-3xl"></div>
            
            {/* Phone Frame */}
            <div className="relative scale-75 sm:scale-90 md:scale-100">
              {/* Phone Device Frame */}
              <div className="relative w-[280px] md:w-[320px] h-[570px] md:h-[650px] bg-foreground rounded-[40px] md:rounded-[48px] p-2.5 md:p-3 shadow-2xl">
                {/* Screen */}
                <div className="w-full h-full bg-background rounded-[32px] md:rounded-[40px] overflow-hidden relative">
                  {/* Notch */}
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 md:w-40 h-6 md:h-7 bg-foreground rounded-b-2xl md:rounded-b-3xl z-10"></div>
                  
                  {/* Screen Content - App Screenshot */}
                  <img src={appScreenshot} alt="Home+ App Dashboard" className="w-full h-full object-cover" />
                </div>
              </div>
              
              {/* Floating Elements - Hidden on mobile */}
              <div className="hidden md:block absolute -right-6 top-1/4 bg-card border border-border rounded-2xl p-4 shadow-xl animate-[float_3s_ease-in-out_infinite]">
                <div className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Next Task</div>
                <div className="text-lg font-bold mt-1">Boiler Service</div>
                <div className="text-xs font-bold mt-1 text-teal-950">Due in 30 days</div>
              </div>
              
              <div className="hidden md:block absolute -left-6 bottom-1/4 bg-card border border-border rounded-2xl p-4 shadow-xl animate-[float_3s_ease-in-out_infinite] animation-delay-1000">
                <div className="text-xs font-bold text-muted-foreground uppercase tracking-wider">​Upload Docs here </div>
                <div className="text-2xl font-bold mt-1 text-primary">​Insurance Certs </div>
                <div className="text-xs text-muted-foreground font-medium mt-1">Upload here </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- WHAT IS HOME+ SECTION --- */}
      <section className="py-12 md:py-20 px-4 md:px-10 max-w-[1400px] mx-auto">
        <div className="bg-card border border-border rounded-[32px] p-8 md:p-16">
          <h2 className="text-[2rem] md:text-[3rem] font-bold tracking-tight text-center mb-10 md:mb-16">
            What Is Home+?
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-start">
            {/* Left: Intro Text */}
            <div className="space-y-5 md:space-y-6">
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                Home+ is the easier way to run your home. It keeps track of your essential maintenance, reminders, documents, and repairs — all in one organised place.
              </p>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                No more guessing, forgetting, or juggling multiple apps and paperwork. Home+ helps you stay on top of everything your home needs, including boiler servicing, electrics, appliance care, garden upkeep, and safety checks — with trusted local trades ready when you need them.
              </p>
              <p className="text-lg md:text-xl font-bold tracking-tight mt-2">
                With Home+, you can:
              </p>
            </div>

            {/* Right: Bullet Points */}
            <div>
              <ul className="space-y-4">
                <li className="flex items-start gap-4">
                  <div className="w-6 h-6 md:w-7 md:h-7 bg-accent rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-4 h-4 md:w-5 md:h-5 text-accent-foreground" strokeWidth={3} />
                  </div>
                  <span className="text-base md:text-lg text-foreground leading-relaxed"><span className="font-bold">Stay organised</span> with a personalised maintenance plan tailored to your home</span>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-6 h-6 md:w-7 md:h-7 bg-accent rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-4 h-4 md:w-5 md:h-5 text-accent-foreground" strokeWidth={3} />
                  </div>
                  <span className="text-base md:text-lg text-foreground leading-relaxed"><span className="font-bold">Never miss a safety check</span> thanks to smart reminders for boilers, electrics, alarms, and more</span>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-6 h-6 md:w-7 md:h-7 bg-accent rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-4 h-4 md:w-5 md:h-5 text-accent-foreground" strokeWidth={3} />
                  </div>
                  <span className="text-base md:text-lg text-foreground leading-relaxed"><span className="font-bold">Book trusted, vetted trades</span> quickly and confidently when something needs doing</span>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-6 h-6 md:w-7 md:h-7 bg-accent rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-4 h-4 md:w-5 md:h-5 text-accent-foreground" strokeWidth={3} />
                  </div>
                  <span className="text-base md:text-lg text-foreground leading-relaxed"><span className="font-bold">Store all documents</span> — certificates, warranties, receipts — in a secure digital vault</span>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-6 h-6 md:w-7 md:h-7 bg-accent rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-4 h-4 md:w-5 md:h-5 text-accent-foreground" strokeWidth={3} />
                  </div>
                  <span className="text-base md:text-lg text-foreground leading-relaxed"><span className="font-bold">Avoid costly surprises</span> by staying ahead of repairs and essential upkeep</span>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-6 h-6 md:w-7 md:h-7 bg-accent rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-4 h-4 md:w-5 md:h-5 text-accent-foreground" strokeWidth={3} />
                  </div>
                  <span className="text-base md:text-lg text-foreground leading-relaxed"><span className="font-bold">See your whole home at a glance</span> through a simple, easy-to-use dashboard</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* --- FEATURES SECTION (Horizontal Carousel) --- */}
      <section className="py-8 md:py-10 px-4 md:px-10 max-w-[1400px] mx-auto">
        
        {/* Section Header */}
        <div className="mb-8 md:mb-12">
          <div className="text-xs md:text-sm font-bold text-muted-foreground uppercase tracking-wider mb-3 md:mb-4">
            OUR FEATURES
          </div>
          <h2 className="text-[2rem] md:text-[3rem] font-bold tracking-tight mb-4 md:mb-6">
            Everything your home needs — organised in one place
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-[600px]">
            Home+ brings clarity to homeownership. Track maintenance, book trusted trades, and keep all documents safe — all from one simple platform.
          </p>
        </div>

        {/* Horizontal Scrollable Carousel */}
        <div className="relative -mx-4 md:mx-0">
          <div ref={scrollContainerRef} className="overflow-x-auto scrollbar-hide snap-x snap-mandatory px-4 md:px-0">
            <div className="flex gap-4 md:gap-6 pb-4">
              
              {/* Card 1: Black (Instant Trusted Trades) */}
              <div className="bg-foreground text-background p-6 md:p-10 rounded-[24px] md:rounded-[32px] flex flex-col justify-between min-h-[380px] md:min-h-[420px] w-[85vw] md:w-[calc(33.333%-1rem)] flex-shrink-0 snap-center group cursor-pointer">
                <div>
                  <div className="w-12 md:w-14 h-12 md:h-14 bg-accent rounded-xl md:rounded-2xl flex items-center justify-center mb-4 md:mb-6">
                    <span className="text-accent-foreground font-bold text-xl md:text-2xl">​1</span>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold tracking-tight mb-3 md:mb-4">Trusted Local Trades</h3>
                  <p className="text-muted-foreground leading-relaxed text-base md:text-lg">
                    Book reliable pros, without the hassle. Get matched with vetted, insured tradespeople in seconds. Compare availability and book with confidence 
                  </p>
                </div>
                <div className="flex items-center gap-2 font-bold text-accent text-sm md:text-base mt-4 md:mt-0">
                  Find a pro <ArrowRight className="w-4 md:w-5 h-4 md:h-5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>

              {/* Card 2: White (Maintenance Autopilot) */}
              <div className="bg-card border border-border p-6 md:p-10 rounded-[24px] md:rounded-[32px] flex flex-col justify-between min-h-[380px] md:min-h-[420px] w-[85vw] md:w-[calc(33.333%-1rem)] flex-shrink-0 snap-center group cursor-pointer relative overflow-hidden">
                <div className="relative z-10">
                  <div className="w-12 md:w-14 h-12 md:h-14 bg-muted rounded-xl md:rounded-2xl flex items-center justify-center mb-4 md:mb-6">
                    <Check className="text-foreground w-5 md:w-6 h-5 md:h-6" />
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold tracking-tight mb-3 md:mb-4">Smart Home </h3>
                  <p className="text-muted-foreground leading-relaxed text-base md:text-lg">
                    Your home, looked after automatically. 
Home+ builds a personalised maintenance plan,  from boiler servicing to safety checks, nothing gets forgotten.
                  </p>
                </div>
                <div className="absolute bottom-0 right-0 w-32 md:w-40 h-32 md:h-40 bg-accent/20 rounded-tl-[80px] md:rounded-tl-[100px]"></div>
              </div>

              {/* Card 3: Yellow (Smart Document Vault) */}
              <div className="bg-accent p-6 md:p-10 rounded-[24px] md:rounded-[32px] flex flex-col justify-between min-h-[380px] md:min-h-[420px] w-[85vw] md:w-[calc(33.333%-1rem)] flex-shrink-0 snap-center group cursor-pointer">
                <div>
                  <div className="w-12 md:w-14 h-12 md:h-14 bg-foreground rounded-xl md:rounded-2xl flex items-center justify-center mb-4 md:mb-6">
                    <span className="text-background font-bold text-lg md:text-xl">Doc</span>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-accent-foreground mb-3 md:mb-4">Home Document Vault</h3>
                  <p className="text-accent-foreground/80 leading-relaxed text-base md:text-lg">
                    All your paperwork, stored for you. Keep every certificate, warranty, report, and receipt organised and accessible. When it’s time to service, repair, or sell — everything you need is already in one place.
                  </p>
                </div>
                <div className="flex items-center gap-2 font-bold text-accent-foreground text-sm md:text-base mt-4 md:mt-0">
                  Open Vault <ArrowRight className="w-4 md:w-5 h-4 md:h-5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>

              {/* Card 4: Light Grey (Track Property Value) - NEW */}
              <div className="bg-card border border-border p-6 md:p-10 rounded-[24px] md:rounded-[32px] flex flex-col justify-between min-h-[380px] md:min-h-[420px] w-[85vw] md:w-[calc(33.333%-1rem)] flex-shrink-0 snap-center group cursor-pointer relative overflow-hidden">
                <div className="relative z-10">
                  <div className="w-12 md:w-14 h-12 md:h-14 bg-muted rounded-xl md:rounded-2xl flex items-center justify-center mb-4 md:mb-6">
                    <ArrowUpRight className="text-foreground w-5 md:w-6 h-5 md:h-6" />
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold tracking-tight mb-3 md:mb-4">Track Property Value</h3>
                  <p className="text-muted-foreground leading-relaxed text-base md:text-lg">
                    See how maintenance adds to your home's value. Watch your net worth grow.
                  </p>
                </div>
                <div className="absolute bottom-0 right-0 w-32 md:w-40 h-32 md:h-40 bg-primary/10 rounded-tl-[80px] md:rounded-tl-[100px]"></div>
              </div>

            </div>
          </div>
          
          {/* Navigation Arrows */}
          <div className="flex items-center justify-end gap-2 mt-6 px-4 md:px-0">
            <button onClick={scrollLeft} disabled={!canScrollLeft} className={`w-10 h-10 md:w-12 md:h-12 rounded-full border-2 border-border bg-card flex items-center justify-center transition-all ${canScrollLeft ? 'hover:bg-muted cursor-pointer' : 'opacity-30 cursor-not-allowed'}`} aria-label="Scroll left">
              <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
            </button>
            <button onClick={scrollRight} disabled={!canScrollRight} className={`w-10 h-10 md:w-12 md:h-12 rounded-full border-2 border-border bg-card flex items-center justify-center transition-all ${canScrollRight ? 'hover:bg-muted cursor-pointer' : 'opacity-30 cursor-not-allowed'}`} aria-label="Scroll right">
              <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
            </button>
          </div>
        </div>
      </section>

      {/* --- STICKY SCROLL SECTION (Features) --- */}
      <section className="py-12 md:py-20 px-4 md:px-10 max-w-[1400px] mx-auto">
        <div className="grid md:grid-cols-2 gap-12 md:gap-20">
          
          {/* Sticky Image Side */}
          <div className="relative">
            <div className="md:sticky md:top-32 h-[300px] md:h-[600px] bg-muted rounded-[24px] md:rounded-[40px] border border-border overflow-hidden flex items-center justify-center mb-8 md:mb-0">
               <img src={ipadMaintenanceCalendar} alt="Home+ Maintenance Calendar iPad Preview" className="w-full h-full object-cover" />
            </div>
          </div>

          {/* Scrolling Text Side */}
          <div className="space-y-16 md:space-y-32 py-6 md:py-10">
            
            {/* Item 1: Legal & Safety Sorted */}
            <div className="space-y-4 md:space-y-6">
              <h2 className="text-[2rem] sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tighter">A Complete Digital Record of Your Home</h2>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                Every certificate, warranty, receipt, and maintenance job is automatically organised in your Home+ Vault. When you move, export a polished digital pack buyers trust — instant proof of a well-maintained home.
              </p>
              <button className="font-bold text-sm md:text-base underline decoration-2 underline-offset-4 hover:text-muted-foreground">View sample sale pack →</button>
            </div>

            {/* Item 2: Prevent £3,400 yearly losses */}
            <div className="space-y-4 md:space-y-6">
              <h2 className="text-[2rem] sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tighter">Stay Safe &amp; Fully Compliant</h2>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                Home+ tracks every essential safety task your home needs — from boiler servicing and electrics to alarms and annual checks. We keep you on schedule so your home stays safe and insurance remains valid.
              </p>
              <button className="font-bold text-sm md:text-base underline decoration-2 underline-offset-4 hover:text-muted-foreground">Learn more about reminders →</button>
            </div>

            {/* Item 3: Know before it breaks */}
            <div className="space-y-4 md:space-y-6">
              <h2 className="text-[2rem] sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tighter">Know What Needs Doing Before It Fails</h2>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                With smart insights based on your home’s age and history, Home+ highlights risks early — like boilers approaching failure or overdue electrical checks. Fix problems before they become expensive surprises.
              </p>
              <button className="font-bold text-sm md:text-base underline decoration-2 underline-offset-4 hover:text-muted-foreground">See how Home+ predicts risk →</button>
            </div>

            {/* Item 4: The 'One-Click' Sale Pack */}
            <div className="space-y-4 md:space-y-6">
              <h2 className="text-[2rem] sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tighter">Avoid Expensive Emergencies</h2>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                Unexpected breakdowns cost 3–4× more than planned maintenance. Home+ helps you spot issues early, stay ahead of repairs, and prevent the annual £3,000+ homeowners lose to avoidable emergencies.
              </p>
              <button className="font-bold text-sm md:text-base underline decoration-2 underline-offset-4 hover:text-muted-foreground">See savings breakdown →</button>
            </div>

          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-12 md:py-20 px-4 md:px-10 max-w-[1400px] mx-auto">
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-start">
          {/* Left: Heading */}
          <div className="space-y-4 md:space-y-6 md:sticky md:top-32">
            <h2 className="text-[2rem] md:text-[3rem] font-bold tracking-tighter leading-[0.95]">
              Questions?<br />We've got answers.
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed font-medium">
              Everything you need to know about Home+. Can't find what you're looking for? Contact our team.
            </p>
          </div>

          {/* Right: Accordion */}
          <div className="space-y-3 md:space-y-4">
            <Accordion type="single" collapsible className="space-y-3 md:space-y-4">
              <AccordionItem value="item-1" className="bg-card border border-border rounded-[24px] md:rounded-[32px] px-5 md:px-8 py-2">
                <AccordionTrigger className="text-lg md:text-xl lg:text-2xl font-bold tracking-tight hover:no-underline text-left">
                  Is Home+ really free? What's the catch?
                </AccordionTrigger>
                <AccordionContent className="text-base md:text-lg text-muted-foreground leading-relaxed pt-2 pb-4">
                  Yes, free forever. We earn a small commission from the tradespeople when you book a job. You get the same fair price; we get paid by the pros.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-2" className="bg-card border border-border rounded-[24px] md:rounded-[32px] px-5 md:px-8 py-2">
                <AccordionTrigger className="text-lg md:text-xl lg:text-2xl font-bold tracking-tight hover:no-underline text-left">
                  Are the tradespeople actually vetted?
                </AccordionTrigger>
                <AccordionContent className="text-base md:text-lg text-muted-foreground leading-relaxed pt-2 pb-4">
                  Rigorously. We check public liability insurance, trade qualifications (like Gas Safe), and business history. We do the vetting so you don't have to.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-3" className="bg-card border border-border rounded-[24px] md:rounded-[32px] px-5 md:px-8 py-2">
                <AccordionTrigger className="text-lg md:text-xl lg:text-2xl font-bold tracking-tight hover:no-underline text-left">
                  Do I have to set up the calendar manually?
                </AccordionTrigger>
                <AccordionContent className="text-base md:text-lg text-muted-foreground leading-relaxed pt-2 pb-4">
                  No. Your home comes with a pre-loaded 'UK Standard' maintenance schedule (Boiler, EICR, Gutters). You just tweak the dates.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-4" className="bg-card border border-border rounded-[24px] md:rounded-[32px] px-5 md:px-8 py-2">
                <AccordionTrigger className="text-lg md:text-xl lg:text-2xl font-bold tracking-tight hover:no-underline text-left">
                  Who owns my data? Can I export it?
                </AccordionTrigger>
                <AccordionContent className="text-base md:text-lg text-muted-foreground leading-relaxed pt-2 pb-4">
                  You do. It's your asset. You can download your entire 'Digital Home Pack' in one click whenever you want to sell.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-5" className="bg-card border border-border rounded-[24px] md:rounded-[32px] px-5 md:px-8 py-2">
                <AccordionTrigger className="text-lg md:text-xl lg:text-2xl font-bold tracking-tight hover:no-underline text-left">
                  Can I manage multiple properties?
                </AccordionTrigger>
                <AccordionContent className="text-base md:text-lg text-muted-foreground leading-relaxed pt-2 pb-4">
                  Not yet, but it is coming soon. We are building a dedicated landlord dashboard to manage portfolios under one login.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </section>

      {/* Resources Section - Bento Grid */}
      <section className="py-12 md:py-20 px-4 md:px-10 max-w-[1400px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 md:mb-12">
          <h2 className="text-[2rem] md:text-[3rem] font-bold tracking-tighter leading-none">Latest Insights</h2>
          <Link to="/blog" className="font-bold text-base md:text-lg underline decoration-2 underline-offset-4 mb-2 mt-2 md:mt-0">View all articles</Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {/* Featured Large Card */}
          <Link to="/blog/1" className="md:col-span-2 bg-primary text-primary-foreground p-6 md:p-10 rounded-[24px] md:rounded-[32px] flex flex-col justify-between min-h-[400px] md:min-h-[500px] group hover:scale-[1.02] transition-transform duration-300">
            <div>
              <div className="inline-flex items-center gap-2 bg-primary-foreground/20 backdrop-blur-sm px-3 md:px-4 py-1.5 md:py-2 rounded-full text-xs md:text-sm font-bold mb-4 md:mb-6">
                Featured · Guides
              </div>
              <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-4 md:mb-6 leading-tight">
                DIY vs Professional: UK Jobs to Never Ignore
              </h3>
              <p className="text-base md:text-lg leading-relaxed opacity-90 mb-6 md:mb-8">
                Learn which home repairs you can tackle yourself and which ones require a licensed professional. Get it wrong and you could void your insurance.
              </p>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 md:gap-3">
                <div className="w-10 md:w-12 h-10 md:h-12 bg-primary-foreground/20 rounded-full flex items-center justify-center font-bold text-base md:text-lg">
                  H+
                </div>
                <div>
                  <div className="font-bold text-xs md:text-sm">Home+ Team</div>
                  <div className="text-xs md:text-sm opacity-70">7 Jan 2025 · 8 min read</div>
                </div>
              </div>
              <div className="w-10 md:w-12 h-10 md:h-12 bg-primary-foreground/20 rounded-full flex items-center justify-center group-hover:translate-x-1 transition-transform">
                <ArrowRight className="w-4 md:w-5 h-4 md:h-5" />
              </div>
            </div>
          </Link>

          {/* Card 2 */}
          <Link to="/blog/1" className="bg-card border border-border p-6 md:p-8 rounded-[24px] md:rounded-[32px] flex flex-col justify-between min-h-[380px] md:min-h-[500px] group hover:bg-muted transition-colors duration-300">
            <div>
              <div className="inline-flex items-center gap-2 bg-accent/10 px-2.5 md:px-3 py-1 md:py-1.5 rounded-full text-xs font-bold text-accent-foreground mb-3 md:mb-4">
                Finance
              </div>
              <h3 className="text-xl md:text-2xl lg:text-3xl font-bold tracking-tight mb-3 md:mb-4 leading-tight">
                How Much Does Home Maintenance Actually Cost?
              </h3>
              <p className="text-muted-foreground leading-relaxed text-sm md:text-base">
                The real numbers behind UK home ownership. Budget properly and avoid nasty surprises.
              </p>
            </div>
            <div className="flex items-center justify-between pt-4 md:pt-6 border-t border-border">
              <div className="text-xs md:text-sm font-medium text-muted-foreground">5 Dec 2024</div>
              <div className="w-7 md:w-8 h-7 md:h-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground opacity-0 group-hover:opacity-100 transition-opacity">
                <ArrowRight className="w-3.5 md:w-4 h-3.5 md:h-4" />
              </div>
            </div>
          </Link>

          {/* Card 3 */}
          <Link to="/blog/1" className="bg-card border border-border p-6 md:p-8 rounded-[24px] md:rounded-[32px] flex flex-col justify-between min-h-[320px] md:min-h-[400px] group hover:bg-muted transition-colors duration-300">
            <div>
              <div className="inline-flex items-center gap-2 bg-accent/10 px-2.5 md:px-3 py-1 md:py-1.5 rounded-full text-xs font-bold text-accent-foreground mb-3 md:mb-4">
                Planning
              </div>
              <h3 className="text-xl md:text-2xl lg:text-3xl font-bold tracking-tight mb-3 md:mb-4 leading-tight">
                The Ultimate Home Maintenance Checklist
              </h3>
              <p className="text-muted-foreground leading-relaxed text-sm md:text-base">
                Never miss a critical task. Our seasonal guide keeps your home in perfect condition.
              </p>
            </div>
            <div className="flex items-center justify-between pt-4 md:pt-6 border-t border-border">
              <div className="text-xs md:text-sm font-medium text-muted-foreground">4 Nov 2024</div>
              <div className="w-7 md:w-8 h-7 md:h-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground opacity-0 group-hover:opacity-100 transition-opacity">
                <ArrowRight className="w-3.5 md:w-4 h-3.5 md:h-4" />
              </div>
            </div>
          </Link>

          {/* Card 4 */}
          <Link to="/blog/1" className="md:col-span-2 bg-accent text-accent-foreground p-6 md:p-10 rounded-[24px] md:rounded-[32px] flex flex-col justify-between min-h-[320px] md:min-h-[400px] group hover:scale-[1.02] transition-transform duration-300">
            <div>
              <div className="inline-flex items-center gap-2 bg-primary/10 px-3 md:px-4 py-1.5 md:py-2 rounded-full text-xs md:text-sm font-bold mb-4 md:mb-6">
                Insights
              </div>
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight mb-4 md:mb-6 leading-tight">
                Why Property Value Drops Without Records
              </h3>
              <p className="text-base md:text-lg leading-relaxed mb-6 md:mb-8">
                Missing documentation can slash your home's value by thousands. Here's what buyers and mortgage lenders actually look for.
              </p>
            </div>
            <div className="flex items-center justify-between">
              <div className="text-xs md:text-sm font-bold">11 Sept 2024 · 6 min read</div>
              <div className="w-8 md:w-10 h-8 md:h-10 bg-primary rounded-full flex items-center justify-center text-primary-foreground group-hover:translate-x-1 transition-transform">
                <ArrowRight className="w-4 md:w-5 h-4 md:h-5" />
              </div>
            </div>
          </Link>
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
              <button className="bg-white text-black inline-flex items-center gap-3 px-5 py-3 rounded-xl hover:bg-white/90 transition-colors">
                <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
                </svg>
                <div className="text-left">
                  <div className="text-[10px] font-medium">Download on the</div>
                  <div className="text-lg font-semibold -mt-1">App Store</div>
                </div>
              </button>
            </div>

            <div>
              <h4 className="font-bold mb-6 text-muted-foreground uppercase text-xs tracking-widest">Product</h4>
              <ul className="space-y-4 text-sm font-medium">
                <li><a href="#" className="hover:text-accent transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-accent transition-colors">Trades</a></li>
                <li><Link to="/tunbridge-wells-boiler" className="hover:text-accent transition-colors">New Boiler - Tunbridge Wells</Link></li>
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
          
          <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-muted-foreground">
            <p>© 2025 Home Plus Ltd. All rights reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0 font-bold">
              <span>TWITTER</span>
              <span>LINKEDIN</span>
              <span>INSTAGRAM</span>
            </div>
          </div>
        </div>
      </footer>

    </div>;
};
export default Index;