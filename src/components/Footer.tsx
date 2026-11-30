import { useState } from 'react';
import { Check } from 'lucide-react';
import { PageRoute } from '../types';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="w-full bg-surface border-t border-cream-border px-6 md:px-10 py-8 mt-auto">
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        <div className="md:col-span-5 flex flex-col gap-2">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="font-headline text-headline-sm uppercase text-primary text-left w-fit hover:opacity-80 transition-opacity"
          >
            AQURACRAFTY
          </button>
          <p className="font-body text-body-sm text-primary/80 text-pretty max-w-xs">
            Aquacrafty Artisan Studio crafts hand-stitched botanical hoops, keepsake hampers, and
            wax-sealed stationery wrapped in natural linen and satin ribbon.
          </p>
        </div>

        <div className="md:col-span-3 flex flex-col gap-2">
          <span className="font-label text-label-md uppercase text-primary">Explore</span>
          <div className="flex flex-col items-start gap-1.5">
            {(
              [
                ['shop', 'Shop Collection'],
                ['customise', 'Customise a Hoop'],
                ['gifting', 'Gifting & Hampers'],
                ['our-story', 'Our Story'],
              ] as [PageRoute, string][]
            ).map(([route, label]) => (
              <button
                key={route}
                type="button"
                onClick={() => onNavigate(route)}
                className="font-body text-body-sm text-primary/85 hover:text-primary hover:underline underline-offset-4 transition-colors"
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="md:col-span-4 flex flex-col gap-2">
          <span className="font-label text-label-md uppercase text-primary">Studio Dispatch</span>
          <p className="font-body text-body-sm text-primary/80">
            Seasonal hamper releases &amp; custom stitch slots.
          </p>
          {subscribed ? (
            <div className="inline-flex items-center gap-1.5 bg-butter-yellow text-primary px-3 py-2 rounded-sm border border-dashed border-peach-stitch font-body text-body-sm">
              <Check className="w-4 h-4 shrink-0" />
              <span>You are on the studio list.</span>
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="flex items-stretch gap-2">
              <label htmlFor="footer-email" className="sr-only">
                Email address
              </label>
              <input
                id="footer-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="flex-1 min-w-0 bg-input-bg text-primary placeholder:text-primary/55 font-body text-body-sm px-3 py-2 rounded-sm border border-cream-border focus:outline-none focus:ring-1 focus:ring-primary"
              />
              <button
                type="submit"
                className="bg-primary text-on-primary rounded-sm px-3.5 py-2 font-label text-label-sm uppercase whitespace-nowrap shrink-0 hover:opacity-90 transition-opacity"
              >
                Join
              </button>
            </form>
          )}
        </div>
      </div>

      <div className="max-w-4xl mx-auto mt-6 pt-4 border-t border-cream-border/80 flex flex-col sm:flex-row items-center justify-between gap-2 text-primary/70 font-body text-body-sm">
        <span>© 2026 Aquracrafty Artisan Studio · Handcrafted Keepsakes</span>
        <span>Complimentary satin ribbon &amp; handwritten note on hampers</span>
      </div>
    </footer>
  );
}
