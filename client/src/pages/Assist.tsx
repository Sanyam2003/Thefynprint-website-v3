import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BookingDialog from "@/components/BookingDialog";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Briefcase,
  FileText,
  Shield,
  AlertCircle,
  Globe,
  PiggyBank,
  TrendingUp,
  Users,
  CheckCircle2,
  Play
} from "lucide-react";
import { useState } from "react";

export default function Assist() {
  const [bookingDialogOpen, setBookingDialogOpen] = useState(false);
  // 1. ADDED STATE: Tracks whether the user has clicked to play the video
  const [videoPlayed, setVideoPlayed] = useState(false);

  // 2. ADDED CONSTANTS: Video details
  const videoId = "0Ld2XWhaslk";
  const thumbnailURL = `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;
  // Including autoplay=1 so it starts immediately after the click
  const embedURL = `https://www.youtube.com/embed/${videoId}?autoplay=1`;


  const assistancePrograms = [
    {
      icon: Briefcase,
      title: "Provident Fund (EPF & EPS)",
      subtitle: "Get expert help on everything EPF",
      features: [
        "1:1 Call with PF Expert",
        "Detailed PF Account Assessment",
        "Clear Plan of Action"
      ],
      buttonText: "Get Help",
      available: true,
      color: "text-blue-500"
    },
    {
      icon: FileText,
      title: "Post-demise Services",
      subtitle: "Asset and estate planning simplified",
      features: [
        "Probate & Will execution",
        "Identify and collate all Assets",
        "Succession/Legal Heir Certificate"
      ],
      buttonText: "Get Help",
      available: true,
      color: "text-purple-500"
    },
    {
      icon: Shield,
      title: "Inheritance Planning",
      subtitle: "All your legacy planning needs covered at one place",
      features: [
        "Creation of will",
        "Registration of will",
        "Estate Planning services"
      ],
      buttonText: "Get help",
      available: true,
      color: "text-green-500"
    },
    {
      icon: AlertCircle,
      title: "Insurance Claims & Advice",
      subtitle: "Coming Soon",
      features: [],
      buttonText: "Notify Me",
      available: false,
      color: "text-orange-500"
    }
  ];

  const communityPrograms = [
    {
      icon: Globe,
      title: "International Investments",
      subtitle: "Join Global Investment Whatsapp community",
      features: [
        "Community curated by Thefynprint team and Neil",
        "Ask and discuss international investment queries",
        "Stay updated with latest updates and trends"
      ],
      buttonText: "Join Community",
      color: "text-indigo-500"
    },
    {
      icon: PiggyBank,
      title: "National Pension Scheme (NPS)",
      subtitle: "Get all your NPS related queries answered",
      features: [
        "Dedicated community for NPS",
        "Ask and discuss your queries and get answers",
        "Stay updated with latest updates and trends"
      ],
      buttonText: "Join Whatsapp community",
      color: "text-cyan-500"
    },
    {
      icon: TrendingUp,
      title: "Mutual Funds",
      subtitle: "A WhatsApp community to discuss Mutual Funds",
      features: [
        "Community for Mutual Funds (No Investment Advice)",
        "Ask and discuss your queries and get answers",
        "Stay updated with the latest updates and trends"
      ],
      buttonText: "Join WhatsApp community",
      color: "text-emerald-500"
    }
  ];

  const stats = [
    { label: "Queries assisted", value: "1,00,000+" },
    { label: "Customers served", value: "8000+" },
    { label: "Google rating from real users", value: "4.9/5" }
  ];

  return (
      <div className="min-h-screen flex flex-col">
        <Navbar />

        <main className="flex-1">
          {/* Hero Section with Video */}
          <section className="py-16 sm:py-20 bg-gradient-to-b from-primary/5 to-background">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-5xl mx-auto text-center mb-12">
                <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
                  Expert Assistance for Your Personal Finance
                </h1>
                <p className="text-xl text-muted-foreground mb-2">
                  Beyond just guidance. Real help, when it truly matters.
                </p>
                <div className="flex flex-wrap justify-center gap-4 text-sm text-muted-foreground mt-6">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                    <span>Handpicked Experts by Thefynprint</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                    <span>Trusted by CXOs, Creators & Professionals</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                    <span>No Product Pitches. Just Solutions.</span>
                  </div>
                </div>
              </div>

              {/* Video Section: FINAL CORRECTED Click-to-Play in frame */}
              <div className="max-w-4xl mx-auto mb-8">
                {/* Added shadow-2xl for better look */}
                <Card className="overflow-hidden border-none shadow-2xl">
                  {/* Use aspect-video for responsive 16:9 ratio and relative to contain absolute children */}
                  <div className="aspect-video w-full relative">
                    {videoPlayed ? (
                        // STATE TRUE: Show the actual playing iframe
                        <iframe
                            className="w-full h-full absolute inset-0"
                            src={embedURL} // Includes ?autoplay=1
                            title="Introducing Thefynprint Assist"
                            frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                        ></iframe>
                    ) : (
                        // STATE FALSE: Show the static thumbnail with the play button
                        <button
                            onClick={() => setVideoPlayed(true)}
                            // Ensure the button spans the full area and centers its content
                            className="absolute inset-0 flex items-center justify-center group w-full h-full bg-black hover-elevate cursor-pointer"
                            data-testid="button-intro-video-play"
                            aria-label="Play video"
                        >
                          {/* Background Image/Thumbnail - Absolute to cover full area */}
                          <img
                              src={thumbnailURL}
                              alt="Introducing Thefynprint Assist - Click to Play"
                              // Using object-cover to fill the entire 16:9 ratio
                              className="w-full h-full absolute inset-0 object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                          />
                          {/* Overlay - Absolute to cover full area */}
                          <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-colors"></div>

                          {/* Play Button Icon - Relative to sit on top, centered by the parent button's flex */}
                          <div className="relative z-10 w-20 h-20 rounded-full bg-primary flex items-center justify-center group-hover:scale-110 transition-transform">
                            <Play className="w-10 h-10 text-primary-foreground ml-1" fill="currentColor" />
                          </div>
                        </button>
                    )}
                  </div>
                </Card>
              </div>
            </div>
          </section>

          {/* Main Assistance Programs */}
          <section className="py-12 sm:py-16 bg-background">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-5xl mx-auto">
                <h2 className="text-3xl font-bold text-center mb-12">
                  What Do You Need Help With?
                </h2>
                <p className="text-center text-muted-foreground mb-12 max-w-3xl mx-auto">
                  Choose from our expert-curated assistance programs designed to solve your specific financial challenges.
                </p>

                <div className="grid md:grid-cols-2 gap-6">
                  {assistancePrograms.map((program, idx) => (
                      <Card
                          key={idx}
                          className="hover-elevate transition-all duration-200 relative"
                          data-testid={`card-assistance-${idx}`}
                      >
                        {!program.available && (
                            <Badge className="absolute top-4 right-4" variant="secondary">
                              Coming Soon
                            </Badge>
                        )}
                        <CardHeader className="space-y-4">
                          <div className={`w-14 h-14 rounded-lg bg-accent flex items-center justify-center ${program.color}`}>
                            <program.icon className="w-7 h-7" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-xl mb-1">{program.title}</h3>
                            <p className="text-sm text-muted-foreground">{program.subtitle}</p>
                          </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          {program.features.length > 0 && (
                              <div className="space-y-2">
                                {program.features.map((feature, fIdx) => (
                                    <div key={fIdx} className="flex items-start gap-2 text-sm">
                                      <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                                      <span>{feature}</span>
                                    </div>
                                ))}
                              </div>
                          )}
                          <Button
                              className="w-full"
                              variant={program.available ? "default" : "outline"}
                              onClick={() => program.available && setBookingDialogOpen(true)}
                              data-testid={`button-assistance-${idx}`}
                          >
                            {program.buttonText} →
                          </Button>
                        </CardContent>
                      </Card>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Community Programs */}
          <section className="py-12 sm:py-16 bg-accent/5">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-5xl mx-auto">
                <div className="text-center mb-12">
                  <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-4">
                    <Users className="w-5 h-5" />
                    <span className="font-semibold">Community Programs</span>
                  </div>
                  <h2 className="text-3xl font-bold mb-4">
                    Join Expert-Led Communities
                  </h2>
                  <p className="text-muted-foreground max-w-2xl mx-auto">
                    Connect with like-minded individuals and get your questions answered by experts
                  </p>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                  {communityPrograms.map((program, idx) => (
                      <Card
                          key={idx}
                          className="hover-elevate transition-all duration-200"
                          data-testid={`card-community-${idx}`}
                      >
                        <CardHeader className="space-y-4">
                          <div className={`w-14 h-14 rounded-lg bg-accent flex items-center justify-center ${program.color}`}>
                            <program.icon className="w-7 h-7" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-lg mb-1">{program.title}</h3>
                            <p className="text-sm text-muted-foreground">{program.subtitle}</p>
                          </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div className="space-y-2">
                            {program.features.map((feature, fIdx) => (
                                <div key={fIdx} className="flex items-start gap-2 text-sm">
                                  <div className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0 mt-1.5"></div>
                                  <span className="text-muted-foreground">{feature}</span>
                                </div>
                            ))}
                          </div>
                          <Button
                              variant="outline"
                              className="w-full"
                              onClick={() => setBookingDialogOpen(true)}
                              data-testid={`button-community-${idx}`}
                          >
                            {program.buttonText} →
                          </Button>
                        </CardContent>
                      </Card>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Stats Section */}
          <section className="py-12 sm:py-16 bg-background">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-4xl mx-auto">
                <Card className="bg-gradient-to-br from-primary/5 to-accent/10 border-primary/20">
                  <CardContent className="p-8 sm:p-12">
                    <h2 className="text-2xl sm:text-3xl font-bold text-center mb-3">
                      Built on a Legacy of Real Help
                    </h2>
                    <p className="text-center text-muted-foreground mb-10">
                      PF assist is powered by FinRight - Market leader in EPF assistance.
                    </p>

                    <div className="grid sm:grid-cols-3 gap-8">
                      {stats.map((stat, idx) => (
                          <div key={idx} className="text-center" data-testid={`stat-${idx}`}>
                            <div className="text-3xl sm:text-4xl font-bold text-primary mb-2">
                              {stat.value}
                            </div>
                            <div className="text-sm text-muted-foreground">
                              {stat.label}
                            </div>
                          </div>
                      ))}
                    </div>

                    <div className="mt-10 text-center">
                      <Button size="lg" onClick={() => setBookingDialogOpen(true)} data-testid="button-get-assistance-now">
                        Get Assistance now →
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </section>
          {/* 🎯 NEW/UPDATED: Legacy of Real Help Section */}
          <section className="py-16 sm:py-24 bg-primary/5 dark:bg-gray-900" id="finright-legacy">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
              <div className="text-center mb-12">
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-4">
                  Built on a Legacy of Real Help
                </h2>
                <p className="text-lg text-muted-foreground">
                  PF assist is powered by <strong className="font-semibold">FinRight</strong> — Market leader in EPF assistance.
                </p>
              </div>

              {/* Metrics Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center mb-12">
                {/* Note: I am manually mapping the requested text to your stats array */}
                <div className="p-6 bg-card rounded-xl shadow-lg border border-border/50">
                  <p className="text-4xl font-extrabold text-primary mb-2">{stats[0].value}</p>
                  <p className="text-lg font-medium text-foreground">{stats[0].label}</p>
                </div>

                <div className="p-6 bg-card rounded-xl shadow-lg border border-border/50">
                  <p className="text-4xl font-extrabold text-primary mb-2">{stats[1].value}</p>
                  <p className="text-lg font-medium text-foreground">{stats[1].label}</p>
                </div>

                <div className="p-6 bg-card rounded-xl shadow-lg border border-border/50">
                  <p className="text-4xl font-extrabold text-primary mb-2">{stats[2].value}</p>
                  <p className="text-lg font-medium text-foreground">{stats[2].label}</p>
                </div>
              </div>

              {/* CTA Button - Uses the existing Booking Dialog logic */}
              <div className="mt-10 text-center">
                <Button
                    size="lg"
                    className="text-xl px-12 py-7 h-auto shadow-xl hover:shadow-2xl transition-shadow duration-300"
                    onClick={() => setBookingDialogOpen(true)}
                    data-testid="button-get-assistance-now-final"
                >
                  Get Assistance now →
                </Button>
              </div>
            </div>
          </section>
        </main>



        <Footer />
        <BookingDialog open={bookingDialogOpen} onOpenChange={setBookingDialogOpen} />
      </div>
  );
}