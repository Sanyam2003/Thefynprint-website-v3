import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Bot, Users, Video, Award } from "lucide-react";
import { Link } from "wouter";

export default function FinancialCompass() {
  const features = [
    {
      icon: Award,
      title: "Curated by Neil Borate",
      description: "Expertly curated by Neil Borate, Editor-in-Chief, ensuring clarity and credibility.",
      image: "https://images.livemint.com/img/2023/02/14/original/neil-borate.jpg"
    },
    {
      icon: Bot,
      title: "Ask AI",
      description: "Expert-trained AI agent to answer your financial queries instantly."
    },
    {
      icon: Video,
      title: "Webinars by Experts",
      description: "Live sessions and recorded webinars to help you prepare for any financial situation."
    },
    {
      icon: Users,
      title: "Thefynprint Community",
      description: "A supportive community to discuss questions, ideas, and personal finance challenges."
    }
  ];

  return (
    <section className="py-16 sm:py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
            Your New Financial Compass
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            From EPF to mutual funds, tax to insurance, loans to investments — Thefynprint is your destination for unbiased, authentic content and assistance when needed.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {features.map((feature, idx) => (
            <Card key={idx} className="hover-elevate transition-all duration-200">
              <CardHeader className="space-y-4">
                {feature.image ? (
                  <div className="flex items-center gap-3">
                    <img
                      src={feature.image}
                      alt={feature.title}
                      className="w-12 h-12 rounded-full object-cover ring-2 ring-primary/20"
                    />
                    <h3 className="font-semibold text-base">{feature.title}</h3>
                  </div>
                ) : (
                  <>
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                      <feature.icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="font-semibold text-base">{feature.title}</h3>
                  </>
                )}
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Link href="/assist">
            <Button size="lg" variant="outline" data-testid="button-get-expert-assistance">
              Get Expert Assistance →
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
