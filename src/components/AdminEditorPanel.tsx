import React, { useState } from 'react';
import { 
  Save, 
  Edit3, 
  Layers, 
  Coffee, 
  Check, 
  Package
} from 'lucide-react';

interface AdminEditorPanelProps {
  heroConfig: any;
  setHeroConfig: React.Dispatch<React.SetStateAction<any>>;
  aboutConfig: any;
  setAboutConfig: React.Dispatch<React.SetStateAction<any>>;
  experienceConfig: any;
  setExperienceConfig: React.Dispatch<React.SetStateAction<any>>;
  setAlertMessage: (msg: string | null) => void;
}

export const AdminEditorPanel: React.FC<AdminEditorPanelProps> = ({
  heroConfig,
  setHeroConfig,
  aboutConfig,
  setAboutConfig,
  experienceConfig,
  setExperienceConfig,
  setAlertMessage
}) => {
  const [activeTab, setActiveTab] = useState<'hero' | 'about' | 'experience'>('hero');

  // --- Dynamic state states for forms ---
  // Hero section form state
  const [heroForm, setHeroForm] = useState({ ...heroConfig });
  // About section form state
  const [aboutForm, setAboutForm] = useState({ ...aboutConfig });
  // Experience section form state
  const [expForm, setExpForm] = useState({ ...experienceConfig });

  // Save changes to general configuration panels
  const saveSectionConfig = (section: 'hero' | 'about' | 'experience') => {
    if (section === 'hero') {
      setHeroConfig(heroForm);
      localStorage.setItem('sms_hero_config', JSON.stringify(heroForm));
    } else if (section === 'about') {
      setAboutConfig(aboutForm);
      localStorage.setItem('sms_about_config', JSON.stringify(aboutForm));
    } else if (section === 'experience') {
      setExperienceConfig(expForm);
      localStorage.setItem('sms_experience_config', JSON.stringify(expForm));
    }
    triggerFeedback(`${section.toUpperCase()} content configurations saved directly!`);
  };

  // Global flash helper
  const triggerFeedback = (message: string) => {
    setAlertMessage(message);
    setTimeout(() => {
      setAlertMessage(null);
    }, 4000);
  };

  return (
    <div className="w-full bg-white border border-[#EAEAEA] p-6 md:p-8 shadow-sm">
      
      {/* Tab Segment Controls */}
      <div className="flex flex-wrap items-center gap-2 border-b border-stone-200 pb-4 mb-8">
        {[
          { id: 'hero', label: 'Hero Segment Copy', icon: <Package size={15} /> },
          { id: 'about', label: 'Ecosystem Block Narratives', icon: <Layers size={15} /> },
          { id: 'experience', label: 'Laboratory & Location settings', icon: <Coffee size={15} /> },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex items-center gap-2 px-5 py-3 text-xs font-bold uppercase tracking-wider border-b-2 transition-all cursor-pointer ${
              activeTab === tab.id
                ? 'border-sms-red text-sms-red bg-stone-50'
                : 'border-transparent text-stone-500 hover:text-sms-red hover:bg-stone-50/50'
            }`}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>

      {/* ==============================================
          TAB 1: HERO SECTION SETUP MANAGEMENT
          ============================================== */}
      {activeTab === 'hero' && (
        <div className="space-y-6 animate-fade-in text-left">
          <div className="border-b border-stone-200 pb-3">
            <h3 className="font-bold text-sms-charcoal text-sm uppercase tracking-wider flex items-center gap-2">
              <Edit3 size={16} className="text-sms-red" />
              Headline & Brand Welcome Billboard settings
            </h3>
            <p className="text-xs text-stone-500 mt-0.5">
              Customize PT SMS primary lander copy to represent local corporate updates instantly.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-[11px] font-bold uppercase text-stone-400 mb-1">Header Accent Highlight Bar</label>
              <input 
                type="text" 
                value={heroForm.highlight}
                onChange={e => setHeroForm(prev => ({ ...prev, highlight: e.target.value }))}
                className="w-full bg-stone-50 border border-neutral-200 p-2.5 text-xs text-sms-charcoal outline-none focus:border-sms-red font-medium" 
              />
            </div>
            
            <div>
              <label className="block text-[11px] font-bold uppercase text-stone-400 mb-1">Company Primary Headline Title</label>
              <input 
                type="text" 
                value={heroForm.headline}
                onChange={e => setHeroForm(prev => ({ ...prev, headline: e.target.value }))}
                className="w-full bg-stone-50 border border-neutral-200 p-2.5 text-xs text-sms-charcoal outline-none focus:border-sms-red font-extrabold" 
              />
            </div>
            
            <div className="md:col-span-2">
              <label className="block text-[11px] font-bold uppercase text-stone-400 mb-1">Secondary Subheadline</label>
              <input 
                type="text" 
                value={heroForm.subheadline}
                onChange={e => setHeroForm(prev => ({ ...prev, subheadline: e.target.value }))}
                className="w-full bg-stone-50 border border-neutral-200 p-2.5 text-xs text-sms-charcoal outline-none focus:border-sms-red font-semibold" 
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-[11px] font-bold uppercase text-stone-400 mb-1">Hero Description Paragraph</label>
              <textarea 
                rows={3}
                value={heroForm.description}
                onChange={e => setHeroForm(prev => ({ ...prev, description: e.target.value }))}
                className="w-full bg-stone-50 border border-neutral-200 p-2.5 text-xs text-sms-charcoal outline-none focus:border-sms-red resize-none leading-relaxed" 
              />
            </div>

            {/* Accent experience badge */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-bold uppercase text-stone-400 mb-1">Decorative Badge Main Title</label>
                <input 
                  type="text" 
                  value={heroForm.badgeTitle}
                  onChange={e => setHeroForm(prev => ({ ...prev, badgeTitle: e.target.value }))}
                  className="w-full bg-stone-50 border border-neutral-200 p-2.5 text-xs text-sms-charcoal outline-none focus:border-sms-red font-bold" 
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold uppercase text-stone-400 mb-1">Decorative Badge Subtitle</label>
                <input 
                  type="text" 
                  value={heroForm.badgeSub}
                  onChange={e => setHeroForm(prev => ({ ...prev, badgeSub: e.target.value }))}
                  className="w-full bg-stone-50 border border-neutral-200 p-2.5 text-xs text-sms-charcoal outline-none focus:border-sms-red" 
                />
              </div>
            </div>

            {/* Slanted stats numbers */}
            <div className="grid grid-cols-3 gap-3 md:col-span-1">
              <div>
                <label className="block text-[10px] font-bold uppercase text-stone-400 mb-1">Stat 1 Num</label>
                <input type="text" value={heroForm.stat1Num} onChange={e => setHeroForm(prev => ({ ...prev, stat1Num: e.target.value }))} className="w-full bg-stone-50 border border-neutral-200 p-2 text-xs text-sms-charcoal outline-none focus:border-sms-red font-mono" />
                <input type="text" value={heroForm.stat1Label} onChange={e => setHeroForm(prev => ({ ...prev, stat1Label: e.target.value }))} className="w-full bg-stone-50 border border-neutral-200 p-1.5 mt-1 text-[10px] uppercase text-stone-500 outline-none focus:border-sms-red" />
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase text-stone-400 mb-1">Stat 2 Num</label>
                <input type="text" value={heroForm.stat2Num} onChange={e => setHeroForm(prev => ({ ...prev, stat2Num: e.target.value }))} className="w-full bg-stone-50 border border-neutral-200 p-2 text-xs text-sms-charcoal outline-none focus:border-sms-red font-mono" />
                <input type="text" value={heroForm.stat2Label} onChange={e => setHeroForm(prev => ({ ...prev, stat2Label: e.target.value }))} className="w-full bg-stone-50 border border-neutral-200 p-1.5 mt-1 text-[10px] uppercase text-stone-500 outline-none focus:border-sms-red" />
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase text-stone-400 mb-1">Stat 3 Num</label>
                <input type="text" value={heroForm.stat3Num} onChange={e => setHeroForm(prev => ({ ...prev, stat3Num: e.target.value }))} className="w-full bg-stone-50 border border-neutral-200 p-2 text-xs text-sms-charcoal outline-none focus:border-sms-red font-mono" />
                <input type="text" value={heroForm.stat3Label} onChange={e => setHeroForm(prev => ({ ...prev, stat3Label: e.target.value }))} className="w-full bg-stone-50 border border-neutral-200 p-1.5 mt-1 text-[10px] uppercase text-stone-500 outline-none focus:border-sms-red" />
              </div>
            </div>

            {/* Photo setup */}
            <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-3 gap-4 border-t border-neutral-100 pt-4">
              <div className="md:col-span-2 space-y-4">
                <div>
                  <label className="block text-[11px] font-bold uppercase text-stone-400 mb-1">Hero Collage Large Image (Unsplash Preferred)</label>
                  <input 
                    type="text" 
                    value={heroForm.imageUrl}
                    onChange={e => setHeroForm(prev => ({ ...prev, imageUrl: e.target.value }))}
                    className="w-full bg-stone-50 border border-neutral-200 p-2.5 text-[11px] text-sms-charcoal outline-none focus:border-sms-red font-mono" 
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold uppercase text-stone-400 mb-1">Price tag label</label>
                    <input 
                      type="text" 
                      value={heroForm.imagePriceLabel}
                      onChange={e => setHeroForm(prev => ({ ...prev, imagePriceLabel: e.target.value }))}
                      className="w-full bg-stone-50 border border-neutral-200 p-2.5 text-xs text-sms-charcoal outline-none focus:border-sms-red" 
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold uppercase text-stone-400 mb-1">Price tag money value</label>
                    <input 
                      type="text" 
                      value={heroForm.imagePriceVal}
                      onChange={e => setHeroForm(prev => ({ ...prev, imagePriceVal: e.target.value }))}
                      className="w-full bg-stone-50 border border-neutral-200 p-2.5 text-xs text-sms-charcoal outline-none focus:border-sms-red font-mono" 
                    />
                  </div>
                </div>
              </div>
              <div className="bg-stone-50 p-3 border border-neutral-200 flex flex-col justify-between">
                <span className="text-[10px] text-stone-400 font-bold uppercase block mb-1">IMAGE RENDER SPECIFY:</span>
                <img src={heroForm.imageUrl} className="w-full h-32 object-cover border border-neutral-300" alt="Preview Layout" />
                <span className="text-[10px] text-stone-500 font-mono truncate block mt-1">{heroForm.imageCaption}</span>
              </div>
            </div>

          </div>

          <button 
            onClick={() => saveSectionConfig('hero')}
            className="bg-sms-red hover:bg-black text-white py-3.5 px-6 text-xs font-bold uppercase tracking-wider flex items-center gap-2 shadow-md cursor-pointer mt-6"
          >
            <Save size={14} />
            Commit Welcome segment changes
          </button>
        </div>
      )}

      {/* ==============================================
          TAB 2: ABOUT SECTION NARRATIVE BUILDER
          ============================================== */}
      {activeTab === 'about' && (
        <div className="space-y-6 animate-fade-in text-left">
          <div className="border-b border-stone-200 pb-3">
            <h3 className="font-bold text-sms-charcoal text-sm uppercase tracking-wider flex items-center gap-2">
              <Layers size={16} className="text-sms-red" />
              Ecosystem Story Narrative configurations
            </h3>
            <p className="text-xs text-stone-500 mt-0.5">
              Refine the central canopy copy narratives of PT Sumber Makmur Selaras food connections.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-[11px] font-bold uppercase text-stone-400 mb-1">Block Segment Subtitle</label>
              <input 
                type="text" 
                value={aboutForm.aboutSubtitle}
                onChange={e => setAboutForm(prev => ({ ...prev, aboutSubtitle: e.target.value }))}
                className="w-full bg-stone-50 border border-neutral-200 p-2.5 text-xs text-sms-charcoal outline-none focus:border-sms-red" 
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase text-stone-400 mb-1">Block Main Canopy Heading</label>
              <input 
                type="text" 
                value={aboutForm.aboutHeading}
                onChange={e => setAboutForm(prev => ({ ...prev, aboutHeading: e.target.value }))}
                className="w-full bg-stone-50 border border-neutral-200 p-2.5 text-xs text-sms-charcoal outline-none focus:border-sms-red font-bold" 
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-[11px] font-bold uppercase text-stone-400 mb-1">General Canopy Core Story Copy text</label>
              <textarea 
                rows={3}
                value={aboutForm.aboutMainText}
                onChange={e => setAboutForm(prev => ({ ...prev, aboutMainText: e.target.value }))}
                className="w-full bg-stone-50 border border-neutral-200 p-2.5 text-xs text-sms-charcoal outline-none focus:border-sms-red resize-none" 
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-[11px] font-bold uppercase text-stone-400 mb-1">Highlight Underlined key phrase (For design emphasis block)</label>
              <input 
                type="text" 
                value={aboutForm.aboutMainHighlight}
                onChange={e => setAboutForm(prev => ({ ...prev, aboutMainHighlight: e.target.value }))}
                className="w-full bg-stone-50 border border-neutral-200 p-2.5 text-xs text-sms-charcoal outline-none focus:border-sms-red font-semibold decoration-sms-red" 
              />
            </div>

            {/* Three Blocks specifications detail */}
            <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-3 gap-4 border-t border-[#EAEAEA] pt-6 mt-2">
              
              <div className="bg-emerald-50/50 p-4 border border-sms-green/30">
                <span className="text-[10px] font-mono text-sms-green font-bold block mb-1">CARD 1: UPSTREAM</span>
                <input type="text" value={aboutForm.block1Title} onChange={e => setAboutForm(prev => ({ ...prev, block1Title: e.target.value }))} className="w-full bg-white border border-stone-200 p-2 text-xs font-bold text-sms-charcoal mb-2 outline-none focus:border-sms-green" />
                <textarea rows={3} value={aboutForm.block1Text} onChange={e => setAboutForm(prev => ({ ...prev, block1Text: e.target.value }))} className="w-full bg-white border border-stone-200 p-2 text-xs text-stone-500 outline-none focus:border-sms-green resize-none leading-relaxed" />
              </div>

              <div className="bg-blue-50/50 p-4 border border-sms-blue/30">
                <span className="text-[10px] font-mono text-sms-blue font-bold block mb-1">CARD 2: DOWNSTREAM</span>
                <input type="text" value={aboutForm.block2Title} onChange={e => setAboutForm(prev => ({ ...prev, block2Title: e.target.value }))} className="w-full bg-white border border-stone-200 p-2 text-xs font-bold text-sms-charcoal mb-2 outline-none focus:border-sms-blue" />
                <textarea rows={3} value={aboutForm.block2Text} onChange={e => setAboutForm(prev => ({ ...prev, block2Text: e.target.value }))} className="w-full bg-white border border-stone-200 p-2 text-xs text-stone-500 outline-none focus:border-sms-blue resize-none leading-relaxed" />
              </div>

              <div className="bg-red-50/50 p-4 border border-sms-red/30">
                <span className="text-[10px] font-mono text-sms-red font-bold block mb-1">CARD 3: CONNECTION</span>
                <input type="text" value={aboutForm.block3Title} onChange={e => setAboutForm(prev => ({ ...prev, block3Title: e.target.value }))} className="w-full bg-white border border-stone-200 p-2 text-xs font-bold text-sms-charcoal mb-2 outline-none focus:border-sms-red" />
                <textarea rows={3} value={aboutForm.block3Text} onChange={e => setAboutForm(prev => ({ ...prev, block3Text: e.target.value }))} className="w-full bg-white border border-stone-200 p-2 text-xs text-stone-500 outline-none focus:border-sms-red resize-none leading-relaxed" />
              </div>

            </div>
          </div>

          <button 
            onClick={() => saveSectionConfig('about')}
            className="bg-sms-red hover:bg-black text-white py-3.5 px-6 text-xs font-bold uppercase tracking-wider flex items-center gap-2 shadow-md cursor-pointer mt-6"
          >
            <Save size={14} />
            Commit Ecosystem story modifications
          </button>
        </div>
      )}

      {/* ==============================================
          TAB 3: EXPERIENCE LABORATORY CORNER SETUP
          ============================================== */}
      {activeTab === 'experience' && (
        <div className="space-y-6 animate-fade-in text-left">
          <div className="border-b border-stone-200 pb-3">
            <h3 className="font-bold text-sms-charcoal text-sm uppercase tracking-wider flex items-center gap-2">
              <Coffee size={16} className="text-sms-red" />
              Experience center & Logistics dispatch parameters
            </h3>
            <p className="text-xs text-stone-500 mt-0.5">
              Update Coffeeshop Selaras validation lab listings, checklists, operating timetables, and map details.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-[11px] font-bold uppercase text-stone-400 mb-1">Category Mini-Tag subtitle</label>
              <input type="text" value={expForm.subtitle} onChange={e => setExpForm(prev => ({ ...prev, subtitle: e.target.value }))} className="w-full bg-stone-50 border border-neutral-200 p-2.5 text-xs text-sms-charcoal outline-none focus:border-sms-red" />
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase text-stone-400 mb-1">Section Core Title</label>
              <input type="text" value={expForm.heading} onChange={e => setExpForm(prev => ({ ...prev, heading: e.target.value }))} className="w-full bg-stone-50 border border-neutral-200 p-2.5 text-xs text-sms-charcoal outline-none focus:border-sms-red font-bold" />
            </div>

            <div className="md:col-span-2">
              <label className="block text-[11px] font-bold uppercase text-stone-400 mb-1">Laboratory Description Copy</label>
              <textarea rows={3} value={expForm.descriptionText} onChange={e => setExpForm(prev => ({ ...prev, descriptionText: e.target.value }))} className="w-full bg-stone-50 border border-neutral-200 p-2.5 text-xs text-sms-charcoal outline-none focus:border-sms-red resize-none" />
            </div>

            {/* Procedures check list */}
            <div className="md:col-span-2 bg-neutral-50 p-5 border border-neutral-200 space-y-3">
              <span className="text-[10px] uppercase font-bold text-stone-500 tracking-wider">LAB VALIDATION PROCEDURES LIST</span>
              <input type="text" value={expForm.procedureTitle} onChange={e => setExpForm(prev => ({ ...prev, procedureTitle: e.target.value }))} className="w-full bg-white border border-stone-200 p-2 text-xs font-bold text-sms-charcoal outline-none focus:border-sms-red" />
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div>
                  <label className="block text-[9px] font-bold uppercase text-stone-400 mb-1">Procedure Step 1</label>
                  <input type="text" value={expForm.step1} onChange={e => setExpForm(prev => ({ ...prev, step1: e.target.value }))} className="w-full bg-white border border-stone-200 p-2 text-xs text-stone-600 outline-none focus:border-sms-red" />
                </div>
                <div>
                  <label className="block text-[9px] font-bold uppercase text-stone-400 mb-1">Procedure Step 2</label>
                  <input type="text" value={expForm.step2} onChange={e => setExpForm(prev => ({ ...prev, step2: e.target.value }))} className="w-full bg-white border border-stone-200 p-2 text-xs text-stone-600 outline-none focus:border-sms-red" />
                </div>
                <div>
                  <label className="block text-[9px] font-bold uppercase text-stone-400 mb-1">Procedure Step 3</label>
                  <input type="text" value={expForm.step3} onChange={e => setExpForm(prev => ({ ...prev, step3: e.target.value }))} className="w-full bg-white border border-stone-200 p-2 text-xs text-stone-600 outline-none focus:border-sms-red" />
                </div>
                <div>
                  <label className="block text-[9px] font-bold uppercase text-stone-400 mb-1">Procedure Step 4</label>
                  <input type="text" value={expForm.step4} onChange={e => setExpForm(prev => ({ ...prev, step4: e.target.value }))} className="w-full bg-white border border-stone-200 p-2 text-xs text-stone-600 outline-none focus:border-sms-red" />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase text-stone-400 mb-1">Operating Hours Notice Text</label>
              <input type="text" value={expForm.operatingHours} onChange={e => setExpForm(prev => ({ ...prev, operatingHours: e.target.value }))} className="w-full bg-stone-50 border border-neutral-200 p-2.5 text-xs text-sms-charcoal outline-none focus:border-sms-red font-mono" />
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase text-stone-400 mb-1">Form Header copy</label>
              <input type="text" value={expForm.formTitle} onChange={e => setExpForm(prev => ({ ...prev, formTitle: e.target.value }))} className="w-full bg-stone-50 border border-neutral-200 p-2.5 text-xs text-sms-charcoal outline-none focus:border-sms-red" />
            </div>

            {/* Warehouse Logistics Block */}
            <div className="md:col-span-2 border-t border-[#EAEAEA] pt-6 mt-2 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-bold uppercase text-stone-400 mb-1">Logistics Card Title</label>
                <input type="text" value={expForm.logisticsTitle} onChange={e => setExpForm(prev => ({ ...prev, logisticsTitle: e.target.value }))} className="w-full bg-stone-50 border border-neutral-200 p-2.5 text-xs text-sms-charcoal outline-none focus:border-sms-red font-bold" />
              </div>
              <div>
                <label className="block text-[11px] font-bold uppercase text-stone-400 mb-1">Logistics Card Description COPY</label>
                <textarea rows={2} value={expForm.logisticsText} onChange={e => setExpForm(prev => ({ ...prev, logisticsText: e.target.value }))} className="w-full bg-stone-50 border border-neutral-200 p-2 text-xs text-sms-charcoal outline-none focus:border-sms-red resize-none" />
              </div>
            </div>

          </div>

          <button 
            onClick={() => saveSectionConfig('experience')}
            className="bg-sms-red hover:bg-black text-white py-3.5 px-6 text-xs font-bold uppercase tracking-wider flex items-center gap-2 shadow-md cursor-pointer mt-6"
          >
            <Save size={14} />
            Commit Experience lab settings
          </button>
        </div>
      )}

    </div>
  );
};
