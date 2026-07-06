import React, { useState, useMemo, useEffect } from 'react';
import { 
  Search, 
  ArrowUpDown, 
  X, 
  ChevronDown,
  Menu,
  HelpCircle,
  ShoppingCart
} from 'lucide-react';

import Logo from './components/Logo';
import { PRODUCTS, Product } from './data/products';
import ProductCard from './components/ProductCard';
import CartDrawer from './components/CartDrawer';
import { isERPNextConfigured, fetchERPNextItems, submitERPNextInquiry } from './services/erpnext';

export default function App() {
  // Search, filter, sorting catalog state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'ALL' | 'COFFEE' | 'GROCERIES'>('ALL');
  const [sortBy, setSortBy] = useState<'none' | 'name-asc' | 'price-asc' | 'price-desc'>('none');

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Cart state persisted in localStorage
  const [cartList, setCartList] = useState<{ product: Product; quantity: number }[]>(() => {
    const savedCart = localStorage.getItem('sms_cart_list');
    if (savedCart) {
      try {
        return JSON.parse(savedCart);
      } catch (e) {
        console.error("Failed to parse saved cart list:", e);
      }
    }
    return [];
  });

  // Client info state for compiled WhatsApp inquiry
  const [clientName, setClientName] = useState(() => localStorage.getItem('sms_client_name') || '');
  const [businessName, setBusinessName] = useState(() => localStorage.getItem('sms_business_name') || '');

  // Synchronize cart to localStorage
  useEffect(() => {
    localStorage.setItem('sms_cart_list', JSON.stringify(cartList));
  }, [cartList]);

  // Synchronize client info to localStorage
  useEffect(() => {
    localStorage.setItem('sms_client_name', clientName);
  }, [clientName]);

  useEffect(() => {
    localStorage.setItem('sms_business_name', businessName);
  }, [businessName]);

  // Cart operations
  const handleAddToCart = (product: Product) => {
    setCartList(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.product.id === product.id 
            ? { ...item, quantity: item.quantity + 1 } 
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    // Open the cart drawer automatically so the user knows they successfully added it
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (productId: string, delta: number) => {
    setCartList(prev => 
      prev.map(item => {
        if (item.product.id === productId) {
          const newQty = item.quantity + delta;
          return { ...item, quantity: newQty < 1 ? 1 : newQty };
        }
        return item;
      })
    );
  };

  const handleRemoveFromCart = (productId: string) => {
    setCartList(prev => prev.filter(item => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCartList([]);
  };

  // States for ERPNext dynamic sync
  const [isLoading, setIsLoading] = useState(false);
  const [erpError, setErpError] = useState<string | null>(null);
  const erpConfigured = isERPNextConfigured();

  const handleCheckoutWhatsApp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cartList.length === 0) return;

    // Async push of inquiry to ERPNext Opportunity ledger if configured
    if (erpConfigured) {
      try {
        await submitERPNextInquiry(cartList, clientName, businessName);
      } catch (err: any) {
        console.error("ERPNext Inquiry submission skipped or failed:", err);
      }
    }

    const nameStr = clientName.trim() ? `Client Name: ${clientName.trim()}` : 'Visitor';
    const bizStr = businessName.trim() ? `Business Name: ${businessName.trim()}` : 'N/A';
    
    let messageText = `*OFFICIAL INQUIRY - PT SUMBER MAKMUR SELARAS*\n`;
    messageText += `---------------------------------------\n`;
    messageText += `👤 ${nameStr}\n`;
    messageText += `🏢 ${bizStr}\n`;
    messageText += `📅 Date: ${new Date().toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })}\n\n`;
    messageText += `*REQUESTED WHOLESALE ITEMS:*\n`;

    cartList.forEach((item, index) => {
      const costRaw = parseInt(item.product.price.replace(/,/g, ''));
      const lineCost = costRaw * item.quantity;
      const formattedLineCost = lineCost.toLocaleString('id-ID');
      
      messageText += `${index + 1}. *[${item.product.category}]* ${item.product.title}\n`;
      messageText += `   Quantity: *${item.quantity}* (Price: Rp ${item.product.price} ${item.product.unit})\n`;
      messageText += `   Subtotal: Rp ${formattedLineCost}\n\n`;
    });

    const totalCost = cartList.reduce((acc, item) => {
      const cost = parseInt(item.product.price.replace(/,/g, ''));
      return acc + (cost * item.quantity);
    }, 0);

    messageText += `💰 *Estimated Total Value: Rp ${totalCost.toLocaleString('id-ID')}*\n`;
    messageText += `---------------------------------------\n`;
    messageText += `Please contact me to discuss wholesale volume discounts, stock availability, and logistics schedule. Thank you!\n`;

    const encodedText = encodeURIComponent(messageText);
    const whatsappUrl = `https://wa.me/6282117897715?text=${encodedText}`;
    window.open(whatsappUrl, '_blank');
  };

  // Dynamic Product list loaded from localStorage or ERPNext with structural fallback
  const [productList, setProductList] = useState<Product[]>(() => {
    const saved = localStorage.getItem('sms_products_cms');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Failed to parse saved product listings from local storage:", e);
      }
    }
    return PRODUCTS;
  });

  // Sync with ERPNext if configured
  useEffect(() => {
    if (erpConfigured) {
      setIsLoading(true);
      fetchERPNextItems()
        .then((items) => {
          setProductList(items);
          setErpError(null);
        })
        .catch((err: any) => {
          console.error("Failed to sync products from ERPNext:", err);
          setErpError(err.message || "Failed to fetch items from ERPNext");
        })
        .finally(() => {
          setIsLoading(false);
        });
    }
  }, [erpConfigured]);


  // Categories helper
  const categories = ['ALL', 'COFFEE', 'GROCERIES'] as const;

  // Filter & sort logic
  const filteredProducts = useMemo(() => {
    let result = [...productList];

    // Filter by category
    if (selectedCategory !== 'ALL') {
      result = result.filter(p => p.category === selectedCategory);
    }

    // Filter by query
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        p => 
          p.title.toLowerCase().includes(q) || 
          p.subCategory.toLowerCase().includes(q) || 
          p.description.toLowerCase().includes(q)
      );
    }

    // Sort by criteria
    if (sortBy === 'name-asc') {
      result.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortBy === 'price-asc') {
      result.sort((a, b) => {
        const pA = parseInt(a.price.replace(/,/g, ''));
        const pB = parseInt(b.price.replace(/,/g, ''));
        return pA - pB;
      });
    } else if (sortBy === 'price-desc') {
      result.sort((a, b) => {
        const pA = parseInt(a.price.replace(/,/g, ''));
        const pB = parseInt(b.price.replace(/,/g, ''));
        return pB - pA;
      });
    }

    return result;
  }, [productList, searchQuery, selectedCategory, sortBy]);

  return (
    <div className="min-h-screen bg-[#FEFEFE] flex flex-col relative tracking-normal text-sms-charcoal font-sans selection:bg-sms-red selection:text-white pb-12">

      {/* =========================================================
          BAREBONES NAVBAR (Centered Logo, Burger menu, Left shortcut)
          ========================================================= */}
      <header className="bg-white border-b border-[#EEEEEE] py-1.5 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 md:px-[67.5px] grid grid-cols-3 items-center">
          
          {/* Left Column: small brand indicator */}
          <div className="flex justify-start">
            <span className="text-stone-400 font-mono text-[9px] md:text-[10px] uppercase tracking-wider">
              SMS Bogor
            </span>
          </div>

          {/* Center Column: Perfectly Centered Logo */}
          <div className="flex justify-center">
            <Logo 
              variant="standard" 
              className="w-[100px] md:w-[120px] h-auto"
              ignoreSafetyPadding={true}
            />
          </div>

          {/* Right Column: Cart and Burger menu icons */}
          <div className="flex justify-end items-center gap-3">
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 text-sms-charcoal hover:text-sms-red focus:outline-none transition-colors duration-150 cursor-pointer"
              aria-label="Open inquiry cart"
            >
              <ShoppingCart size={22} />
              {cartList.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-sms-red text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center border-2 border-white shadow-sm animate-pulse">
                  {cartList.reduce((acc, i) => acc + i.quantity, 0)}
                </span>
              )}
            </button>

            <button
              onClick={() => setIsMenuOpen(true)}
              className="p-2 text-sms-charcoal hover:text-sms-red focus:outline-none transition-colors duration-150 cursor-pointer"
              aria-label="Open navigation menu"
            >
              <Menu size={22} />
            </button>
          </div>
          
        </div>
      </header>

      {/* =========================================================
          PRODUCT DISPLAY CASE (ETALASE)
          ========================================================= */}
      <main className="flex-grow max-w-7xl mx-auto w-full px-6 md:px-[67.5px] py-12">
        
        {/* Header Layout */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="space-y-1.5 text-left">
            <h2 className="text-sms-red font-bold tracking-tight text-3xl">
              Products
            </h2>
            <p className="text-stone-500 text-sm">
              Premium coffee beans and selected F&B ingredients catalog.
            </p>
            
            {/* ERPNext Integration Connection Badge */}
            <div className="pt-1 flex items-center gap-2">
              {erpConfigured ? (
                isLoading ? (
                  <span className="inline-flex items-center gap-1.5 bg-amber-50 text-amber-700 border border-amber-200/50 text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                    Syncing ERPNext v16...
                  </span>
                ) : erpError ? (
                  <span className="inline-flex items-center gap-1.5 bg-red-50 text-red-700 border border-red-200/50 text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5" title={erpError}>
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
                    ERPNext Sync Failed
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-700 border border-emerald-200/50 text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    ERPNext v16 Connected
                  </span>
                )
              ) : (
                <span className="inline-flex items-center gap-1.5 bg-stone-100 text-stone-500 border border-neutral-200 text-[9px] font-bold uppercase tracking-wider px-2.5 py-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-stone-400" />
                  Local Mock Data (Configurable with ERPNext v16 API)
                </span>
              )}
            </div>
          </div>
        </div>

        {/* =========================================================
            CATALOG INTERACTIVE CONTROLS (Search, Filter, Sort)
            ========================================================= */}
        <div className="border border-neutral-200 p-5 mb-8 bg-neutral-50 flex flex-col lg:flex-row gap-4 justify-between items-center">
          
          {/* Search Input Bar */}
          <div className="relative w-full lg:max-w-md">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-stone-400">
              <Search size={18} />
            </span>
            <input
              type="text"
              placeholder="Search premium beans, french fries, matcha mixers..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-neutral-300 py-3 pl-11 pr-4 text-sm tracking-wide text-sms-charcoal focus:outline-none focus:border-sms-red focus:ring-1 focus:ring-sms-red transition-all"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute inset-y-0 right-0 flex items-center pr-3.5 text-stone-400 hover:text-sms-red"
              >
                <X size={16} />
              </button>
            )}
          </div>

          {/* Filtration & Sort Controls */}
          <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto justify-end">
            
            {/* Category Filter Group */}
            <div className="flex border border-neutral-300 bg-white overflow-hidden shrink-0">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-5 py-3 text-xs font-bold uppercase tracking-wider transition-colors duration-200 cursor-pointer ${
                    selectedCategory === cat 
                      ? 'bg-sms-charcoal text-white' 
                      : 'text-sms-charcoal hover:bg-neutral-100'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Sorting Dropdown Selection */}
            <div className="relative inline-block w-full sm:w-52 shrink-0">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-stone-400 pointer-events-none">
                <ArrowUpDown size={15} />
              </span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="w-full bg-white border border-neutral-300 py-3 pl-10 pr-10 text-xs font-bold uppercase tracking-wider text-sms-charcoal appearance-none focus:outline-none focus:border-sms-red"
              >
                <option value="none">Sort: Default</option>
                <option value="name-asc">Alphabetical (A - Z)</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3.5 text-stone-400 border-l border-neutral-200">
                <ChevronDown size={14} />
              </div>
            </div>

          </div>

        </div>

        {/* Active Filter Clear Helper bar */}
        {(searchQuery || selectedCategory !== 'ALL' || sortBy !== 'none') && (
          <div className="flex flex-wrap gap-2 items-center mb-6">
            <span className="text-xs text-stone-400 lowercase font-medium">Applied selectors:</span>
            
            {selectedCategory !== 'ALL' && (
              <span className="inline-flex items-center gap-1.5 bg-neutral-100 text-sms-charcoal text-[11px] font-bold uppercase px-2.5 py-1">
                Category: {selectedCategory}
                <button onClick={() => setSelectedCategory('ALL')} className="hover:text-sms-red"><X size={12} /></button>
              </span>
            )}
            {searchQuery && (
              <span className="inline-flex items-center gap-1.5 bg-neutral-100 text-sms-charcoal text-[11px] font-bold uppercase px-2.5 py-1">
                Query: "{searchQuery}"
                <button onClick={() => setSearchQuery('')} className="hover:text-sms-red"><X size={12} /></button>
              </span>
            )}
            {sortBy !== 'none' && (
              <span className="inline-flex items-center gap-1.5 bg-neutral-100 text-sms-charcoal text-[11px] font-bold uppercase px-2.5 py-1">
                Sorting rule active
                <button onClick={() => setSortBy('none')} className="hover:text-sms-red"><X size={12} /></button>
              </span>
            )}

            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('ALL');
                setSortBy('none');
              }}
              className="text-xs text-sms-red font-bold hover:underline py-1 px-2 uppercase tracking-wide ml-auto"
            >
              Clear All
            </button>
          </div>
        )}

        {/* =========================================================
            THE PRODUCT GRID 4-COLUMN DESIGN (No border-radius!)
            ========================================================= */}
        {filteredProducts.length === 0 ? (
          <div className="border border-dashed border-neutral-300 p-16 text-center text-stone-400 font-sans">
            <HelpCircle className="mx-auto text-neutral-300 mb-4" size={48} />
            <p className="text-base font-bold text-sms-charcoal">No products matching filters found</p>
            <p className="text-xs mt-1">Try resetting your typing or switching your category parameters above.</p>
            <button 
              onClick={() => { setSearchQuery(''); setSelectedCategory('ALL'); }}
              className="mt-6 border border-sms-red text-sms-red py-2 px-6 text-xs font-bold uppercase tracking-wider hover:bg-neutral-50 cursor-pointer"
            >
              Reset Search
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                cartQty={cartList.find(item => item.product.id === p.id)?.quantity || 0}
                onAddToCart={handleAddToCart}
              />
            ))}
          </div>
        )}
 
      </main>

      {/* =========================================================
          INTERACTIVE INQUIRY CART DRAWER (SLIDES IN FROM RIGHT)
          ========================================================= */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartList={cartList}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveFromCart={handleRemoveFromCart}
        onClearCart={handleClearCart}
        clientName={clientName}
        setClientName={setClientName}
        businessName={businessName}
        setBusinessName={setBusinessName}
        onCheckout={handleCheckoutWhatsApp}
      />

      {/* =========================================================
          INTERACTIVE NAVIGATION BURGER MENU (TOP DROPDOWN OVERLAY)
          ========================================================= */}
      {isMenuOpen && (
        <>
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-black/40 z-[1049] animate-fade-in cursor-pointer"
            onClick={() => setIsMenuOpen(false)}
          />
          
          {/* Top Panel - Simple vertical list layout */}
          <div className="fixed top-0 left-0 right-0 bg-white z-[1050] border-b border-neutral-200 shadow-lg animate-slide-down">
            <div className="max-w-md mx-auto px-6 py-6 relative">
              
              {/* Close Button */}
              <button 
                onClick={() => setIsMenuOpen(false)}
                className="absolute top-4 right-4 text-stone-500 hover:text-sms-red p-1 cursor-pointer focus:outline-none"
                aria-label="Close navigation menu"
              >
                <X size={20} />
              </button>
 
              {/* Simple Vertical List of Buttons */}
              <nav className="flex flex-col space-y-1 pt-4 text-center">
                {[
                  { label: 'Home', action: () => { window.scrollTo({ top: 0, behavior: 'smooth' }); } },
                  { label: 'Our Story', action: () => {} },
                  { label: 'Product', action: () => {} },
                  { label: 'Shop', action: () => {} },
                  { label: 'Contact Us', action: () => {} },
                ].map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      item.action();
                      setIsMenuOpen(false);
                    }}
                    className="w-full text-center py-2.5 text-base font-semibold text-sms-charcoal hover:text-sms-red transition-all cursor-pointer"
                  >
                    {item.label}
                  </button>
                ))}
              </nav>
 
            </div>
          </div>
        </>
      )}
 
    </div>
  );
}
