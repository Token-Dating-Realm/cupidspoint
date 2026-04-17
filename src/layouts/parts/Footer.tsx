import { Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  const links = {
    Product: ['Features', 'Live Rooms', 'Speed Dating', 'Reality Feed', 'Pricing'],
    Company: ['About Us', 'Careers', 'Press', 'Blog', 'Contact'],
    Legal: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Safety'],
  };

  return (
    <footer className="bg-[#080305] border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4 group">
              <div className="relative">
                <Heart className="w-6 h-6 text-primary fill-primary" />
                <div className="absolute inset-0 bg-primary/30 blur-md rounded-full" />
              </div>
              <span
                className="text-xl font-bold"
                style={{ fontFamily: 'var(--font-heading)', letterSpacing: '0.05em' }}
              >
                <span className="text-foreground">Cupids</span>
                <span className="text-primary">Point</span>
              </span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
              The world's first live dating show platform. Find love in real time — no filters, no
              scripts, just real connections.
            </p>
            {/* Social Icons */}
            <div className="flex items-center gap-4 mt-6">
              {['Instagram', 'TikTok', 'Twitter', 'YouTube'].map((social) => (
                <a
                  key={social}
                  href="#"
                  aria-label={social}
                  className="w-9 h-9 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors duration-200"
                >
                  <span className="text-xs font-bold">{social[0]}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(links).map(([category, items]) => (
            <div key={category}>
              <h4
                className="text-xs font-semibold tracking-widest text-muted-foreground uppercase mb-4"
              >
                {category}
              </h4>
              <ul className="space-y-2">
                {items.map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} CupidsPoint. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground flex items-center gap-1">
            Made with <Heart className="w-3 h-3 text-primary fill-primary" /> for real connections
          </p>
        </div>
      </div>
    </footer>
  );
}
