import React, { useState } from 'react';
import { MapPin, Phone, Building2, Coffee, Check, Copy, ExternalLink, Navigation } from 'lucide-react';

interface LocationDetail {
  id: string;
  name: string;
  type: 'experience' | 'office';
  address: string;
  gmapsUrl: string;
  phone: string;
  hours: string;
  coordinates: { x: number; y: number };
  description: string;
}

const BOGOR_LOCATIONS: LocationDetail[] = [
  {
    id: 'loc-experience',
    name: 'Coffeeshop Selaras (Menu Experience Center)',
    type: 'experience',
    address: 'Jl. Sawojajar No. 12, Pabaton, Kecamatan Bogor Tengah, Kota Bogor, Jawa Barat 16121',
    gmapsUrl: 'https://maps.google.com/?q=Coffeeshop+Selaras+Bogor',
    phone: '+62 821-1789-7715',
    hours: '09:00 AM - 10:00 PM (Daily)',
    coordinates: { x: 180, y: 150 },
    description: 'Our physical experience coffee shop. Cafe owners, baristas, and clients can sample real-life applications of our F&B syrup range, coffee roast profiles, and wholesale ingredients by scheduled appointment.',
  },
  {
    id: 'loc-office',
    name: 'PT Sumber Makmur Selaras (Corporate HQ)',
    type: 'office',
    address: 'Jl. Malabar I No. 7, Babakan, Kecamatan Bogor Tengah, Kota Bogor, Jawa Barat 16128',
    gmapsUrl: 'https://maps.google.com/?q=Jl.+Malabar+I+No.+7+Bogor',
    phone: '+62 251-832-9765',
    hours: '08:00 AM - 05:00 PM (Monday - Saturday)',
    coordinates: { x: 280, y: 100 },
    description: 'Corporate business operations, wholesale logistics warehousing, customer relationship management, and in-house safety product quality evaluations.',
  }
];

export default function ExperienceMap() {
  const [selectedLocId, setSelectedLocId] = useState<string>('loc-experience');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const selectedLoc = BOGOR_LOCATIONS.find(l => l.id === selectedLocId) || BOGOR_LOCATIONS[0];

  const handleCopyText = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 border border-[#EAEAEA] bg-white overflow-hidden transition-all duration-300">
      {/* Interactive Map Visual (lg:col-span-7) */}
      <div className="lg:col-span-7 bg-[#F4F4F6] p-6 flex flex-col justify-between relative min-h-[350px] lg:min-h-[420px] select-none">
        
        {/* Map Header Instructions */}
        <div className="absolute top-4 left-4 z-10 bg-white shadow-sm border border-neutral-200 px-3 py-1.5 text-xs text-sms-charcoal font-semibold uppercase tracking-wider">
          📍 Click Map Pin to Switch Location
        </div>

        {/* Custom Stylized Bogor Map Grid */}
        <div className="w-full h-full flex-1 relative flex items-center justify-center overflow-hidden">
          {/* Aesthetic abstract grid pathways simulating a minimalist metropolitan map */}
          <svg className="absolute inset-0 w-full h-full opacity-35" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#D1D5DB" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
            
            {/* Simulated streets / transit routes */}
            <path d="M -50,120 Q 150,160 450,110" fill="none" stroke="#E5E7EB" strokeWidth="12" strokeLinecap="round" />
            <path d="M 120,-20 L 260,420" fill="none" stroke="#E5E7EB" strokeWidth="16" strokeLinecap="round" />
            <path d="M 280,-20 C 220,180 80,300 -50,380" fill="none" stroke="#E5E7EB" strokeWidth="8" strokeLinecap="round" />
            <path d="M 20,220 L 450,220" fill="none" stroke="#E5E7EB" strokeWidth="10" strokeLinecap="round" />
            
            {/* Green Space / Pajajaran park representations */}
            <rect x="20" y="40" width="80" height="60" rx="4" fill="#E8F5E9" />
            <circle cx="340" cy="280" r="45" fill="#E8F5E9" />
            
            {/* Kebun Raya Bogor (Bogor Botanical Garden) abstract large park boundary */}
            <path d="M 0,260 C 80,260 140,300 130,420 L -30,420 Z" fill="#D0ECD1" opacity="0.6" />
          </svg>

          {/* Interactive Vector Pin Points overlay */}
          <div className="absolute inset-0 w-full h-full">
            {BOGOR_LOCATIONS.map((loc) => {
              const isSelected = loc.id === selectedLocId;
              return (
                <button
                  key={loc.id}
                  onClick={() => setSelectedLocId(loc.id)}
                  className="absolute group transition-transform duration-300 hover:scale-110 active:scale-95 focus:outline-none"
                  style={{
                    left: `${loc.coordinates.x}%`,
                    top: `${loc.coordinates.y}%`,
                    transform: 'translate(-50%, -100%)',
                  }}
                >
                  <div className="relative flex flex-col items-center">
                    {/* Pulsing visual halo */}
                    <span className={`absolute inline-flex h-10 w-10 rounded-full opacity-60 animate-ping ${
                      isSelected ? 'bg-sms-red' : 'bg-sms-blue'
                    }`} />
                    
                    {/* Main location bubble node */}
                    <div className={`shadow-lg border-2 flex items-center justify-center w-12 h-12 rounded-full z-10 transition-colors duration-200 ${
                      isSelected 
                        ? 'bg-sms-red border-white text-white' 
                        : 'bg-white border-sms-blue text-sms-blue'
                    }`}>
                      {loc.type === 'experience' ? <Coffee size={20} /> : <Building2 size={20} />}
                    </div>

                    {/* Speech bubble label tooltip */}
                    <div className="absolute top-14 bg-sms-charcoal text-white text-[10px] uppercase tracking-wider font-bold whitespace-nowrap py-1 px-2.5 rounded shadow-md pointer-events-none opacity-90 group-hover:opacity-100 transition-opacity">
                      {loc.type === 'experience' ? '☕ Selaras Cafe' : '🏢 PT SMS Office'}
                    </div>

                    {/* Small triangle arrow pointer */}
                    <div className={`w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[8px] z-0 -mt-1 ${
                      isSelected ? 'border-t-sms-red' : 'border-t-white'
                    }`} />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Stylized Compass Mark */}
        <div className="absolute bottom-4 right-4 flex flex-col items-center text-stone-400">
          <Navigation size={18} className="rotate-45" />
          <span className="text-[10px] font-bold tracking-widest mt-1">BOGOR</span>
        </div>
      </div>

      {/* Selected Location Address Card (lg:col-span-5) */}
      <div className="lg:col-span-5 p-8 flex flex-col justify-between bg-white border-t lg:border-t-0 lg:border-l border-[#EAEAEA]">
        
        {/* Top Segment: Content */}
        <div>
          {/* Tag Category Badge */}
          <div className="flex items-center gap-2 mb-4">
            <span className={`text-xs font-bold px-2.5 py-1 uppercase tracking-wider text-white ${
              selectedLoc.type === 'experience' ? 'bg-sms-green' : 'bg-sms-blue'
            }`}>
              {selectedLoc.type === 'experience' ? 'Menu Experience Space' : 'PT SMS HQ Office'}
            </span>
            <span className="text-stone-400 text-xs font-mono">📍 Active</span>
          </div>

          <h3 className="text-xl font-bold text-sms-charcoal mb-3 h-auto leading-snug">
            {selectedLoc.name}
          </h3>

          <p className="text-sm text-stone-600 mb-6 leading-relaxed">
            {selectedLoc.description}
          </p>

          {/* Details list */}
          <div className="space-y-4 text-sm mb-6">
            {/* Address */}
            <div className="flex items-start gap-3">
              <MapPin size={18} className="text-sms-red shrink-0 mt-0.5" />
              <div>
                <span className="block text-xs font-semibold text-stone-400 uppercase tracking-wide">Street Address</span>
                <span className="text-sms-charcoal font-medium leading-tight block mt-0.5">{selectedLoc.address}</span>
              </div>
            </div>

            {/* Operating Hours */}
            <div className="flex items-start gap-3">
              <Building2 size={18} className="text-sms-yellow shrink-0 mt-0.5" />
              <div>
                <span className="block text-xs font-semibold text-stone-400 uppercase tracking-wide">Operation Schedule</span>
                <span className="text-sms-charcoal font-medium block mt-0.5">{selectedLoc.hours}</span>
              </div>
            </div>

            {/* Contact Phone */}
            <div className="flex items-start gap-3">
              <Phone size={18} className="text-sms-green shrink-0 mt-0.5" />
              <div>
                <span className="block text-xs font-semibold text-stone-400 uppercase tracking-wide">Contact / Appointment</span>
                <span className="text-sms-charcoal font-medium font-mono block mt-0.5">{selectedLoc.phone}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Interactive Actions Segment */}
        <div className="grid grid-cols-2 gap-3 pt-4 border-t border-neutral-100">
          {/* Action Copy Address */}
          <button
            onClick={() => handleCopyText(selectedLoc.address, 'addr')}
            className="flex items-center justify-center gap-2 border border-neutral-200 py-3 text-xs font-bold text-sms-charcoal hover:bg-neutral-50 active:bg-neutral-100 transition-colors uppercase tracking-wider"
          >
            {copiedId === 'addr' ? (
              <>
                <Check size={14} className="text-sms-green" />
                Copied!
              </>
            ) : (
              <>
                <Copy size={14} />
                Copy Address
              </>
            )}
          </button>

          {/* Action Google Maps Link */}
          <a
            href={selectedLoc.gmapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 bg-sms-charcoal text-white py-3 text-xs font-bold hover:bg-black active:scale-[0.98] transition-all uppercase tracking-wider text-center"
          >
            <ExternalLink size={14} />
            Directions
          </a>
        </div>

      </div>
    </div>
  );
}
