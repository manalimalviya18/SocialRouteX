import { Twitter, Linkedin, Youtube, Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Footer() {
  return (
    <footer className="bg-card border-t border-card-border">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-2">
            <h3 className="text-xl font-bold mb-4">SocialRouteX</h3>
            <p className="text-muted-foreground font-serif mb-4">
              AI-powered social media growth roadmaps for creators and businesses.
            </p>
            <div className="flex gap-2">
              <Button size="icon" variant="ghost" data-testid="button-twitter">
                <Twitter className="h-5 w-5" />
              </Button>
              <Button size="icon" variant="ghost" data-testid="button-linkedin">
                <Linkedin className="h-5 w-5" />
              </Button>
              <Button size="icon" variant="ghost" data-testid="button-youtube">
                <Youtube className="h-5 w-5" />
              </Button>
              <Button size="icon" variant="ghost" data-testid="button-instagram">
                <Instagram className="h-5 w-5" />
              </Button>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Product</h4>
            <ul className="space-y-2">
              <li><a href="#features" className="text-muted-foreground hover:text-foreground font-serif">Features</a></li>
              <li><a href="#how-it-works" className="text-muted-foreground hover:text-foreground font-serif">How It Works</a></li>
              <li><a href="#pricing" className="text-muted-foreground hover:text-foreground font-serif">Pricing</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2">
              <li><a href="#about" className="text-muted-foreground hover:text-foreground font-serif">About</a></li>
              <li><a href="#blog" className="text-muted-foreground hover:text-foreground font-serif">Blog</a></li>
              <li><a href="#contact" className="text-muted-foreground hover:text-foreground font-serif">Contact</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-border text-center text-sm text-muted-foreground">
          <p>&copy; 2025 SocialRouteX. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
