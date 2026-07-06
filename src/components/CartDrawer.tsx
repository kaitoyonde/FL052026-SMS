import React from 'react';
import { ShoppingCart, X, Minus, Plus, Send } from 'lucide-react';
import { Product } from '../data/products';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartList: { product: Product; quantity: number }[];
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveFromCart: (productId: string) => void;
  onClearCart: () => void;
  clientName: string;
  setClientName: (name: string) => void;
  businessName: string;
  setBusinessName: (biz: string) => void;
  onCheckout: (e: React.FormEvent) => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartList,
  onUpdateQuantity,
  onRemoveFromCart,
  onClearCart,
  clientName,
  setClientName,
  businessName,
  setBusinessName,
  onCheckout
}: CartDrawerProps) {
  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/40 z-[1000] animate-fade-in cursor-pointer"
        onClick={onClose}
      />

      {/* Drawer Panel */}
      <div className="fixed top-0 right-0 h-full w-full max-w-sm bg-white z-[1001] shadow-2xl flex flex-col animate-slide-open">
        
        {/* Header: Super Simple, Clean & Light */}
        <div className="p-5 border-b border-neutral-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingCart size={18} className="text-sms-red" />
            <h3 className="font-bold text-base text-sms-charcoal uppercase tracking-wider">Cart</h3>
          </div>
          <button 
            onClick={onClose}
            className="text-stone-400 hover:text-sms-red w-8 h-8 flex items-center justify-center transition-colors focus:outline-none cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        {/* Content List */}
        <div className="flex-1 p-5 overflow-y-auto flex flex-col justify-between">
          {cartList.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center text-stone-400 py-12 space-y-3">
              <p className="text-sm font-bold text-sms-charcoal">Your cart is empty</p>
              <button
                onClick={onClose}
                className="border border-sms-red text-sms-red py-2 px-5 text-[10px] font-bold uppercase tracking-wider cursor-pointer hover:bg-neutral-50 transition-colors"
              >
                View Ingredients
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Summary row */}
              <div className="flex justify-between items-center text-xs pb-2 border-b border-neutral-100">
                <span className="text-stone-500 font-bold uppercase tracking-wider">
                  {cartList.reduce((acc, i) => acc + i.quantity, 0)} Items
                </span>
                <button
                  onClick={onClearCart}
                  className="text-[10px] text-stone-400 hover:text-sms-red uppercase font-bold tracking-wider transition-colors cursor-pointer"
                >
                  Clear
                </button>
              </div>

              {/* List of Items: Simple list with compact images */}
              <div className="space-y-3">
                {cartList.map((item) => {
                  const costRaw = parseInt(item.product.price.replace(/,/g, ''));
                  const lineCost = costRaw * item.quantity;
                  
                  return (
                    <div key={item.product.id} className="py-2.5 border-b border-neutral-50 flex gap-3 items-center">
                      {/* Compact Item Image */}
                      <img 
                        src={item.product.imageUrl} 
                        alt={item.product.title} 
                        className="w-11 h-11 object-cover bg-stone-50 border border-neutral-100 flex-shrink-0" 
                      />

                      <div className="flex-1 flex flex-col space-y-1.5">
                        <div className="flex justify-between items-start gap-2">
                          <span className="text-xs font-bold text-sms-charcoal leading-tight text-left line-clamp-1">
                            {item.product.title}
                          </span>
                          <button
                            onClick={() => onRemoveFromCart(item.product.id)}
                            className="text-stone-300 hover:text-sms-red transition-colors cursor-pointer flex-shrink-0"
                            title="Remove"
                          >
                            <X size={14} />
                          </button>
                        </div>

                        <div className="flex justify-between items-center">
                          {/* Quantity Controls */}
                          <div className="flex items-center border border-neutral-200">
                            <button 
                              onClick={() => onUpdateQuantity(item.product.id, -1)}
                              className="px-2 py-0.5 text-stone-400 hover:bg-neutral-50 cursor-pointer"
                            >
                              <Minus size={10} />
                            </button>
                            <span className="px-2 text-[11px] font-bold text-sms-charcoal font-mono select-none">
                              {item.quantity}
                            </span>
                            <button 
                              onClick={() => onUpdateQuantity(item.product.id, 1)}
                              className="px-2 py-0.5 text-stone-400 hover:bg-neutral-50 cursor-pointer"
                            >
                              <Plus size={10} />
                            </button>
                          </div>

                          <span className="text-xs font-bold text-sms-red font-mono">
                            Rp {lineCost.toLocaleString('id-ID')}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Estimated Total */}
              <div className="pt-2 flex justify-between items-center border-t border-neutral-100">
                <span className="text-xs font-bold text-sms-charcoal uppercase tracking-wider">Total Est.</span>
                <span className="text-lg font-bold text-sms-red font-mono">
                  Rp {cartList.reduce((acc, item) => {
                    const cost = parseInt(item.product.price.replace(/,/g, ''));
                    return acc + (cost * item.quantity);
                  }, 0).toLocaleString('id-ID')}
                </span>
              </div>

              {/* Super Simple Info Inputs */}
              <form onSubmit={onCheckout} className="pt-4 border-t border-neutral-100 space-y-3">
                <div>
                  <input
                    required
                    type="text"
                    placeholder="Your Name *"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    className="w-full bg-stone-50 border border-neutral-200 p-2 text-xs text-sms-charcoal outline-none focus:border-sms-red focus:bg-white transition-colors"
                  />
                </div>
                <div>
                  <input
                    type="text"
                    placeholder="Business Name (Optional)"
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    className="w-full bg-stone-50 border border-neutral-200 p-2 text-xs text-sms-charcoal outline-none focus:border-sms-red focus:bg-white transition-colors"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-sms-charcoal hover:bg-sms-red text-white py-3 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-sm"
                >
                  <Send size={12} />
                  WhatsApp Inquiry
                </button>
              </form>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-neutral-50 border-t border-neutral-100 text-center text-[9px] text-stone-400">
          PT Sumber Makmur Selaras &copy; 2026
        </div>

      </div>
    </>
  );
}
