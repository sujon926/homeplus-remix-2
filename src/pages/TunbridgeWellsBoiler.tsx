import { Navigation } from '@/components/Navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Check, MapPin, Phone, Mail, Clock } from 'lucide-react';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Helmet } from 'react-helmet-async';
import appScreenshot from '@/assets/app-screenshot.png';

const TunbridgeWellsBoiler = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    postcode: '',
    propertyType: '',
    boilerType: '',
    urgency: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Form validation
    if (!formData.name || !formData.email || !formData.phone || !formData.postcode) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive"
      });
      return;
    }

    // Here you would typically send to your backend/API
    console.log('Form submitted:', formData);
    
    toast({
      title: "Enquiry Submitted!",
      description: "We'll get back to you within 24 hours with your free quote.",
    });

    // Reset form
    setFormData({
      name: '',
      email: '',
      phone: '',
      postcode: '',
      propertyType: '',
      boilerType: '',
      urgency: '',
      message: ''
    });
  };

  return (
    <>
      <Helmet>
        <title>New Boiler Installation Tunbridge Wells | Free Quotes | Home+</title>
        <meta name="description" content="Get free quotes for new boiler installation in Tunbridge Wells. Gas Safe registered engineers. Competitive prices on combi, system & conventional boilers. Book today." />
        <meta name="keywords" content="new boiler Tunbridge Wells, boiler installation Tunbridge Wells, boiler replacement Tunbridge Wells, gas safe engineer Tunbridge Wells" />
        <link rel="canonical" href="https://yourdomain.com/tunbridge-wells-boiler" />
      </Helmet>

      <div className="min-h-screen bg-background text-foreground font-sans">
        <Navigation />

        {/* Hero Section */}
        <section className="min-h-[calc(100vh-80px)] md:min-h-0 pt-32 md:pt-40 pb-12 md:pb-20 px-4 md:px-10 max-w-[1400px] mx-auto flex flex-col">
          <div className="grid lg:grid-cols-2 gap-10 md:gap-16 items-center flex-1">
            
            {/* Left: Typography */}
            <div className="space-y-6 md:space-y-8">
              <div className="inline-flex items-center gap-2 bg-accent/20 px-4 py-2 rounded-full text-sm font-bold text-accent-foreground">
                <MapPin className="w-4 h-4" />
                Serving Tunbridge Wells
              </div>
              
              <h1 className="text-[2.5rem] sm:text-[3.5rem] md:text-[5rem] leading-[0.95] font-bold tracking-[-0.04em]">
                New Boiler Installation in <span className="text-primary">Tunbridge Wells</span>
              </h1>
              
              <p className="text-lg md:text-xl text-muted-foreground max-w-md leading-relaxed font-medium tracking-tight">
                Get free, no-obligation quotes from Gas Safe registered engineers. Compare prices on combi, system, and conventional boilers. <span className="font-bold text-foreground">Fast installation with full warranties.</span>
              </p>

              <ul className="space-y-3">
                {[
                  'Gas Safe registered engineers',
                  'Free quotes within 24 hours',
                  'Finance options available',
                  'Up to 10-year warranty',
                  'Same-day emergency service'
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3">
                    <div className="w-5 h-5 bg-accent rounded-full flex items-center justify-center flex-shrink-0">
                      <Check className="w-3 h-3 text-accent-foreground" strokeWidth={3} />
                    </div>
                    <span className="text-foreground font-medium">{item}</span>
                  </li>
                ))}
              </ul>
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
                
                {/* Floating Elements */}
                <div className="hidden md:block absolute -right-6 top-1/4 bg-card border border-border rounded-2xl p-4 shadow-xl animate-[float_3s_ease-in-out_infinite]">
                  <div className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Next Service</div>
                  <div className="text-lg font-bold mt-1">Boiler Check</div>
                  <div className="text-xs font-bold mt-1 text-teal-950">Book Now</div>
                </div>
                
                <div className="hidden md:block absolute -left-6 bottom-1/4 bg-card border border-border rounded-2xl p-4 shadow-xl animate-[float_3s_ease-in-out_infinite] animation-delay-1000">
                  <div className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Trusted Trades</div>
                  <div className="text-2xl font-bold mt-1 text-primary">Gas Safe</div>
                  <div className="text-xs text-muted-foreground font-medium mt-1">Vetted Engineers</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Enquiry Form Section */}
        <section className="py-16 md:py-24 px-4 md:px-10 max-w-[1400px] mx-auto">
          <div className="bg-card border border-border rounded-[32px] p-8 md:p-10 shadow-xl max-w-2xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold mb-2">Get Your Free Quote</h2>
            <p className="text-muted-foreground mb-6">Fill in your details and we'll send you competitive quotes from trusted local engineers.</p>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name *</Label>
                  <Input
                    id="name"
                    placeholder="John Smith"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone *</Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="07XXX XXXXXX"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="postcode">Postcode *</Label>
                  <Input
                    id="postcode"
                    placeholder="TN1 1XX"
                    value={formData.postcode}
                    onChange={(e) => setFormData({ ...formData, postcode: e.target.value })}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label>Property Type</Label>
                  <RadioGroup value={formData.propertyType} onValueChange={(value) => setFormData({ ...formData, propertyType: value })}>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="house" id="house" />
                      <Label htmlFor="house" className="font-normal cursor-pointer">House</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="flat" id="flat" />
                      <Label htmlFor="flat" className="font-normal cursor-pointer">Flat/Apartment</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="bungalow" id="bungalow" />
                      <Label htmlFor="bungalow" className="font-normal cursor-pointer">Bungalow</Label>
                    </div>
                  </RadioGroup>
                </div>

                <div className="space-y-2">
                  <Label>Boiler Type Needed</Label>
                  <RadioGroup value={formData.boilerType} onValueChange={(value) => setFormData({ ...formData, boilerType: value })}>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="combi" id="combi" />
                      <Label htmlFor="combi" className="font-normal cursor-pointer">Combi Boiler</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="system" id="system" />
                      <Label htmlFor="system" className="font-normal cursor-pointer">System Boiler</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="conventional" id="conventional" />
                      <Label htmlFor="conventional" className="font-normal cursor-pointer">Conventional Boiler</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="unsure" id="unsure" />
                      <Label htmlFor="unsure" className="font-normal cursor-pointer">Not Sure</Label>
                    </div>
                  </RadioGroup>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Additional Details (Optional)</Label>
                  <Textarea
                    id="message"
                    placeholder="Tell us more about your requirements..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    rows={4}
                  />
                </div>

                <Button type="submit" className="w-full" size="lg">
                  Get My Free Quote
                </Button>

                <p className="text-xs text-muted-foreground text-center">
                  By submitting this form, you agree to our privacy policy. We'll only use your details to provide quotes.
                </p>
              </form>
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section className="py-16 md:py-24 px-4 md:px-10 max-w-[1400px] mx-auto bg-muted/30">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Why Choose Home+ for Your New Boiler?</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-card border border-border rounded-[24px] p-8 text-center">
              <div className="w-16 h-16 bg-accent rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Check className="w-8 h-8 text-accent-foreground" />
              </div>
              <h3 className="text-xl font-bold mb-3">Vetted Professionals</h3>
              <p className="text-muted-foreground">All engineers are Gas Safe registered, fully insured, and vetted by our team.</p>
            </div>

            <div className="bg-card border border-border rounded-[24px] p-8 text-center">
              <div className="w-16 h-16 bg-accent rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-accent-foreground" />
              </div>
              <h3 className="text-xl font-bold mb-3">Fast Response</h3>
              <p className="text-muted-foreground">Receive multiple quotes within 24 hours. Emergency installations available.</p>
            </div>

            <div className="bg-card border border-border rounded-[24px] p-8 text-center">
              <div className="w-16 h-16 bg-accent rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Phone className="w-8 h-8 text-accent-foreground" />
              </div>
              <h3 className="text-xl font-bold mb-3">Local Support</h3>
              <p className="text-muted-foreground">Based in Tunbridge Wells, we understand local requirements and building regulations.</p>
            </div>
          </div>
        </section>

        {/* Service Areas */}
        <section className="py-16 md:py-24 px-4 md:px-10 max-w-[1400px] mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-8">Areas We Cover</h2>
          <p className="text-lg text-muted-foreground text-center mb-12 max-w-2xl mx-auto">
            We provide new boiler installation services throughout Tunbridge Wells and surrounding areas including:
          </p>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto text-center">
            {[
              'Tunbridge Wells',
              'Southborough',
              'Pembury',
              'Rusthall',
              'Langton Green',
              'Speldhurst',
              'Bidborough',
              'Paddock Wood'
            ].map((area, idx) => (
              <div key={idx} className="bg-card border border-border rounded-xl p-4 font-medium hover:bg-muted transition-colors">
                {area}
              </div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-24 px-4 md:px-10 max-w-[1400px] mx-auto">
          <div className="bg-foreground text-background rounded-[32px] p-12 md:p-16 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Get Your Free Quote?</h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join hundreds of satisfied customers in Tunbridge Wells who have trusted us with their boiler installations.
            </p>
            <Button size="lg" variant="secondary" className="text-lg px-8 py-6" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              Get Started Now
            </Button>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-muted/50 border-t border-border py-12 px-4 md:px-10">
          <div className="max-w-[1400px] mx-auto text-center text-sm text-muted-foreground">
            <p>© 2025 Home Plus Ltd. All rights reserved.</p>
            <p className="mt-2">Gas Safe Register No. 123456 | Part of the Home+ Network</p>
          </div>
        </footer>
      </div>
    </>
  );
};

export default TunbridgeWellsBoiler;
