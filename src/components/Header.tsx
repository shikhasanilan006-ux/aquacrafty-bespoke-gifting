import { useState } from 'react';
import { Menu, Search, ShoppingBag, X } from 'lucide-react';
import { PageRoute } from '../types';

interface HeaderProps {
  activeRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  cartCount: number;
  onOpenCart: () => void;
  onOpenSearch: () => void;
}

const NAV_LINKS: { id: PageRoute; label: string }[] = [
  { id: 'shop', label: 'Shop' },
  { id: 'customise', label: 'Customise' },
  { id: 'our-story', label: 'Our Story' },
  { id: 'gifting', label: 'Gifting' },
];

export function Header({
  activeRoute,
  onNavigate,
  cartCount,
  onOpenCart,
  onOpenSearch,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (route: PageRoute) => {
    onNavigate(route);
    setMobileMenuOpen(false);
  };

  return (
    <header className="w-full bg-surface border-b border-cream-border sticky top-0 z-40">
      <div className="px-5 md:px-6 py-3.5 flex items-center justify-between gap-4 md:gap-8">
        <div className="flex items-center gap-8">
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="font-headline text-headline-sm uppercase text-primary whitespace-nowrap shrink-0 hover:opacity-80 transition-opacity duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary text-left"
          >
            AQURACRAFTY
          </button>

          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6">
            {NAV_LINKS.map((item) => {
              const isActive = activeRoute === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`font-label text-label-md text-primary whitespace-nowrap shrink-0 transition-opacity duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                    isActive
                      ? 'underline underline-offset-4 decoration-primary'
                      : 'hover:opacity-75'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            aria-label="Shopping cart"
            onClick={onOpenCart}
            className="relative inline-flex items-center justify-center text-primary p-1.5 rounded-sm hover:opacity-75 transition-opacity duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary min-w-[36px] min-h-[36px]"
          >
            <ShoppingBag className="w-5 h-5" strokeWidth={1.8} />
            <span className="absolute -top-0.5 -right-1 min-w-[17px] h-[17px] px-1 rounded-full bg-primary text-on-primary font-label text-label-sm flex items-center justify-center tabular-nums">
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            aria-label="Search store"
            onClick={onOpenSearch}
            className="inline-flex items-center justify-center text-primary p-1.5 rounded-sm hover:opacity-75 transition-opacity duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary min-w-[36px] min-h-[36px]"
          >
            <Search className="w-5 h-5" strokeWidth={1.8} />
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center text-primary p-1.5 rounded-sm hover:opacity-75 transition-opacity duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary min-w-[36px] min-h-[36px]"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" strokeWidth={1.8} />
            ) : (
              <Menu className="w-5 h-5" strokeWidth={1.8} />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-cream-border bg-tag-linen/60 px-5 py-3 flex flex-wrap items-center gap-x-6 gap-y-2"
        >
          {NAV_LINKS.map((item) => {
            const isActive = activeRoute === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`font-label text-label-md text-primary py-1.5 whitespace-nowrap shrink-0 ${
                  isActive ? 'underline underline-offset-4' : 'hover:opacity-75'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      )}
    </header>
  );
}
