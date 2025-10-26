import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Calendar, Users, User } from "lucide-react";
import { useState } from "react";
import WebinarDetailDialog from "@/components/WebinarDetailDialog";
// 🎯 NEW: Import the reusable WebinarCard
import WebinarCard from "@/components/WebinarCard";

// 🎯 NEW: Define your list of webinars here
const UPCOMING_WEBINARS = [
  {
    id: 1,
    title: "Want to make your investments truly global?",
    date: "30 Oct 2025",
    time: "20:00 IST",
    moderator: "Neil Borate",
    details: "Expert session on global investing, understanding currency risks, and finding high-growth international opportunities for Indian investors.",
  },
  {
    id: 2,
    title: "Navigating the New Tax Regime: What You Need to Know",
    date: "15 Nov 2025",
    time: "19:30 IST",
    moderator: "Priya Sharma",
    details: "A comprehensive guide to understanding the pros and cons of the new vs. old tax regimes to maximize your savings.",
  },
  {
    id: 3,
    title: "Mastering Financial Freedom: Early Retirement Strategies",
    date: "05 Dec 2025",
    time: "21:00 IST",
    moderator: "Vikram Singh",
    details: "Learn actionable steps and investment philosophies for achieving Financial Independence, Retire Early (FIRE) in India.",
  },
];

// Define the type for better clarity
type Webinar = typeof UPCOMING_WEBINARS[0];

export default function DailyDigest() {
  const [selectedDate, setSelectedDate] = useState("25 October 2025");
  const [webinarDialogOpen, setWebinarDialogOpen] = useState(false);
  // 🎯 NEW: State to hold the details of the webinar clicked
  const [selectedWebinar, setSelectedWebinar] = useState<Webinar | null>(UPCOMING_WEBINARS[0]);

  const dates = [
    "25 October 2025",
    "24 October 2025",
    "23 October 2025",
    "October 2025",
    "September 2025",
    "August 2025"
  ];

  // 🎯 NEW: Function to handle the register click for ANY card
  const handleRegisterClick = (webinar: Webinar) => {
    setSelectedWebinar(webinar);
    setWebinarDialogOpen(true);
  };

  return (
      <div className="min-h-screen flex flex-col">
        <Navbar />

        <main className="flex-1">
          <section className="py-12 sm:py-16 bg-gradient-to-b from-background to-accent/5">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-4xl mx-auto text-center mb-8">
                <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
                  Daily Digest
                </h1>
                <p className="text-lg text-muted-foreground">
                  Your curated financial insights and expert updates
                </p>
              </div>

              <div className="max-w-5xl mx-auto mb-12">
                <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
                  {dates.map((date, idx) => (
                      <Button
                          key={idx}
                          variant={selectedDate === date ? "default" : "outline"}
                          size="sm"
                          onClick={() => setSelectedDate(date)}
                          className="whitespace-nowrap"
                          data-testid={`button-date-${idx}`}
                      >
                        <Calendar className="w-4 h-4 mr-2" />
                        {date}
                      </Button>
                  ))}
                </div>
              </div>

              <div className="max-w-4xl mx-auto space-y-8">
                <div>
                  <h2 className="text-2xl font-bold mb-6">{selectedDate}</h2>

                  <Card className="hover-elevate transition-all duration-200">
                    <CardContent className="p-6 sm:p-8">
                      <h3 className="text-xl sm:text-2xl font-semibold mb-4">
                        Step-by-Step Guide to Writing a Valid Will in India
                      </h3>
                      <p className="text-muted-foreground leading-relaxed mb-6">
                        How to ensure your wishes live on, legally and peacefully. Writing a Will is one of those things most people know they should do yet they delay it for years. It feels distant, maybe even uncomfortable. But not making one can be the biggest mistake of all. In India, when someone dies intestate (without a Will) their assets are divided according to...
                      </p>
                      <Button variant="ghost" className="p-0 h-auto hover:bg-transparent" data-testid="button-read-more">
                        Read full article
                      </Button>
                    </CardContent>
                  </Card>
                </div>

                <div className="bg-card rounded-lg border p-6 sm:p-8">
                  <div className="text-center mb-6">
                    <h2 className="text-2xl font-bold mb-2">
                      TFP Assist is now <span className="text-primary">Live</span>
                    </h2>
                    <p className="text-muted-foreground">Expert Assistance for Your Personal Finance</p>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    {[
                      {
                        title: "Provident Fund (EPF & EPS)",
                        subtitle: "Get expert help on everything EPF",
                        features: ["1:1 Call with PF Expert", "Detailed PF Account Assessment", "Clear Plan of Action"]
                      },
                      {
                        title: "Asset Transmission",
                        subtitle: "Asset and estate planning simplified",
                        features: ["Personalised asset claim assistance", "Identify and collate all Assets", "Succession / Legal Heir Certificate"]
                      }
                    ].map((service, idx) => (
                        <div key={idx} className="space-y-4">
                          <div>
                            <h3 className="font-semibold text-lg mb-1">{service.title}</h3>
                            <p className="text-sm text-muted-foreground">{service.subtitle}</p>
                          </div>
                          <div className="space-y-2">
                            {service.features.map((feature, fIdx) => (
                                <div key={fIdx} className="flex items-center gap-2 text-sm">
                                  <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                                  <span>{feature}</span>
                                </div>
                            ))}
                          </div>
                          <Button variant="outline" className="w-full" data-testid={`button-service-${idx}`}>
                            Get Help →
                          </Button>
                        </div>
                    ))}
                  </div>
                </div>

                {/* 🎯 MODIFIED: Upcoming Webinars Section with Grid */}
                <section className="space-y-6" id="webinars">
                  {/* Header and View All Link */}
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end border-b border-border pb-4">
                    <div>
                      <h2 className="text-2xl font-bold tracking-tight text-foreground">
                        Upcoming Webinars
                      </h2>
                      <p className="mt-1 text-base text-muted-foreground">
                        Join our expert-led sessions and enhance your financial knowledge
                      </p>
                    </div>
                    {/* View All Button */}
                    <Link href="/webinars" className="mt-3 sm:mt-0">
                      <Button variant="outline" size="sm" data-testid="button-view-all-webinars">
                        View All
                      </Button>
                    </Link>
                  </div>

                  {/* Grid of Webinar Cards */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {UPCOMING_WEBINARS.map((webinar) => (
                        <WebinarCard
                            key={webinar.id}
                            title={webinar.title}
                            date={webinar.date}
                            time={webinar.time}
                            moderator={webinar.moderator}
                            onRegisterClick={() => handleRegisterClick(webinar)}
                        />
                    ))}
                  </div>
                  {/* 🎯 NEW: Moved "View all webinars" button to the bottom for consistency */}
                  <div className="text-center pt-4">
                    <Link href="/webinars">
                      <Button variant="outline" data-testid="button-view-all-webinars-bottom">
                        View all webinars
                      </Button>
                    </Link>
                  </div>
                </section>

                <Card>
                  <CardContent className="p-6 sm:p-8 text-center">
                    <h2 className="text-2xl font-bold mb-4">Never miss any update</h2>
                    <div className="max-w-md mx-auto space-y-4">
                      <div className="flex gap-2">
                        <Input
                            type="email"
                            placeholder="Your email address"
                            data-testid="input-subscribe-digest"
                        />
                        <Button data-testid="button-subscribe-digest">Subscribe</Button>
                      </div>
                      <div className="flex flex-col sm:flex-row gap-2 justify-center text-sm">
                        <Button variant="ghost" size="sm" data-testid="button-unsubscribe">
                          Unsubscribe from Thefynprint
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </section>
        </main>

        {/* The Webinar Dialog Component */}
        {/* 🎯 MODIFIED: Only render the dialog if a webinar is selected and open is true */}
        {selectedWebinar && (
            <WebinarDetailDialog
                open={webinarDialogOpen}
                onOpenChange={setWebinarDialogOpen}
                webinarDetails={selectedWebinar}
            />
        )}

        <Footer />
      </div>
  );
}