import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function EditorLetter() {
  return (
    <section className="py-16 sm:py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12 tracking-tight">
            A Letter from the Editor
          </h2>

          <Card className="overflow-hidden">
            <div className="grid md:grid-cols-[1fr,300px] gap-0">
              <div className="p-8 sm:p-12">
                <p className="text-lg italic text-muted-foreground mb-6">
                  Dear Readers,
                </p>

                <p className="text-base sm:text-[17px] leading-relaxed mb-6">
                  We are <strong className="font-semibold text-foreground">co-creating Thefynprint with you</strong>.
                  <br />
                  Your inputs are the essential building blocks of what Thefynprint becomes.
                </p>

                <p className="text-base sm:text-[17px] leading-relaxed mb-8">
                  We welcome you to tell us more about what you'd like Thefynprint team to cover.
                </p>

                <div className="bg-accent/50 border-l-4 border-primary rounded-md p-6 mb-12">
                  <h3 className="text-xl font-semibold mb-2">
                    Contribute to Thefynprint
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Join our community and help us build the perfect financial resource for you.
                  </p>
                </div>

                <div className="mb-8">
                  <p className="text-lg italic text-muted-foreground mb-2">
                    Sincerely yours,
                  </p>
                  <p className="text-lg font-semibold">Neil Borate</p>
                  <p className="text-sm text-muted-foreground">Editor-in-Chief</p>
                </div>

                <Button
                  size="lg"
                  className="w-full sm:w-auto group"
                  asChild
                  data-testid="button-contribute"
                >
                  <a
                    href="https://docs.google.com/forms/d/1B9l-b5-zBq3yzn43bGDpoAGLXf2R-mZHucoi659RVjU/viewform?edit_requested=true"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>Contribute / Join Community</span>
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </a>
                </Button>
              </div>

              <div className="hidden md:flex items-center justify-center bg-gradient-to-br from-primary/5 to-accent/10 p-8">
                <div className="text-center">
                  <div className="relative mb-4">
                    <div className="absolute inset-0 rounded-full ring-4 ring-primary/30 scale-110"></div>
                    <img
                      src="https://images.livemint.com/img/2023/02/14/original/neil-borate.jpg"
                      alt="Neil Borate"
                      className="w-48 h-48 rounded-full object-cover mx-auto"
                    />
                  </div>
                  <p className="font-semibold text-lg">Neil Borate</p>
                  <p className="text-sm text-muted-foreground">Editor-in-Chief</p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
