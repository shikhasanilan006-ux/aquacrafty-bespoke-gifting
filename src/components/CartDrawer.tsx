import { useState } from 'react';
import { CheckCircle2, Feather, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { CartItem, GiftPersonalisation, OrderConfirmation, PageRoute } from '../types';
import { ResilientImage } from './ResilientImage';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
  giftPersonalisation: GiftPersonalisation;
  onNavigate: (route: PageRoute) => void;
}

export function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  giftPersonalisation,
  onNavigate,
}: CartDrawerProps) {
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [orderConfirmed, setOrderConfirmed] = useState<OrderConfirmation | null>(null);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const hasSavedNote = Boolean(giftPersonalisation.savedAt);

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !email.trim() || !address.trim()) return;

    const orderNum = `AQ-${Math.floor(1040 + Math.random() * 8900)}`;
    setOrderConfirmed({
      orderNumber: orderNum,
      customerName: customerName.trim(),
      email: email.trim(),
      address: address.trim(),
      items: [...items],
      giftNote: hasSavedNote ? { ...giftPersonalisation } : null,
      total: subtotal,
      placedAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    });
    onClearCart();
    setCheckoutOpen(false);
    setCustomerName('');
    setEmail('');
    setAddress('');
  };

  const handleClose = () => {
    setOrderConfirmed(null);
    setCheckoutOpen(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Shopping bag">
      <div
        className="fixed inset-0 bg-primary/40 backdrop-blur-[1px]"
        onClick={handleClose}
        aria-hidden="true"
      />

      <aside className="relative z-10 w-full max-w-md bg-surface text-primary h-full shadow-2xl border-l border-cream-border flex flex-col">
        {/* Drawer Header */}
        <div className="px-5 py-4 border-b border-cream-border flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-primary" strokeWidth={1.8} />
            <h2 className="font-headline text-headline-sm uppercase text-primary">YOUR BAG</h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close shopping bag"
            className="p-1.5 rounded-sm text-primary hover:bg-tag-linen transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-5 py-5 flex flex-col gap-5">
          {orderConfirmed ? (
            <div className="bg-tag-linen border border-dashed border-peach-stitch rounded-sm p-5 flex flex-col gap-4">
              <div className="flex items-center gap-2 text-primary">
                <CheckCircle2 className="w-6 h-6 shrink-0" />
                <div>
                  <div className="font-label text-label-md uppercase">Order Confirmed</div>
                  <div className="font-title text-title-sm tabular-nums">
                    Order #{orderConfirmed.orderNumber} · {orderConfirmed.placedAt}
                  </div>
                </div>
              </div>
              <p className="font-body text-body-sm text-primary/85">
                Thank you, {orderConfirmed.customerName}. We are preparing your keepsake wrap and
                dispatching confirmation details to {orderConfirmed.email}.
              </p>
              <div className="border-t border-dashed border-cream-border pt-3 flex flex-col gap-1.5 text-body-sm">
                {orderConfirmed.items.map((item) => (
                  <div key={item.id} className="flex justify-between gap-2">
                    <span>
                      {item.quantity}× {item.title}
                    </span>
                    <span className="tabular-nums font-semibold">
                      ${item.price * item.quantity}
                    </span>
                  </div>
                ))}
                {orderConfirmed.giftNote && (
                  <div className="mt-2 pt-2 border-t border-dashed border-cream-border text-primary/80">
                    <div>Wrap: {orderConfirmed.giftNote.wrapStyle}</div>
                    {orderConfirmed.giftNote.message && (
                      <div className="italic mt-0.5">“{orderConfirmed.giftNote.message}”</div>
                    )}
                  </div>
                )}
                <div className="mt-2 pt-2 border-t border-cream-border flex justify-between font-title text-title-sm">
                  <span>Total Paid</span>
                  <span className="tabular-nums">${orderConfirmed.total}</span>
                </div>
              </div>
              <button
                type="button"
                onClick={handleClose}
                className="w-full bg-primary text-on-primary rounded-sm py-2.5 font-label text-label-md uppercase hover:opacity-90"
              >
                Continue Browsing
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center gap-4 py-10">
              <div className="w-12 h-12 rounded-full bg-tag-linen border border-dashed border-peach-stitch flex items-center justify-center">
                <ShoppingBag className="w-5 h-5 text-peach-stitch" />
              </div>
              <div>
                <p className="font-title text-title-sm text-primary">Your keepsake bag is empty</p>
                <p className="font-body text-body-sm text-primary/75 mt-1 max-w-xs">
                  Add a curated gift hamper or design a custom botanical embroidery hoop to get
                  started.
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    handleClose();
                    onNavigate('gifting');
                  }}
                  className="bg-primary text-on-primary rounded-sm px-4 py-2 font-label text-label-sm uppercase hover:opacity-90"
                >
                  Browse Hampers
                </button>
                <button
                  type="button"
                  onClick={() => {
                    handleClose();
                    onNavigate('customise');
                  }}
                  className="bg-tag-linen text-primary border border-cream-border rounded-sm px-4 py-2 font-label text-label-sm uppercase hover:bg-tag-butter"
                >
                  Customise Hoop
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* Item List */}
              <div className="flex flex-col gap-3">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="bg-tag-linen/60 border border-cream-border rounded-sm p-3 flex items-start gap-3"
                  >
                    <div className="w-16 h-16 rounded-sm overflow-hidden bg-cream shrink-0 border border-cream-border">
                      <ResilientImage
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0 flex flex-col gap-1">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-title text-title-sm text-primary leading-snug">
                          {item.title}
                        </h3>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.id)}
                          aria-label={`Remove ${item.title}`}
                          className="text-primary/60 hover:text-primary p-0.5"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      {item.subtitle && (
                        <p className="font-body text-body-sm text-primary/75 line-clamp-2">
                          {item.subtitle}
                        </p>
                      )}
                      <div className="flex items-center justify-between pt-1.5">
                        <div className="inline-flex items-center border border-cream-border rounded-sm bg-cream">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.id, -1)}
                            aria-label={`Decrease quantity of ${item.title}`}
                            className="p-1.5 text-primary hover:bg-tag-linen"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-2.5 font-body text-body-sm tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.id, 1)}
                            aria-label={`Increase quantity of ${item.title}`}
                            className="p-1.5 text-primary hover:bg-tag-linen"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <span className="font-body text-body-sm font-semibold text-primary tabular-nums">
                          ${item.price * item.quantity}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Saved Gift Wrap & Note Summary */}
              <div className="bg-lavender/35 border border-dashed border-lavender-stitch rounded-sm p-3.5 flex flex-col gap-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-label text-label-sm uppercase text-primary inline-flex items-center gap-1.5">
                    <Feather className="w-3.5 h-3.5" />
                    <span>Gift Wrap &amp; Handwritten Note</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      handleClose();
                      onNavigate('gifting');
                    }}
                    className="font-label text-label-sm underline text-primary hover:opacity-75"
                  >
                    {hasSavedNote ? 'Edit' : 'Add Note'}
                  </button>
                </div>
                {hasSavedNote ? (
                  <div className="font-body text-body-sm text-primary/85">
                    <div>{giftPersonalisation.wrapStyle}</div>
                    {giftPersonalisation.recipientName && (
                      <div>For: {giftPersonalisation.recipientName}</div>
                    )}
                    {giftPersonalisation.message && (
                      <div className="italic mt-1">“{giftPersonalisation.message}”</div>
                    )}
                  </div>
                ) : (
                  <p className="font-body text-body-sm text-primary/75">
                    Complimentary ribbon wrap &amp; note card included—personalise on the Gifting
                    page.
                  </p>
                )}
              </div>

              {/* Checkout Form when active */}
              {checkoutOpen && (
                <form
                  id="checkout-form"
                  onSubmit={handleCheckoutSubmit}
                  className="bg-cream border border-cream-border rounded-sm p-4 flex flex-col gap-3"
                >
                  <div className="font-label text-label-md uppercase text-primary">
                    Delivery Details
                  </div>
                  <div className="flex flex-col gap-1">
                    <label htmlFor="checkout-name" className="font-body text-body-sm text-primary">
                      Full Name
                    </label>
                    <input
                      id="checkout-name"
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Clara Dawson"
                      className="bg-input-bg text-primary font-body text-body-sm px-3 py-2 rounded-sm border border-cream-border focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label htmlFor="checkout-email" className="font-body text-body-sm text-primary">
                      Email Address
                    </label>
                    <input
                      id="checkout-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="clara@example.com"
                      className="bg-input-bg text-primary font-body text-body-sm px-3 py-2 rounded-sm border border-cream-border focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label
                      htmlFor="checkout-address"
                      className="font-body text-body-sm text-primary"
                    >
                      Shipping Address
                    </label>
                    <textarea
                      id="checkout-address"
                      rows={2}
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="42 Meadow Lane, Portland, OR"
                      className="bg-input-bg text-primary font-body text-body-sm px-3 py-2 rounded-sm border border-cream-border focus:outline-none focus:ring-1 focus:ring-primary resize-none"
                    />
                  </div>
                </form>
              )}
            </>
          )}
        </div>

        {/* Drawer Footer */}
        {!orderConfirmed && items.length > 0 && (
          <div className="px-5 py-4 border-t border-cream-border bg-tag-linen/40 flex flex-col gap-3">
            <div className="flex items-center justify-between text-primary">
              <span className="font-body text-body-sm">Complimentary Studio Gift Wrap</span>
              <span className="font-body text-body-sm font-semibold">Included</span>
            </div>
            <div className="flex items-center justify-between text-primary">
              <span className="font-title text-title-sm">Subtotal</span>
              <span className="font-headline text-headline-sm tabular-nums">${subtotal}</span>
            </div>

            {checkoutOpen ? (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setCheckoutOpen(false)}
                  className="px-4 py-2.5 rounded-sm border border-cream-border bg-cream font-label text-label-md uppercase text-primary"
                >
                  Back
                </button>
                <button
                  type="submit"
                  form="checkout-form"
                  className="flex-1 bg-primary text-on-primary rounded-sm py-2.5 font-label text-label-md uppercase hover:opacity-90"
                >
                  Place Order · ${subtotal}
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setCheckoutOpen(true)}
                className="w-full bg-primary text-on-primary rounded-sm py-3 font-label text-label-md uppercase hover:opacity-90 transition-opacity"
              >
                Proceed to Checkout
              </button>
            )}
          </div>
        )}
      </aside>
    </div>
  );
}
