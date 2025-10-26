import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { BookOpen, TrendingUp, Shield, Calculator } from "lucide-react";
import { Link } from "wouter";

export default function StartLearning() {
  const topics = [
    {
      icon: BookOpen,
      title: "Mutual Funds",
      description: "Explore SIPs, index funds, and expert strategies to grow your wealth efficiently. Learn to compare schemes, analyze performance, and invest smartly.",
      color: "text-blue-500"
    },
    {
      icon: TrendingUp,
      title: "Tax Planning",
      description: "Learn how to optimize deductions under 80C, save more legally, and stay compliant while planning your taxes effectively.",
      color: "text-green-500"
    },
    {
      icon: Shield,
      title: "Stock Market",
      description: "Get simplified insights on trading, equity analysis, and how to make informed investment decisions confidently.",
      color: "text-orange-500"
    },
    {
      icon: Calculator,
      title: "Loans & Credit Cards",
      description: "Compare loan options, manage your credit score, and use credit responsibly to achieve your financial goals.",
      color: "text-purple-500"
    }
  ];

  return (
    <section className="py-16 sm:py-20 bg-accent/5">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
            Start Learning Today
          </h2>
          <p className="text-lg text-muted-foreground">
            Bite-sized content to begin your financial journey
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto mb-8">
          {topics.map((topic, idx) => (
            <Card 
              key={idx} 
              className="hover-elevate transition-all duration-200 cursor-pointer group"
              data-testid={`card-learning-${idx}`}
            >
              <CardHeader className="space-y-4">
                <div className={`w-14 h-14 rounded-lg bg-accent flex items-center justify-center ${topic.color}`}>
                  <topic.icon className="w-7 h-7" />
                </div>
                <h3 className="font-semibold text-lg group-hover:text-primary transition-colors">
                  {topic.title}
                </h3>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {topic.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Link href="/categories">
            <Button size="lg" data-testid="button-explore-all-topics">
              Explore All Topics →
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
