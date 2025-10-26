import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Globe, Linkedin, Twitter, Facebook } from "lucide-react";
import { Link } from "wouter";

export default function Footer() {
  return (
    <footer className="border-t bg-card mt-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="text-xl font-bold mb-2">The Fynprint</div>
            <p className="text-sm text-muted-foreground mb-4">
              Your trusted partner in financial clarity and growth. Demystifying the fine print that others miss.
            </p>
            <p className="text-xs text-muted-foreground">
              © 2025 By Finright Technologies Pvt Ltd
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Useful Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" onClick={() => window.scrollTo(0, 0)} className="text-muted-foreground hover:text-foreground transition-colors" data-testid="footer-link-home">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/categories" onClick={() => window.scrollTo(0, 0)} className="text-muted-foreground hover:text-foreground transition-colors" data-testid="footer-link-discover">
                  Discover
                </Link>
              </li>
              <li>
                <Link href="/assist" onClick={() => window.scrollTo(0, 0)} className="text-muted-foreground hover:text-foreground transition-colors" data-testid="footer-link-assist">
                  Assist
                </Link>
              </li>
              <li>
                <Link href="/daily-digest" onClick={() => window.scrollTo(0, 0)} className="text-muted-foreground hover:text-foreground transition-colors" data-testid="footer-link-daily-digest">
                  Daily Digest
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Stay Updated</h3>
            <p className="text-sm text-muted-foreground mb-3">
              Subscribe to never miss an update
            </p>
            <div className="flex gap-2">
              <Input
                type="email"
                placeholder="Your email address"
                className="text-sm"
                data-testid="input-subscribe-email"
              />
              <Button size="sm" data-testid="button-subscribe-footer">
                Subscribe
              </Button>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Contact Us</h3>
            <p className="text-sm text-muted-foreground mb-4">
              <a href="mailto:editor@thefynprint.com" className="hover:text-foreground transition-colors">
                editor@thefynprint.com
              </a>
            </p>
            <h3 className="font-semibold mb-3">Follow Us</h3>
            <div className="flex gap-2">
              <Button size="icon" variant="ghost" data-testid="button-social-website">
                <Globe className="h-4 w-4" />
              </Button>
              <Button size="icon" variant="ghost" data-testid="button-social-linkedin">
                <Linkedin className="h-4 w-4" />
              </Button>
              <Button size="icon" variant="ghost" data-testid="button-social-twitter">
                <Twitter className="h-4 w-4" />
              </Button>
              <Button size="icon" variant="ghost" data-testid="button-social-facebook">
                <Facebook className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        <div className="border-t pt-6 text-center">
          <p className="text-xs text-muted-foreground">
            All content is for educational purposes only and should not be construed as investment advice.
          </p>
        </div>
      </div>
    </footer>
  );
}
