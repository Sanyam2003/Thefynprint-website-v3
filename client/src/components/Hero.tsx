import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function Hero() {
  const scrollToLearning = () => {
    const learningSection = document.getElementById("start-learning");
    if (learningSection) {
      learningSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="py-16 sm:py-24 bg-gradient-to-b from-background to-accent/5">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          <div className="text-center lg:text-left">
            {/* 🚧 NEW: Glassy Beta Bubble Indicator */}
            <div className="inline-flex items-center gap-2
                      bg-white/30 backdrop-blur-sm shadow-md ring-1 ring-primary/20
                      text-primary rounded-full px-3 py-1 mb-4 transform hover:scale-[1.02] transition-transform duration-300">
              <span className="text-sm">🚧</span>
              <span className="text-xs font-medium tracking-wider uppercase">
          We are in Beta
        </span>
            </div>
            {/* END NEW: Glassy Beta Bubble Indicator */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
              Financial Clarity Made Simple
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground mb-8 leading-relaxed">
              Navigate your financial journey with confidence. Expert insights, personalized assistance, and comprehensive resources all in one place.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button size="lg" onClick={scrollToLearning} data-testid="button-start-learning">
                Start Learning
              </Button>
              <Link href="/assist">
                <Button size="lg" variant="outline" data-testid="button-get-help">
                  Get Expert Help
                </Button>
              </Link>
            </div>
          </div>

          <div className="hidden lg:flex items-center justify-center">
            <div className="relative w-full max-w-md">
              <div className="flex items-end justify-center gap-3 h-64">
                {[0.4, 0.7, 0.5, 0.9, 0.6].map((height, i) => (
                  <div
                    key={i}
                    className="bg-gradient-to-t from-primary to-primary/60 rounded-t-md flex-1 transition-all duration-500 hover:from-primary/80 hover:to-primary/40"
                    style={{ height: `${height * 100}%` }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
