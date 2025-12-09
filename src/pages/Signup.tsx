import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowRight, Home, MapPin } from "lucide-react";
import { Navigation } from "@/components/Navigation";

export default function Signup() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    postcode: "",
    address: "",
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1) {
      setStep(2);
    } else {
      // Handle final submission
      console.log("Form submitted:", formData);
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Navigation */}
      <Navigation />

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center px-4 pt-32 pb-16">
        <div className="w-full max-w-[600px]">
          {/* Progress Indicator */}
          <div className="flex items-center justify-center gap-2 mb-12">
            <div
              className={`h-2 w-16 rounded-full transition-colors ${
                step >= 1 ? "bg-accent" : "bg-border"
              }`}
            />
            <div
              className={`h-2 w-16 rounded-full transition-colors ${
                step >= 2 ? "bg-accent" : "bg-border"
              }`}
            />
          </div>

          {/* Form Card */}
          <div className="bg-card border border-border rounded-[32px] p-8 md:p-12 shadow-sm">
            <form onSubmit={handleSubmit} className="space-y-8">
              {step === 1 ? (
                <>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                        <MapPin className="w-6 h-6 text-accent" />
                      </div>
                      <h1 className="text-4xl md:text-5xl font-bold tracking-tighter">
                        Enter your address
                      </h1>
                    </div>
                    <p className="text-lg text-muted-foreground">
                      Let's see if we can help power your home.
                    </p>
                  </div>

                  <div className="space-y-6">
                    <div className="space-y-2">
                      <Label
                        htmlFor="postcode"
                        className="text-base font-medium"
                      >
                        Postcode
                      </Label>
                      <Input
                        id="postcode"
                        placeholder="SW1A 1AA"
                        value={formData.postcode}
                        onChange={(e) =>
                          setFormData({ ...formData, postcode: e.target.value })
                        }
                        className="h-14 text-lg rounded-2xl border-2 focus-visible:ring-accent"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label
                        htmlFor="address"
                        className="text-base font-medium"
                      >
                        Full Address
                      </Label>
                      <Input
                        id="address"
                        placeholder="10 Downing Street"
                        value={formData.address}
                        onChange={(e) =>
                          setFormData({ ...formData, address: e.target.value })
                        }
                        className="h-14 text-lg rounded-2xl border-2 focus-visible:ring-accent"
                        required
                      />
                    </div>
                  </div>

                  <Button
                    type="submit"
                    className="w-full h-14 text-lg font-semibold rounded-2xl bg-accent text-accent-foreground hover:bg-accent/80"
                  >
                    Continue
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </>
              ) : (
                <>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                        <Home className="w-6 h-6 text-accent" />
                      </div>
                      <h1 className="text-4xl md:text-5xl font-bold tracking-tighter">
                        Your details
                      </h1>
                    </div>
                    <p className="text-lg text-muted-foreground">
                      Just a few more things to get started.
                    </p>
                  </div>

                  <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label
                          htmlFor="firstName"
                          className="text-base font-medium"
                        >
                          First Name
                        </Label>
                        <Input
                          id="firstName"
                          placeholder="John"
                          value={formData.firstName}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              firstName: e.target.value,
                            })
                          }
                          className="h-14 text-lg rounded-2xl border-2 focus-visible:ring-accent"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label
                          htmlFor="lastName"
                          className="text-base font-medium"
                        >
                          Last Name
                        </Label>
                        <Input
                          id="lastName"
                          placeholder="Doe"
                          value={formData.lastName}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              lastName: e.target.value,
                            })
                          }
                          className="h-14 text-lg rounded-2xl border-2 focus-visible:ring-accent"
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-base font-medium">
                        Email
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        className="h-14 text-lg rounded-2xl border-2 focus-visible:ring-accent"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phone" className="text-base font-medium">
                        Phone Number
                      </Label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="07123 456789"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        className="h-14 text-lg rounded-2xl border-2 focus-visible:ring-accent"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <Button
                      type="submit"
                      className="w-full h-14 text-lg font-semibold rounded-2xl bg-accent text-accent-foreground hover:bg-accent/80"
                    >
                      Get Started
                      <ArrowRight className="ml-2 w-5 h-5" />
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      onClick={() => setStep(1)}
                      className="w-full h-14 text-lg font-semibold rounded-2xl"
                    >
                      Back
                    </Button>
                  </div>
                </>
              )}
            </form>

            <p className="text-center text-sm text-muted-foreground mt-8">
              Already have an account?{" "}
              <a
                href="https://homeplus-eight.vercel.app/login"
                className="text-foreground font-medium hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Log in
              </a>
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
