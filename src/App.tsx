import React, { useState, useMemo } from 'react';
import { 
  Search, 
  Filter, 
  ArrowUpDown, 
  Share2, 
  ShoppingBag, 
  Trash2, 
  Check, 
  X, 
  MapPin, 
  Send, 
  Plus, 
  Minus,
  MessageSquare,
  HelpCircle,
  ExternalLink,
  ChevronDown,
  Coffee,
  Building2
} from 'lucide-react';

import Logo from './components/Logo';
import { PRODUCTS, Product } from './data/products';
import ExperienceMap from './components/ExperienceMap';
import { AdminEditorPanel } from './components/AdminEditorPanel';

export default function App() {
  // Navigation states
  const [activeNav, setActiveNav] = useState('home');

  // Search, filter, sorting catalog state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'ALL' | 'COFFEE' | 'GROCERIES'>('ALL');
  const [sortBy, setSortBy] = useState<'none' | 'name-asc' | 'price-asc' | 'price-desc'>('none');

  // Interactive Inquiry Cart state ('Inquiry List')
  const [inquiryList, setInquiryList] = useState<{ product: Product; quantity: number }[]>([]);
  const [isInquiryTrayOpen, setIsInquiryTrayOpen] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [isFormSubmitted, setIsFormSubmitted] = useState(false);

  // General feedback states
  const [alertMessage, setAlertMessage] = useState<string | null>(null);

  // Dynamic Product list loaded from localStorage with structural fallback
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

  // Dynamic Hero Section configuration state
  const [heroConfig, setHeroConfig] = useState(() => {
    const saved = localStorage.getItem('sms_hero_config');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return {
      highlight: 'Official Importer & General F&B Wholesaler',
      headline: 'Sumber Makmur Selaras',
      subheadline: 'The Absolute F&B Ingredient Architecture & Custom Coffee Roast Specialists.',
      description: 'We construct robust, certified supply cascades for modern retail food operations, gourmet cafes, and industrial bakeries across West Java from our Bogor corporate base. Seamlessly integrated with Coffeeshop Selaras for live application tasting.',
      badgeTitle: 'Bogor',
      badgeSub: 'Experience Hub',
      stat1Num: '100%',
      stat1Label: 'Certified Halal',
      stat2Num: '24h',
      stat2Label: 'Bogor Delivery',
      stat3Num: '500+',
      stat3Label: 'Active Partners',
      imageUrl: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&q=80&w=800',
      imageAlt: 'PT Sumber Makmur Selaras Specialty Coffee Bean Selection',
      imageCaption: 'Premium Origin Selection',
      imagePriceLabel: 'West Java Preanger Honey',
      imagePriceVal: 'ONLY Rp 230k / kg'
    };
  });

  // Dynamic About block configuration state
  const [aboutConfig, setAboutConfig] = useState(() => {
    const saved = localStorage.getItem('sms_about_config');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return {
      aboutSubtitle: 'Page 3 Ecosystem Story',
      aboutHeading: 'The SMS Unified Food & Beverage Canopy',
      aboutMainText: 'Sumber Makmur Selaras goes beyond simple container transport dynamics. We construct an integrated F&B network bridging raw crop collection and final commercial application tables. Our core business focuses on providing a comprehensive and reliable supply of food and beverage ingredients. By coupling logistical capabilities with our own commercial testing space, we validate taste and application before distribution.',
      aboutMainHighlight: 'Our core business focuses on providing a comprehensive and reliable supply of food and beverage ingredients.',
      block1Title: 'Wholesale Grocery & Cafe Staples',
      block1Text: 'Secure bulk purchase of coffee beans, imported frozen french fries, syrups, matcha powdered mixers, dairy alternatives, and wholesale confectionery ingredients directly at raw import prices.',
      block1Label: '🟢 UPSTREAM ACCESS HUB',
      block2Title: 'Real Application Experience',
      block2Text: 'Through Coffeeshop Selaras, cafe owners can experiment with recipes, train baristas under rigorous operational pressures, and perfect drink presentations before rollouts.',
      block2Label: '🔵 DOWNSTREAM MENU SPACE',
      block3Title: 'In-House Quality Control',
      block3Text: 'Before any batch enters local cafe stores, our sensory specialists perform extraction yields, viscosity maps, thermal stability trials, and consistency assays to guarantee excellence.',
      block3Label: '🔴 INTEGRATED CONNECTION HUB'
    };
  });

  // Dynamic Experience Center Configuration State
  const [experienceConfig, setExperienceConfig] = useState(() => {
    const saved = localStorage.getItem('sms_experience_config');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return {
      subtitle: 'Menu Application Spotlights',
      heading: 'Coffeeshop Selaras: The Menu Experience Center',
      descriptionText: 'Taste is objective when served in a real cafe cup. Rather than evaluating ingredient metrics purely on cardboard specification sheets, PT Sumber Makmur Selaras invites local business owners, food managers, and baristas to sample complete applications at our flagship lab.',
      procedureTitle: '🧪 Menu validation procedures:',
      step1: 'Direct extraction yields of signature Bogor espresso roasts.',
      step2: 'Thermal consistency checks of barista milk and organic palm syrups.',
      step3: 'Crunch recovery benchmarks of shoestring fries starters.',
      step4: 'In-House client custom branding consultations.',
      appointmentSubtitle: '* Note: Ingredient sessions and barista trainings are hosted daily strictly by secure appointment. Use the form below or contact our WhatsApp.',
      operatingHours: '📢 OPEN EVERYDAY: 09AM - 10PM',
      formTitle: 'Request Consultation Appointment',
      mapLabel: 'Bogor Coordinate Grid',
      mapHeading: 'PT SMS Logistics & Cafe Locations',
      logisticsTitle: 'Logistics Warehouse Dispatch:',
      logisticsText: 'Authorized distributions depart daily from our Malabar depot, delivering directly to cafes in Bogor, Depok, and Jakarta Raya with strict cold-chain freshness preservation.'
    };
  });

  // Capture UTM parameters for high-impact SEM campaign attribution
  const [utmParams, setUtmParams] = useState<{
    source?: string;
    medium?: string;
    campaign?: string;
    gclid?: string;
  }>({});

  // Dynamic Browser Document Title based on active catalog sections & page context (SEO optimization)
  React.useEffect(() => {
    const titles: { [key: string]: string } = {
      home: 'Sumber Makmur Selaras — Official F&B Ingredients Supplier & Specialty Coffee Roasters Bogor',
      about: 'Ecosystem Story — PT Sumber Makmur Selaras | Premium West Java Wholesale',
      catalog: 'F&B Ingredients Catalog — PT Sumber Makmur Selaras | Bulk Beans, Syrups & Bakery',
      experience: 'Coffeeshop Selaras Experience Space — Menu Consulting & Lab Bogor',
      admin: 'CMS Management Panel — PT. Sumber Makmur Selaras'
    };
    if (titles[activeNav]) {
      document.title = titles[activeNav];
    }
  }, [activeNav]);

  // Read UTM tracking metrics on page initialization (SEM campaign integration)
  React.useEffect(() => {
    try {
      const searchParams = new URLSearchParams(window.location.search);
      const params: typeof utmParams = {};
      
      const utmSource = searchParams.get('utm_source');
      const utmMedium = searchParams.get('utm_medium');
      const utmCampaign = searchParams.get('utm_campaign');
      const gclid = searchParams.get('gclid');
      
      if (utmSource) params.source = utmSource;
      if (utmMedium) params.medium = utmMedium;
      if (utmCampaign) params.campaign = utmCampaign;
      if (gclid) params.gclid = gclid;
      
      if (Object.keys(params).length > 0) {
        setUtmParams(params);
      }
    } catch (err) {
      console.error("Failed to parse acquisition UTM parameters:", err);
    }
  }, []);

  // Quick info lists
  const categories = ['ALL', 'COFFEE', 'GROCERIES'] as const;

  // Smoother scroll helper
  const scrollToSection = (id: string, navName: string) => {
    setActiveNav(navName);
    if (navName === 'admin') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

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

  // Interactive cart management functions
  const handleAddToInquiry = (product: Product) => {
    setInquiryList(prev => {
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
    
    // Trigger quick visual notification banner
    setAlertMessage(`Added "${product.title}" to inquiry list`);
    setTimeout(() => setAlertMessage(null), 3000);
  };

  const handleUpdateQuantity = (productId: string, delta: number) => {
    setInquiryList(prev => {
      return prev.map(item => {
        if (item.product.id === productId) {
          const newQty = item.quantity + delta;
          return { ...item, quantity: newQty < 1 ? 1 : newQty };
        }
        return item;
      });
    });
  };

  const handleRemoveFromInquiry = (productId: string) => {
    setInquiryList(prev => prev.filter(item => item.product.id !== productId));
  };

  // Compile final structured Whatsapp Text and direct redirection
  const handleCompileWhatsappInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (inquiryList.length === 0) return;

    const nameStr = customerName.trim() ? `Customer Name: ${customerName.trim()}` : 'Visitor';
    const bizStr = businessName.trim() ? `Business Name: ${businessName.trim()}` : 'N/A';
    
    let messageText = `*INQUIRY FORM - PT SUMBER MAKMUR SELARAS*\n`;
    messageText += `---------------------------------------\n`;
    messageText += `👤 ${nameStr}\n`;
    messageText += `🏢 ${bizStr}\n`;
    messageText += `📅 Date: ${new Date().toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })}\n\n`;
    messageText += `*REQUESTED INGREDIENT LIST:*\n`;

    inquiryList.forEach((item, index) => {
      const costRaw = parseInt(item.product.price.replace(/,/g, ''));
      const lineCost = costRaw * item.quantity;
      const formattedLineCost = lineCost.toLocaleString('id-ID');
      
      messageText += `${index + 1}. *[${item.product.category}]* ${item.product.title}\n`;
      messageText += `   Quantity: *${item.quantity}* (Price: Rp ${item.product.price} ${item.product.unit})\n`;
      messageText += `   Subtotal: Rp ${formattedLineCost}\n\n`;
    });

    const totalCost = inquiryList.reduce((acc, item) => {
      const cost = parseInt(item.product.price.replace(/,/g, ''));
      return acc + (cost * item.quantity);
    }, 0);

    messageText += `💰 *Estimated Total Inquiry: Rp ${totalCost.toLocaleString('id-ID')}*\n`;
    messageText += `---------------------------------------\n`;
    messageText += `Please contact me to discuss stock validation, customized volume prices, and shipping logistics to my location. Thank you!\n`;

    // Append marketing campaign conversion details for SEM tracking
    if (Object.keys(utmParams).length > 0) {
      messageText += `\n📊 *MARKETING ATTRIBUTION DETAILS:*\n`;
      if (utmParams.source) messageText += `- Channel Source: ${utmParams.source}\n`;
      if (utmParams.medium) messageText += `- Medium (CPC/Ads): ${utmParams.medium}\n`;
      if (utmParams.campaign) messageText += `- Campaign Name: ${utmParams.campaign}\n`;
      if (utmParams.gclid) messageText += `- Google Click ID: ${utmParams.gclid}\n`;
    }

    // Encode text and redirect to standard Whatsapp business number
    const encodedText = encodeURIComponent(messageText);
    const whatsappUrl = `https://wa.me/6282117897715?text=${encodedText}`;
    
    // Redirect
    window.open(whatsappUrl, '_blank');
    setIsFormSubmitted(true);
  };

  // Direct single product inquiry bypass
  const handleDirectItemInquiry = (product: Product) => {
    let directText = `*PT SUMBER MAKMUR SELARAS - INSTANT INQUIRY*\n`;
    directText += `---------------------------------------\n`;
    directText += `I would like to inquire about this product availability & volume pricing:\n\n`;
    directText += `📦 *Product Name:* ${product.title}\n`;
    directText += `🏷️ *Category:* ${product.category}\n`;
    directText += `💰 *Standard Price:* Rp ${product.price} ${product.unit}\n`;
    if (product.packaging) {
      directText += `📦 *Packaging:* ${product.packaging}\n`;
    }
    directText += `---------------------------------------\n`;
    directText += `Please send us more details regarding stock quantities at your Bogor center and coffee application testing appointments.\n`;

    // Append marketing campaign conversion details for SEM tracking
    if (Object.keys(utmParams).length > 0) {
      directText += `\n📊 *MARKETING ATTRIBUTION DETAILS:*\n`;
      if (utmParams.source) directText += `- Channel Source: ${utmParams.source}\n`;
      if (utmParams.medium) directText += `- Medium (CPC/Ads): ${utmParams.medium}\n`;
      if (utmParams.campaign) directText += `- Campaign Name: ${utmParams.campaign}\n`;
      if (utmParams.gclid) directText += `- Google Click ID: ${utmParams.gclid}\n`;
    }

    const encodedText = encodeURIComponent(directText);
    const whatsappUrl = `https://wa.me/6282117897715?text=${encodedText}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="min-h-screen bg-[#FEFEFE] relative tracking-normal text-sms-charcoal font-sans selection:bg-sms-red selection:text-white">

      {/* FIXED BANNER SYSTEM ALERTS */}
      {alertMessage && (
        <div className="fixed bottom-24 sm:bottom-6 right-6 z-50 bg-sms-charcoal text-white border-l-4 border-sms-red shadow-xl px-5 py-4 flex items-center gap-3 animate-bounce">
          <ShoppingBag size={18} className="text-sms-red" />
          <span className="text-xs font-bold uppercase tracking-wider">{alertMessage}</span>
          <button onClick={() => setAlertMessage(null)} className="text-white hover:text-sms-red ml-2">
            <X size={14} />
          </button>
        </div>
      )}

      {/* FLOATING WHATSAPP CTA - Mobile Only (Perfect Circle) */}
      <a
        href="https://wa.me/6282117897715"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-[999] md:hidden flex items-center justify-center w-14 h-14 bg-[#25D366] text-white rounded-full shadow-2xl hover:brightness-110 active:scale-95 transition-all border-2 border-white"
        id="floating-wa-mobile"
        aria-label="Contact via WhatsApp"
      >
        <svg className="w-7 h-7 fill-white shrink-0" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.713-1.458L0 24zm6.59-15.111c-.302-.672-.619-.686-.906-.698-.235-.01-.504-.01-.772-.01-.269 0-.707.101-1.078.508-.372.406-1.417 1.385-1.417 3.376 0 1.99 1.446 3.911 1.648 4.183.202.271 2.802 4.414 6.877 6.002 3.39 1.321 4.08 1.057 4.823.987.743-.069 2.399-.98 2.736-1.928.337-.948.337-1.758.236-1.928-.101-.171-.371-.271-.775-.472-.405-.202-2.399-1.183-2.77-1.318-.37-.136-.64-.202-.906.202-.269.407-1.04 1.318-1.275 1.59-.235.27-.471.303-.876.101-.405-.202-1.71-.629-3.257-2.01-1.203-1.073-2.015-2.4-2.25-2.805-.236-.406-.025-.625.177-.825.182-.181.405-.473.608-.71.202-.236.269-.406.404-.678.136-.271.069-.509-.033-.71-.102-.202-.906-2.185-1.241-2.99z"/>
        </svg>
      </a>

      {/* =========================================================
          FEATURE 1: GLOBAL NAVIGATION HEADER
          ========================================================= */}
      <header className="sticky top-0 z-[1001] bg-white h-[80px] border-b border-[#EEEEEE] transition-all duration-300">
        <div className="h-full px-6 md:px-[67.5px] flex items-center justify-between relative">
          
          {/* Left: Logo with its strict 2rem container safety bounds (built-in in Logo) */}
          <div className="h-full flex items-center absolute left-1/2 md:static md:translate-x-0 -translate-x-1/2 md:-ml-8">
            <a 
              href="#" 
              onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); setActiveNav('home'); }}
              className="block cursor-pointer transition-transform duration-300 active:scale-95"
            >
              {/* Desktop logo fixed 140px, mobile drops slightly, standard variant */}
              <Logo 
                variant="standard" 
                className="w-[125px] md:w-[155px] h-auto p-4 md:p-8"
              />
            </a>
          </div>

          {/* Center Links (Helvetica, size 15px, medium weight) */}
          <nav className="hidden md:flex items-center space-x-8">
            {[
              { label: 'Home', id: 'home-sec', nav: 'home' },
              { label: 'Ecosystem Story', id: 'about-sec', nav: 'about' },
              { label: 'Product Catalog', id: 'catalog-sec', nav: 'catalog' },
              { label: 'Experience Center', id: 'experience-sec', nav: 'experience' },
            ].map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id, link.nav)}
                className={`text-[15px] font-medium uppercase tracking-wider transition-colors duration-200 focus:outline-none cursor-pointer ${
                  activeNav === link.nav 
                    ? 'text-sms-red font-bold' 
                    : 'text-sms-charcoal hover:text-sms-red'
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Right Section: Pill WhatsApp CTA Button */}
          <div className="flex items-center gap-4 ml-auto md:ml-0 z-10 relative">
            {/* Direct Inquiry Shortcut Badge */}
            {inquiryList.length > 0 && (
              <button
                onClick={() => setIsInquiryTrayOpen(true)}
                className="relative bg-sms-yellow border border-sms-red text-sms-charcoal p-2.5 flex items-center gap-1 hover:brightness-105 active:scale-95 transition-all text-xs font-bold uppercase tracking-wider"
              >
                <ShoppingBag size={14} className="text-sms-red animate-pulse" />
                <span className="hidden sm:inline">Shortlist:</span>
                <span className="font-mercato text-lg text-sms-red leading-none font-bold ml-1">
                  {inquiryList.reduce((acc, i) => acc + i.quantity, 0)}
                </span>
              </button>
            )}

            <a
              href="https://wa.me/6282117897715"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center justify-center bg-sms-red text-white text-xs md:text-sm font-bold uppercase tracking-wider px-5 py-3 rounded-[50px] transition-transform duration-200 hover:scale-[1.02] shadow-sm cursor-pointer"
            >
              Contact WA
            </a>
          </div>

        </div>
      </header>

      <main className="flex-grow flex flex-col">

        {activeNav === 'admin' ? (
          <div id="admin-sec" className="bg-[#FAFAFA] min-h-screen py-12 px-6 md:px-[67.5px] max-w-7xl mx-auto w-full text-left">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between border-b border-neutral-200 pb-6 mb-8 gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-sms-green animate-ping"></span>
                  <span className="text-xs font-bold uppercase tracking-widest text-sms-green">PT. SMS CMS - LIVE PRODUCTION PIPELINE</span>
                </div>
                <h1 className="text-3xl font-black uppercase tracking-tight text-sms-charcoal mt-2">
                  Content Management Center
                </h1>
                <p className="text-sm text-stone-500 mt-1">
                  Adjust visual layouts, rewrite hero storylines, manage experience lab settings, and refine copy. Product inventory catalog is synchronized automatically with your external API pipeline.
                </p>
              </div>
              
              <div className="flex items-center gap-3">
                <button 
                  onClick={() => {
                    if (window.confirm("Restore all sections to factory default Indonesian wholesome layouts?")) {
                      localStorage.clear();
                      window.location.reload();
                    }
                  }}
                  className="bg-white hover:bg-neutral-100 text-sms-charcoal text-xs font-bold uppercase tracking-wider px-4 py-3 border border-neutral-300 transition-all"
                >
                  Factory Reset
                </button>
                <button 
                  onClick={() => {
                    setActiveNav('home');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="bg-sms-red hover:bg-black text-white text-xs font-bold uppercase tracking-wider px-5 py-3 transition-all font-sans"
                >
                  Live Preview Site
                </button>
              </div>
            </div>

            {/* CMS Tabbed Editor Panel Container */}
            <AdminEditorPanel 
              heroConfig={heroConfig}
              setHeroConfig={setHeroConfig}
              aboutConfig={aboutConfig}
              setAboutConfig={setAboutConfig}
              experienceConfig={experienceConfig}
              setExperienceConfig={setExperienceConfig}
              setAlertMessage={setAlertMessage}
            />
          </div>
        ) : (
          <>
      {/* =========================================================
          FEATURE 2: HERO SECTION (HOME PAGE)
          ========================================================= */}
      <section id="home-sec" className="relative overflow-hidden bg-white border-b border-[#EEEEEE]">
        
        {/* Responsive grid matching layout margins */}
        <div className="px-6 md:px-[67.5px] py-16 lg:py-[96px] max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Block (55% Text Layout) */}
            <div className="lg:col-span-7 flex flex-col justify-center space-y-8 z-10 text-left">
              
              {/* Highlight Line */}
              <div className="inline-flex items-center gap-3">
                <span className="w-10 h-1 bg-sms-red"></span>
                <span className="text-xs md:text-sm font-bold uppercase tracking-widest text-sms-charcoal">
                  {heroConfig.highlight}
                </span>
              </div>

              {/* H1 Main Heading */}
              <h1 
                className="text-sms-red font-bold tracking-tight text-left"
                style={{ fontSize: 'clamp(38px, 6vw, 62px)', lineHeight: '1.1' }}
              >
                {heroConfig.headline}
              </h1>

              {/* Sub-headline */}
              <h2 
                className="text-sms-charcoal font-semibold mt-2 tracking-tight text-left"
                style={{ fontSize: 'clamp(20px, 3vw, 28px)', lineHeight: '1.3' }}
              >
                {heroConfig.subheadline}
              </h2>

              <p className="text-stone-600 text-[16px] leading-[1.6] max-w-[620px]">
                {heroConfig.description}
              </p>

              {/* Inline CTAs (Primary & Secondary Outlined) */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                {/* Button A (Primary) */}
                <button
                  onClick={() => scrollToSection('catalog-sec', 'catalog')}
                  className="bg-sms-red border text-white hover:brightness-110 active:scale-[0.98] transition-all text-xs font-bold uppercase tracking-wider py-4 px-8 text-center cursor-pointer"
                >
                  Explore Ingredient Catalog
                </button>

                {/* Button B (Secondary) */}
                <button
                  onClick={() => scrollToSection('experience-sec', 'experience')}
                  className="border-2 border-sms-red text-sms-red bg-transparent hover:bg-neutral-50 active:scale-[0.98] transition-all text-xs font-bold uppercase tracking-wider py-4 px-8 text-center cursor-pointer"
                >
                  Schedule Experience Test
                </button>
              </div>

              {/* Technical Certifications Bar */}
              <div className="grid grid-cols-3 gap-4 pt-10 border-t border-neutral-100 max-w-md">
                <div>
                  <span className="block font-mercato text-sms-red text-3xl font-bold leading-none">{heroConfig.stat1Num}</span>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-stone-400 mt-1 block">{heroConfig.stat1Label}</span>
                </div>
                <div>
                  <span className="block font-mercato text-sms-red text-3xl font-bold leading-none">{heroConfig.stat2Num}</span>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-stone-400 mt-1 block">{heroConfig.stat2Label}</span>
                </div>
                <div>
                  <span className="block font-mercato text-sms-red text-3xl font-bold leading-none">{heroConfig.stat3Num}</span>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-stone-400 mt-1 block">{heroConfig.stat3Label}</span>
                </div>
              </div>

            </div>

            {/* Right Block (45% Visual Layout) */}
            <div className="lg:col-span-5 relative w-full flex justify-center items-center py-8 lg:py-0">
              
              {/* Supergraphic Canopy Pattern (5 solid vertical stripes behind image) */}
              <div className="absolute w-full h-[110%] -top-[5%] left-0 grid grid-cols-5 opacity-90 -z-0 pointer-events-none">
                <div className="bg-sms-red h-full w-full" />
                <div className="bg-white h-full w-full" />
                <div className="bg-sms-red h-full w-full" />
                <div className="bg-white h-full w-full" />
                <div className="bg-sms-red h-full w-full" />
              </div>

              {/* Main Overlaid Composition Box */}
              <div className="relative bg-white border border-neutral-200 p-4 shadow-2xl w-[90%] md:w-[85%] z-10">
                <div className="relative overflow-hidden aspect-square flex items-center justify-center bg-stone-100">
                  <img
                    src={heroConfig.imageUrl}
                    alt={heroConfig.imageAlt}
                    className="w-full h-full object-cover grayscale transition-all duration-700 hover:grayscale-0 hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  {/* Visual Title Overlay inside composition box */}
                  <div className="absolute bottom-4 left-4 bg-sms-charcoal text-white py-1.5 px-3 uppercase text-[10px] tracking-widest font-mono">
                    {heroConfig.imageCaption}
                  </div>
                </div>

                <div className="pt-4 flex justify-between items-center bg-white">
                  <div>
                    <span className="block text-xs text-stone-400 uppercase font-semibold">{heroConfig.imagePriceLabel}</span>
                    <strong className="text-sm font-bold text-sms-charcoal">{heroConfig.imagePriceLabel}</strong>
                  </div>
                  <div className="bg-sms-yellow px-2 py-1 border border-sms-red">
                    <span className="font-mercato text-sms-red text-base font-bold">{heroConfig.imagePriceVal}</span>
                  </div>
                </div>
              </div>

              {/* Abstract decorative accent badge */}
              <div className="absolute -bottom-2 -left-2 z-20 bg-sms-charcoal text-white p-5 max-w-[160px] hidden sm:block shadow-md">
                <span className="font-mercato text-sms-yellow text-4xl block font-bold leading-none">{heroConfig.badgeTitle}</span>
                <span className="text-[10px] uppercase font-bold tracking-widest text-stone-300 block mt-1">{heroConfig.badgeSub}</span>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* =========================================================
          FEATURE 3: COMPANY PROFILE BLOCK (ECOSYSTEM STORY)
          ========================================================= */}
      <section id="about-sec" className="relative bg-[#FAFAFA] border-b border-[#EEEEEE]">
        
        {/* Strict Page 26 Section block vertical padding (96px) */}
        <div className="px-6 md:px-[67.5px] py-[96px] max-w-7xl mx-auto">
          
          {/* Centered, narrow text block (max-width: 800px; margin: 0 auto) */}
          <div className="max-width-[800px] max-w-3xl mx-auto text-center mb-16">
            
            {/* Top Divider: SVG awning graphic showing 5 distinct red curved stripes storefront canopy */}
            <div className="flex justify-center items-center gap-2 mb-8">
              {[...Array(5)].map((_, i) => (
                <svg 
                  key={i} 
                  width="36" 
                  height="36" 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  xmlns="http://www.w3.org/2000/svg"
                  className="transition-transform duration-300 hover:scale-115"
                >
                  {/* Curved storefront awning slice representing SMS roof */}
                  <path d="M 0,0 H 24 V 16 C 24 22, 0 22, 0 16 Z" fill="var(--sms-bright-red)" />
                </svg>
              ))}
            </div>

            {/* Custom Brand Header */}
            <span className="text-xs font-bold uppercase text-sms-blue tracking-widest block mb-3">
              {aboutConfig.aboutSubtitle}
            </span>
            
            <h2 className="text-sms-red font-bold tracking-tight mb-8">
              {aboutConfig.aboutHeading}
            </h2>

            {/* Main Copy Paragraph with dynamic text and highlighted phrase */}
            <p className="text-[18px] text-sms-dark-charcoal leading-[1.8] text-center px-4">
              {aboutConfig.aboutMainText.includes(aboutConfig.aboutMainHighlight) ? (
                <>
                  {aboutConfig.aboutMainText.split(aboutConfig.aboutMainHighlight)[0]}
                  <span 
                    className="font-semibold underline decoration-sms-red decoration-2 underline-offset-4"
                    style={{ textDecoration: 'underline' }}
                  >
                    {aboutConfig.aboutMainHighlight}
                  </span>
                  {aboutConfig.aboutMainText.split(aboutConfig.aboutMainHighlight)[1]}
                </>
              ) : (
                aboutConfig.aboutMainText
              )}
            </p>

          </div>

          {/* The Ecosystem Graphic Grid (3 Blocks with exact border colors) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mt-12">
            
            {/* Block 1: Upstream Block (Italy Green Border) */}
            <div className="bg-white p-8 border-2 border-sms-green flex flex-col justify-between hover:shadow-lg transition-shadow duration-300">
              <div>
                <div className="w-12 h-12 bg-emerald-50 text-sms-green flex items-center justify-center mb-6">
                  <Check size={24} className="stroke-[3]" />
                </div>
                <h3 className="text-xl font-bold uppercase text-sms-charcoal tracking-tight mb-3">
                  {aboutConfig.block1Title}
                </h3>
                <p className="text-sm text-stone-600 leading-relaxed mb-6">
                  {aboutConfig.block1Text}
                </p>
              </div>
              <span className="text-xs font-bold uppercase tracking-wider text-sms-green mt-4 block">
                {aboutConfig.block1Label}
              </span>
            </div>

            {/* Block 2: Downstream Block (Sapphire Blue Border) */}
            <div className="bg-white p-8 border-2 border-sms-blue flex flex-col justify-between hover:shadow-lg transition-shadow duration-300">
              <div>
                <div className="w-12 h-12 bg-blue-50 text-sms-blue flex items-center justify-center mb-6">
                  <Coffee size={24} className="stroke-[3]" />
                </div>
                <h3 className="text-xl font-bold uppercase text-sms-charcoal tracking-tight mb-3">
                  {aboutConfig.block2Title}
                </h3>
                <p className="text-sm text-stone-600 leading-relaxed mb-6">
                  {aboutConfig.block2Text}
                </p>
              </div>
              <span className="text-xs font-bold uppercase tracking-wider text-sms-blue mt-4 block">
                {aboutConfig.block2Label}
              </span>
            </div>

            {/* Block 3: Connection Hub (Bright Red Border) */}
            <div className="bg-white p-8 border-2 border-sms-red flex flex-col justify-between hover:shadow-lg transition-shadow duration-300">
              <div>
                <div className="w-12 h-12 bg-red-50 text-sms-red flex items-center justify-center mb-6">
                  <Building2 size={24} className="stroke-[3]" />
                </div>
                <h3 className="text-xl font-bold uppercase text-sms-charcoal tracking-tight mb-3">
                  {aboutConfig.block3Title}
                </h3>
                <p className="text-sm text-stone-600 leading-relaxed mb-6">
                  {aboutConfig.block3Text}
                </p>
              </div>
              <span className="text-xs font-bold uppercase tracking-wider text-sms-red mt-4 block">
                {aboutConfig.block3Label}
              </span>
            </div>

          </div>

        </div>
      </section>

      {/* =========================================================
          FEATURE 4: INTERACTIVE PRODUCT CATALOG GRID (Page 16 Layout Blueprint)
          ========================================================= */}
      <section id="catalog-sec" className="relative bg-white border-b border-[#EEEEEE]">
        
        {/* Sectionblock vertical padding (96px) */}
        <div className="px-6 md:px-[67.5px] py-[96px] max-w-7xl mx-auto">
          
          {/* Header layout */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="bg-sms-red w-4 h-1 inline-block"></span>
                <span className="text-xs font-bold uppercase text-sms-red tracking-widest">
                  Page 16 Layout Blueprint
                </span>
              </div>
              <h2 className="text-sms-red font-bold tracking-tight">
                Corporate Ingredient Catalog
              </h2>
              <p className="text-stone-500 text-sm mt-1">
                Real-time search & interactive WhatsApp shortlist generator for PT SMS clients.
              </p>
            </div>

            {/* Quick shortlist toggle */}
            {inquiryList.length > 0 && (
              <button
                onClick={() => setIsInquiryTrayOpen(true)}
                className="bg-sms-yellow border-2 border-sms-red text-sms-charcoal py-3 px-6 text-xs font-bold uppercase tracking-wider flex items-center gap-2 animate-bounce cursor-pointer self-start md:self-auto"
              >
                <ShoppingBag size={14} className="text-sms-red" />
                Inquiry Shortlist Tray ({inquiryList.length})
              </button>
            )}
          </div>

          {/* =========================================================
              CATALOG INTERACTIVE CONTROLS (Search, Filter, Sort)
              ========================================================= */}
          <div className="border border-neutral-200 p-6 mb-8 bg-neutral-50 flex flex-col lg:flex-row gap-4 justify-between items-center">
            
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
                className="mt-6 border border-sms-red text-sms-red py-2 px-6 text-xs font-bold uppercase tracking-wider hover:bg-neutral-50"
              >
                Reset Search
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredProducts.map((p) => {
                const isInCart = inquiryList.some(item => item.product.id === p.id);
                // Tag badge color according to mandatory rule
                const categoryColor = p.category === 'COFFEE' ? 'var(--sms-italy-green)' : 'var(--sms-bright-red)';

                return (
                  <article 
                    key={p.id}
                    className="group border border-[#EAEAEA] bg-white flex flex-col justify-between transition-all duration-300 hover:border-sms-red hover:shadow-md"
                    style={{ borderRadius: '0px' }} // Strict requirement: No border-radius!
                  >
                    
                    {/* Top Segment: Photo & Label Tags */}
                    <div>
                      {/* Image Visual with absolute category ribbon overlay */}
                      <div className="relative aspect-square w-full bg-stone-100 overflow-hidden">
                        <img
                          src={p.imageUrl}
                          alt={p.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          loading="lazy"
                          referrerPolicy="no-referrer"
                        />
                        
                        {/* Out of stock ribbon overlay */}
                        {!p.inStock && (
                          <div className="absolute inset-0 bg-white/70 backdrop-blur-[1px] flex items-center justify-center font-bold text-xs uppercase tracking-widest text-[#E02424] z-10">
                            🔴 OUT OF STOCK / INDENT
                          </div>
                        )}
                        
                        {/* Interactive Add shortcut icon */}
                        {p.inStock && (
                          <button
                            onClick={() => handleAddToInquiry(p)}
                            className="absolute bottom-3 right-3 bg-white w-9 h-9 flex items-center justify-center hover:bg-sms-red hover:text-white transition-colors border border-neutral-200 shadow-sm opacity-90 group-hover:opacity-100"
                            title="Add to Shortlist Inquiry"
                          >
                            <Plus size={16} />
                          </button>
                        )}
                      </div>

                      {/* Info block */}
                      <div className="p-5 flex flex-col space-y-3.5 text-left">
                        
                        {/* Category Tag: Top of the card, bold, uppercase, 12px, correct coloring */}
                        <div className="flex items-center justify-between">
                          <span 
                            className="text-[12px] font-bold uppercase tracking-wider"
                            style={{ color: categoryColor }}
                          >
                            Category: {p.category}
                          </span>
                          <span className="text-[11px] font-bold uppercase tracking-wider text-stone-400 bg-stone-100 px-1.5 py-0.5">
                            {p.subCategory}
                          </span>
                        </div>

                        {/* Title: H4 Helvetica bold charcoal */}
                        <h4 className="text-[18px] font-bold text-sms-dark-charcoal leading-snug group-hover:text-sms-red transition-colors min-h-[50px] line-clamp-2">
                          {p.title}
                        </h4>

                        <p className="text-xs text-stone-500 line-clamp-2 leading-relaxed min-h-[32px]">
                          {p.description}
                        </p>

                        {/* Pricing Tag Layout (Exact Page 16 Match!) */}
                        <div className="pt-1.5">
                          <div 
                            style={{
                              border: '2px solid var(--sms-metalic-yellow)',
                              padding: '8px 12px',
                              display: 'inline-flex',
                              alignItems: 'baseline'
                            }}
                            className="bg-white"
                          >
                            {/* Slanted brush numbers (Mercato Emulation style rules) */}
                            <span className="font-mercato text-[28px] text-sms-red font-bold tracking-wide italic leading-none mr-1.5">
                              {p.price}
                            </span>
                            
                            {/* Unit measurement in small Helvetica bold */}
                            <span className="text-[12px] font-bold text-sms-dark-charcoal uppercase select-none">
                              {p.unit}
                            </span>
                          </div>
                        </div>

                      </div>
                    </div>

                    {/* Bottom Inquiry CTA (100% full-width rectangle, no border-radius) */}
                    <div className="mt-4 border-t border-neutral-100">
                      <button
                        onClick={() => handleDirectItemInquiry(p)}
                        className="w-full bg-sms-charcoal hover:bg-black text-white text-xs font-bold uppercase tracking-wider py-4 px-4 flex items-center justify-center gap-2 transition-all cursor-pointer"
                        style={{ borderRadius: '0px' }}
                      >
                        {/* Small green WhatsApp icon representation */}
                        <svg className="w-4 h-4 fill-[#25D366] shrink-0" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.713-1.458L0 24zm6.59-15.111c-.302-.672-.619-.686-.906-.698-.235-.01-.504-.01-.772-.01-.269 0-.707.101-1.078.508-.372.406-1.417 1.385-1.417 3.376 0 1.99 1.446 3.911 1.648 4.183.202.271 2.802 4.414 6.877 6.002 3.39 1.321 4.08 1.057 4.823.987.743-.069 2.399-.98 2.736-1.928.337-.948.337-1.758.236-1.928-.101-.171-.371-.271-.775-.472-.405-.202-2.399-1.183-2.77-1.318-.37-.136-.64-.202-.906.202-.269.407-1.04 1.318-1.275 1.59-.235.27-.471.303-.876.101-.405-.202-1.71-.629-3.257-2.01-1.203-1.073-2.015-2.4-2.25-2.805-.236-.406-.025-.625.177-.825.182-.181.405-.473.608-.71.202-.236.269-.406.404-.678.136-.271.069-.509-.033-.71-.102-.202-.906-2.185-1.241-2.99z"/>
                        </svg>
                        Inquiry via WhatsApp
                      </button>
                    </div>

                  </article>
                );
              })}
            </div>
          )}

        </div>
      </section>

      {/* =========================================================
          FEATURE 5: EXPERIENCE CENTER & CONTACT SPOTLIGHTS (Jl. Sawojajar, Bogor)
          ========================================================= */}
      <section id="experience-sec" className="relative bg-[#FAFAFA] border-b border-[#EEEEEE]">
        
        {/* Sectionblock vertical padding (96px) */}
        <div className="px-6 md:px-[67.5px] py-[96px] max-w-7xl mx-auto">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            
            {/* Left Column (Experience Details - 5 Cols) */}
            <div className="lg:col-span-5 text-left space-y-6">
              
              <div className="flex items-center gap-2">
                <span className="bg-sms-blue w-4 h-1 inline-block"></span>
                <span className="text-xs font-bold uppercase text-sms-blue tracking-widest">
                  {experienceConfig.subtitle}
                </span>
              </div>

              {/* Headline */}
              <h2 className="text-sms-red font-bold tracking-tight">
                {experienceConfig.heading}
              </h2>

              <p className="text-stone-600 text-sm leading-relaxed">
                {experienceConfig.descriptionText}
              </p>

              <div className="bg-white border-l-4 border-sms-red p-5 space-y-3 shadow-sm">
                <h4 className="text-sm font-bold text-sms-charcoal uppercase tracking-wider">
                  {experienceConfig.procedureTitle}
                </h4>
                <ul className="text-xs text-stone-500 space-y-2 pl-4 list-decimal">
                  <li>{experienceConfig.step1}</li>
                  <li>{experienceConfig.step2}</li>
                  <li>{experienceConfig.step3}</li>
                  <li>{experienceConfig.step4}</li>
                </ul>
              </div>

              <p className="text-xs text-stone-400 italic">
                {experienceConfig.appointmentSubtitle}
              </p>

              {/* Operating Hours badge in styled layout box */}
              <div className="pt-2">
                <div className="bg-sms-yellow border-2 border-sms-red font-sans font-bold p-[10px] uppercase text-center text-sms-charcoal shadow-sm">
                  {experienceConfig.operatingHours}
                </div>
              </div>

              {/* Instant Appointment Request Form */}
              <div className="bg-white border border-[#EAEAEA] p-6 mt-8">
                <h4 className="text-sm font-bold uppercase text-sms-charcoal mb-4 border-b pb-2">
                  {experienceConfig.formTitle}
                </h4>
                <form 
                  onSubmit={(e) => {
                    e.preventDefault();
                    setAlertMessage("Session Request Dispatched! Our Bogor team will confirm.");
                    setTimeout(() => setAlertMessage(null), 4000);
                  }}
                  className="space-y-4"
                >
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-bold uppercase text-stone-400 mb-1">Company</label>
                      <input required type="text" placeholder="e.g. Selaras Kopi" className="w-full bg-stone-50 border border-neutral-200 p-2.5 text-xs text-sms-charcoal outline-none focus:border-sms-red" />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold uppercase text-stone-400 mb-1">Full Name</label>
                      <input required type="text" placeholder="e.g. Andika" className="w-full bg-stone-50 border border-neutral-200 p-2.5 text-xs text-sms-charcoal outline-none focus:border-sms-red" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold uppercase text-stone-400 mb-1">Application Target</label>
                    <select className="w-full bg-stone-50 border border-neutral-200 p-2.5 text-xs text-sms-charcoal outline-none focus:border-sms-red">
                      <option>Espresso Roast Profiling</option>
                      <option>Thick Milk & Specialty Syrups</option>
                      <option>Bulk Potato/French Fries Wholesale</option>
                      <option>Powder base (Matcha & Cocoa)</option>
                    </select>
                  </div>
                  <button type="submit" className="w-full bg-sms-red hover:bg-black text-white text-xs font-bold uppercase tracking-wider py-3 px-3 transition-colors">
                    Request Appointment Slot
                  </button>
                </form>
              </div>

            </div>

            {/* Right Column (Map & Location - 7 Cols with Map Pins) */}
            <div className="lg:col-span-7 space-y-6">
              
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-widest text-stone-400">
                    {experienceConfig.mapLabel}
                  </h4>
                  <span className="text-base font-bold text-sms-charcoal block">{experienceConfig.mapHeading}</span>
                </div>
                <span className="text-xs font-semibold text-sms-red bg-red-50 py-1.5 px-3 uppercase">
                  West Java Network
                </span>
              </div>

              {/* Clean minimalist interactive contact map block */}
              <div className="shadow-lg">
                <ExperienceMap />
              </div>

              {/* Additional logistics text */}
              <div className="border border-neutral-200 bg-white p-5 text-left flex gap-4 items-center">
                <div className="bg-sms-blue text-white p-3 rounded-full shrink-0">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-sms-charcoal uppercase tracking-wide">{experienceConfig.logisticsTitle}</h4>
                  <p className="text-xs text-stone-500 leading-relaxed mt-0.5">
                    {experienceConfig.logisticsText}
                  </p>
                </div>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* =========================================================
          INTERACTIVE INQUIRY DRAWER / SHOWN PANEL
          ========================================================= */}
      {isInquiryTrayOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[1002] flex justify-end animate-fade-in">
          <div className="w-full max-w-lg bg-white h-full shadow-2xl flex flex-col justify-between overflow-hidden relative animate-slide-open">
            
            {/* Header */}
            <div className="p-6 bg-sms-red text-white flex items-center justify-between border-b border-white/10">
              <div className="flex items-center gap-2">
                <ShoppingBag size={20} className="text-sms-yellow" />
                <div>
                  <h3 className="font-bold text-lg text-white leading-none">WhatsApp Shortlist Basket</h3>
                  <span className="text-[10px] text-white/80 uppercase font-mono tracking-wider">SMS Bulk Ingredient Builder</span>
                </div>
              </div>
              <button 
                onClick={() => setIsInquiryTrayOpen(false)}
                className="bg-black/20 hover:bg-black/40 text-white w-8 h-8 rounded-full flex items-center justify-center transition-colors focus:outline-none"
              >
                <X size={18} />
              </button>
            </div>

            {/* List Content */}
            <div className="flex-1 p-6 overflow-y-auto space-y-6">
              
              {inquiryList.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center text-stone-400 space-y-4 py-12">
                  <ShoppingBag size={48} className="text-stone-300 animate-pulse" />
                  <p className="text-sm font-bold text-sms-charcoal">Your Inquiry list is empty</p>
                  <p className="text-xs leading-relaxed max-w-xs">
                    Browse our Page 16 Catalog grid and click the plus icons to collect ingredients for customized business volume discounts.
                  </p>
                  <button
                    onClick={() => { setIsInquiryTrayOpen(false); scrollToSection('catalog-sec', 'catalog'); }}
                    className="border border-sms-red text-sms-red py-2 px-6 text-xs font-bold uppercase tracking-wider"
                  >
                    View Ingredients
                  </button>
                </div>
              ) : (
                <>
                  <div className="border-b pb-4">
                    <span className="text-xs text-stone-400 uppercase font-bold block mb-1">Order Summary</span>
                    <strong className="text-sm text-sms-charcoal block">You have selected {inquiryList.reduce((acc, i) => acc+i.quantity, 0)} items in bulk request basket</strong>
                  </div>

                  {/* List of items */}
                  <div className="space-y-4 max-h-[300px] overflow-y-auto pr-1">
                    {inquiryList.map((item) => {
                      const costRaw = parseInt(item.product.price.replace(/,/g, ''));
                      const lineCost = costRaw * item.quantity;
                      
                      return (
                        <div key={item.product.id} className="flex gap-4 p-3.5 border border-neutral-100 bg-neutral-50 relative group">
                          
                          {/* Close delete button */}
                          <button
                            onClick={() => handleRemoveFromInquiry(item.product.id)}
                            className="absolute top-2 right-2 text-stone-400 hover:text-sms-red"
                            title="Remove"
                          >
                            <Trash2 size={13} />
                          </button>

                          {/* Image */}
                          <img 
                            src={item.product.imageUrl} 
                            alt={item.product.title} 
                            className="w-16 h-16 object-cover bg-stone-100" 
                          />

                          {/* Info */}
                          <div className="flex-1 space-y-1 text-left pr-4">
                            <span className="text-[9px] font-bold text-sms-green uppercase tracking-wider">
                              {item.product.category}
                            </span>
                            <span className="block text-xs font-bold text-sms-charcoal leading-snug">
                              {item.product.title}
                            </span>
                            <div className="flex items-center justify-between pt-1">
                              {/* Quantity controls */}
                              <div className="flex items-center border border-neutral-300 bg-white">
                                <button 
                                  onClick={() => handleUpdateQuantity(item.product.id, -1)}
                                  className="px-2 py-0.5 text-stone-500 hover:bg-neutral-100"
                                >
                                  <Minus size={11} />
                                </button>
                                <span className="px-3 text-xs font-bold text-sms-charcoal font-mono">
                                  {item.quantity}
                                </span>
                                <button 
                                  onClick={() => handleUpdateQuantity(item.product.id, 1)}
                                  className="px-2 py-0.5 text-stone-500 hover:bg-neutral-100"
                                >
                                  <Plus size={11} />
                                </button>
                              </div>

                              {/* Price label */}
                              <div className="text-right">
                                <span className="block text-[10px] text-stone-400 uppercase font-bold">Estimated Cost</span>
                                <span className="font-mercato text-lg text-sms-red font-bold">
                                  Rp {lineCost.toLocaleString('id-ID')}
                                </span>
                              </div>
                            </div>

                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Calculated Estimated Total */}
                  <div className="bg-sms-yellow/30 border border-sms-red/40 p-4 flex justify-between items-center">
                    <div>
                      <span className="text-xs text-stone-500 font-bold uppercase block">Total Estimated Inquiry Value:</span>
                      <span className="text-[10px] text-stone-400 block">* Final price subject to wholesale volume discount</span>
                    </div>
                    <span className="font-mercato text-[30px] text-sms-red font-bold">
                      Rp {inquiryList.reduce((acc, item) => {
                        const cost = parseInt(item.product.price.replace(/,/g, ''));
                        return acc + (cost * item.quantity);
                      }, 0).toLocaleString('id-ID')}
                    </span>
                  </div>

                  {/* Corporate Client Info Form (Pre-filled on WA link) */}
                  <form onSubmit={handleCompileWhatsappInquiry} className="space-y-4 pt-4 border-t border-neutral-100">
                    <h4 className="text-xs font-bold uppercase text-stone-400 tracking-wider">
                      📋 Client Account Registration Info
                    </h4>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] font-bold text-sms-charcoal uppercase mb-1">Your Name *</label>
                        <input
                          required
                          type="text"
                          placeholder="e.g. Andika Januar"
                          value={customerName}
                          onChange={(e) => setCustomerName(e.target.value)}
                          className="w-full bg-stone-50 border border-neutral-200 p-2.5 text-xs text-sms-charcoal outline-none focus:border-sms-red focus:bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-sms-charcoal uppercase mb-1 font-sans">Business Name</label>
                        <input
                          type="text"
                          placeholder="e.g. Selaras Kopi"
                          value={businessName}
                          onChange={(e) => setBusinessName(e.target.value)}
                          className="w-full bg-stone-50 border border-neutral-200 p-2.5 text-xs text-sms-charcoal outline-none focus:border-sms-red focus:bg-white"
                        />
                      </div>
                    </div>

                    <p className="text-[10px] text-stone-400 leading-normal">
                      * This compiles your collected items into clean spreadsheet-readable texts. We will evaluate custom pricing and dispatch logistics schedules.
                    </p>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      className="w-full bg-sms-red hover:bg-black text-white py-4 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer"
                    >
                      <Send size={14} />
                      Generate Official WhatsApp Inquiry
                    </button>
                  </form>
                </>
              )}

            </div>

            {/* Tray Footer */}
            <div className="p-6 bg-neutral-50 border-t border-[#EAEAEA] flex items-center justify-between text-xs text-stone-400">
              <span>PT Sumber Makmur Selaras 2026</span>
              <button 
                onClick={() => setInquiryList([])}
                className="text-stone-400 hover:text-sms-red flex items-center gap-1 uppercase font-bold text-[10px]"
                disabled={inquiryList.length === 0}
              >
                <Trash2 size={12} />
                Empty Basket
              </button>
            </div>

          </div>
        </div>
      )}

          </>
        )}

      </main>

      {/* =========================================================
          FEATURE 6: FOOTER (Page 31 Structural Layout)
          ========================================================= */}
      <footer className="bg-sms-red text-white">
        
        {/* Strict 3-column layout on desktop */}
        <div className="px-6 md:px-[67.5px] py-[96px] max-w-7xl mx-auto border-t border-white/10 text-left">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
            
            {/* Column 1: White reversed SMS logo component (Awning + SMS + subtitle) with its 2rem clear space built-in */}
            <div className="flex flex-col items-start">
              {/* Negative margin to align logo perfectly to the left of column block */}
              <div className="h-full flex items-center -ml-8 -mt-6">
                <Logo variant="reversed" className="w-[150px] md:w-[170px] h-auto p-8" />
              </div>
              <p className="text-xs text-white/80 leading-relaxed -mt-4 max-w-[280px]">
                PT Sumber Makmur Selaras operates as a certified prime Cascades F&B Importer & General Distributor in Bogor heights.
              </p>
            </div>

            {/* Column 2: Quick Links in white Helvetica text */}
            <div className="flex flex-col space-y-4">
              <h4 className="text-sm font-bold uppercase tracking-widest text-[#FEFEFE] border-b border-white/20 pb-2">
                Corporate Sections
              </h4>
              <ul className="space-y-3.5 text-xs text-white/95">
                <li>
                  <button onClick={() => scrollToSection('home-sec', 'home')} className="hover:text-sms-yellow transition-colors font-medium">
                    Corporate Welcome Header
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToSection('about-sec', 'about')} className="hover:text-sms-yellow transition-colors font-medium">
                    Page 3 Brand Story Ecosystem
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToSection('catalog-sec', 'catalog')} className="hover:text-sms-yellow transition-colors font-medium">
                    Page 16 Ingredient Catalog
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToSection('experience-sec', 'experience')} className="hover:text-sms-yellow transition-colors font-medium">
                    Coffeeshop Selaras Experience Space
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 3: Corporate Information (PT SUMBER MAKMUR SELARAS) and address details */}
            <div className="flex flex-col space-y-4">
              <h4 className="text-sm font-bold uppercase tracking-widest text-[#FEFEFE] border-b border-white/20 pb-2">
                Corporate Address Details
              </h4>
              <div className="space-y-3.5 text-xs text-white/95 leading-relaxed">
                <div>
                  <strong className="block text-sms-yellow font-bold text-xs uppercase tracking-wider">PT SUMBER MAKMUR SELARAS</strong>
                  <span className="block mt-1">Importers, General Wholesalers, and Coffee Roast Specialists.</span>
                </div>
                
                <div>
                  <span className="block font-semibold">📍 Corporate HQ & Warehouse:</span>
                  <span className="block text-white/90">Jl. Malabar I No. 7, Babakan, Kota Bogor, Jawa Barat 16128</span>
                </div>

                <div>
                  <span className="block font-semibold">☕ Menu Application Spot:</span>
                  <span className="block text-white/90">Jl. Sawojajar No. 12, Pabaton, Kota Bogor, Jawa Barat 16121</span>
                </div>

                <div className="pt-2 border-t border-white/10 font-mono text-[11px] text-white/80">
                  <span>Tel: +62 251-832-9765</span>
                  <span className="block">Email: info@sms.com | sales@sms.com</span>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Copyright bar: Bottom-most strip on the canvas */}
        <div className="bg-sms-charcoal py-6 border-t border-stone-800">
          <div className="px-6 md:px-[67.5px] max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4 text-left">
            <span className="text-[12px] text-stone-400 font-sans tracking-wide">
              © 2026{' '}
              <a 
                href="http://admin.sumbermakmurselaras.id"
                onClick={(e) => {
                  e.preventDefault();
                  setActiveNav('admin');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="text-white hover:text-sms-yellow font-bold underline transition-colors"
              >
                PT. Sumber Makmur Selaras
              </a>{' '}
              - Brand Guidelines 2026. All rights reserved.
            </span>
            <div className="flex gap-4 text-[11px] uppercase tracking-wider font-bold text-[#A2A2A2]">
              <span className="text-sms-yellow hover:underline cursor-pointer" onClick={() => { setActiveNav('admin'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>PT SMS CMS Control Panel</span>
              <span className="text-stone-600">|</span>
              <span>ISO 9001:2015 COMPLIANT</span>
            </div>
          </div>
        </div>

      </footer>

    </div>
  );
}
