import { useEffect, useState } from 'react';
import { CartDrawer } from './components/CartDrawer';
import { CustomisePage } from './components/CustomisePage';
import { Footer } from './components/Footer';
import { GiftingPage } from './components/GiftingPage';
import { Header } from './components/Header';
import { HomePage } from './components/HomePage';
import { OurStoryPage } from './components/OurStoryPage';
import { ProductDetailModal } from './components/ProductDetailModal';
import { SearchModal } from './components/SearchModal';
import { ShopPage } from './components/ShopPage';
import { WRAP_STYLES } from './data/catalog';
import { CartItem, GiftPersonalisation, PageRoute, ProductItem } from './types';

const CART_STORAGE_KEY = 'aquracrafty_cart_v1';
const GIFT_NOTE_STORAGE_KEY = 'aquracrafty_gift_note_v1';

function getInitialRoute(): PageRoute {
  const hash = window.location.hash.replace('#', '') as PageRoute;
  const valid: PageRoute[] = ['home', 'shop', 'customise', 'our-story', 'gifting'];
  return valid.includes(hash) ? hash : 'gifting';
}

export default function App() {
  const [activeRoute, setActiveRoute] = useState<PageRoute>(getInitialRoute);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [inspectedProduct, setInspectedProduct] = useState<ProductItem | null>(null);

  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  const [giftPersonalisation, setGiftPersonalisation] = useState<GiftPersonalisation>(() => {
    try {
      const saved = localStorage.getItem(GIFT_NOTE_STORAGE_KEY);
      if (saved) return JSON.parse(saved) as GiftPersonalisation;
    } catch {
      // ignore storage errors
    }
    return {
      wrapStyle: WRAP_STYLES[0].value,
      recipientName: '',
      message: '',
    };
  });

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // ignore storage errors
    }
  }, [cartItems]);

  useEffect(() => {
    try {
      localStorage.setItem(GIFT_NOTE_STORAGE_KEY, JSON.stringify(giftPersonalisation));
    } catch {
      // ignore storage errors
    }
  }, [giftPersonalisation]);

  useEffect(() => {
    const handleHashChange = () => {
      setActiveRoute(getInitialRoute());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (route: PageRoute) => {
    setActiveRoute(route);
    window.location.hash = route;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddToCart = (product: ProductItem) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }
      return [
        ...prev,
        {
          id: product.id,
          title: product.title,
          price: product.price,
          quantity: 1,
          image: product.image,
          subtitle: product.description,
        },
      ];
    });
  };

  const handleUpdateQuantity = (id: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + delta } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const handleRemoveItem = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen w-full bg-[#F5E9D3] flex flex-col">
      {/* Centered 85% viewport page sheet with soft plum shadow */}
      <div className="w-[95%] sm:w-[90%] md:w-[85%] max-w-[1088px] mx-auto bg-surface shadow-[0_12px_36px_rgba(79,42,74,0.12)] overflow-x-hidden min-h-screen flex flex-col">
        <Header
          activeRoute={activeRoute}
          onNavigate={handleNavigate}
          cartCount={totalCartCount}
          onOpenCart={() => setCartOpen(true)}
          onOpenSearch={() => setSearchOpen(true)}
        />

        <main className="flex-1 flex flex-col">
          {activeRoute === 'gifting' && (
            <GiftingPage
              onAddToCart={handleAddToCart}
              giftPersonalisation={giftPersonalisation}
              onSaveGiftPersonalisation={setGiftPersonalisation}
              onInspectProduct={setInspectedProduct}
            />
          )}
          {activeRoute === 'home' && (
            <HomePage
              onNavigate={handleNavigate}
              onAddToCart={handleAddToCart}
              onInspectProduct={setInspectedProduct}
            />
          )}
          {activeRoute === 'shop' && (
            <ShopPage
              onAddToCart={handleAddToCart}
              onInspectProduct={setInspectedProduct}
            />
          )}
          {activeRoute === 'customise' && (
            <CustomisePage onAddCustomToCart={handleAddToCart} />
          )}
          {activeRoute === 'our-story' && <OurStoryPage onNavigate={handleNavigate} />}
        </main>

        <Footer onNavigate={handleNavigate} />
      </div>

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        giftPersonalisation={giftPersonalisation}
        onNavigate={handleNavigate}
      />

      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onAddToCart={handleAddToCart}
        onInspectProduct={setInspectedProduct}
      />

      <ProductDetailModal
        product={inspectedProduct}
        onClose={() => setInspectedProduct(null)}
        onAddToCart={handleAddToCart}
      />
    </div>
  );
}
