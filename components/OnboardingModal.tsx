
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { 
  X, ChevronRight, ChevronLeft, MapPin, CheckCircle, Save, 
  RefreshCw, Award, Loader2, Globe, Heart, Shield, Lock 
} from 'lucide-react';
import { ONBOARDING_MOCK_DATA } from '../mocks/onboardingMock';

// --- Types ---

interface LocationState {
  country: string;
  state: string;
  district: string;
  city: string;
  isRemote: boolean;
}

interface LanguageSkill {
  name: string;
  read: boolean;
  speak: boolean;
}

interface SevaPreference {
  id: string;
  name: string;
  type: 'online' | 'offline';
  selected: boolean;
  priority: 'High' | 'Medium' | 'Low';
}

interface OnboardingData {
  // Step 1
  fullName: string;
  email: string;
  password: string; // Added password
  whatsapp: string;
  location: LocationState;
  
  // Step 2
  languages: LanguageSkill[];
  spiritualBackground: 'Meditator' | 'Teacher' | 'Newcomer' | 'Prefer not to say' | '';
  practiceDetails: string;

  // Step 3
  sevaPreferences: SevaPreference[];

  // Step 4
  experienceLevel: 'Beginner' | 'Intermediate' | 'Expert' | '';
  availabilityDaily: {
    morning: boolean;
    afternoon: boolean;
    evening: boolean;
  };
  availabilityWeekly: string[]; // Mon, Tue, etc.
  availabilityNotes: string;
  timezone: string;
  contactWindowStart: string;
  contactWindowEnd: string;

  // Step 5 (AI Selected)
  selectedTaskId: string | null;
}

interface SuggestionTask {
  id: string;
  title: string;
  description: string;
  estimatedHours: number;
  matchScore: number;
  tags: string[];
}

interface OnboardingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onComplete?: () => void;
  userId?: string; // For AI context
}

// --- Constants & Defaults ---

const STORAGE_KEY = 'vc_onboarding_draft';
const AUTOSAVE_INTERVAL = 10000; // 10s

const SEVA_OPTIONS_ONLINE = [
  'Content creation', 'Social media', 'Translation', 'Design', 
  'Tech / Development', 'Online mentoring'
];
const SEVA_OPTIONS_OFFLINE = [
  'Event support', 'Hospitality', 'Book stall', 
  'Registration', 'Stage support', 'Logistics', 'Local outreach'
];

const INITIAL_DATA: OnboardingData = {
  fullName: '',
  email: '',
  password: '',
  whatsapp: '',
  location: { country: '', state: '', district: '', city: '', isRemote: false },
  languages: [],
  spiritualBackground: '',
  practiceDetails: '',
  sevaPreferences: [
    ...SEVA_OPTIONS_ONLINE.map(name => ({ id: `online-${name}`, name, type: 'online' as const, selected: false, priority: 'Medium' as const })),
    ...SEVA_OPTIONS_OFFLINE.map(name => ({ id: `offline-${name}`, name, type: 'offline' as const, selected: false, priority: 'Medium' as const }))
  ],
  experienceLevel: '',
  availabilityDaily: { morning: false, afternoon: false, evening: false },
  availabilityWeekly: [],
  availabilityNotes: '',
  timezone: 'IST',
  contactWindowStart: '09:00',
  contactWindowEnd: '18:00',
  selectedTaskId: null
};

// --- Helper Component ---

const SevaOption: React.FC<{ item: SevaPreference, onChange: (item: SevaPreference) => void }> = ({ item, onChange }) => (
  <div className={`p-3 rounded-xl border transition-all ${item.selected ? 'border-orange-500 bg-orange-50' : 'border-slate-200 bg-white'}`}>
    <div className="flex items-center justify-between">
      <label className="flex items-center gap-2 cursor-pointer flex-1">
        <input 
          type="checkbox" 
          checked={item.selected}
          onChange={e => onChange({ ...item, selected: e.target.checked })}
          className="w-4 h-4 accent-orange-600"
        />
        <span className={`font-medium text-sm ${item.selected ? 'text-slate-800' : 'text-slate-600'}`}>{item.name}</span>
      </label>
      
      {item.selected && (
        <select 
          value={item.priority}
          onChange={e => onChange({ ...item, priority: e.target.value as any })}
          className="text-xs bg-white border border-orange-200 text-orange-700 rounded px-2 py-1 outline-none cursor-pointer"
          onClick={e => e.stopPropagation()}
        >
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>
      )}
    </div>
  </div>
);

// --- Main Component ---

export const OnboardingModal: React.FC<OnboardingModalProps> = ({ isOpen, onClose, onComplete, userId = 'u1' }) => {
  // State
  const [step, setStep] = useState(0);
  const [data, setData] = useState<OnboardingData>(INITIAL_DATA);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [aiSuggestions, setAiSuggestions] = useState<SuggestionTask[]>([]);
  const [isLoadingAi, setIsLoadingAi] = useState(false);
  const [hasSavedDraft, setHasSavedDraft] = useState(false);
  const [isAutoSaving, setIsAutoSaving] = useState(false);

  // Refs for Accessibility
  const modalRef = useRef<HTMLDivElement>(null);
  const firstFocusableRef = useRef<any>(null);
  const topRef = useRef<HTMLDivElement>(null);

  // --- Persistence Logic ---

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      setHasSavedDraft(true);
    }
  }, []);

  useEffect(() => {
    if (!isOpen || step === 0 || step === 6) return; // Don't autosave on welcome or success screen

    const interval = setInterval(() => {
      setIsAutoSaving(true);
      const draftData = { ...data, password: '' }; // Do not save password to local storage!
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ step, data: draftData }));
      setTimeout(() => setIsAutoSaving(false), 800);
    }, AUTOSAVE_INTERVAL);

    return () => clearInterval(interval);
  }, [isOpen, step, data]);

  const loadDraft = () => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        setData({ ...parsed.data, password: '' }); // Reset password on load
        setStep(parsed.step);
      }
    } catch (e) {
      console.error("Failed to load draft", e);
    }
  };

  const clearDraft = () => {
    localStorage.removeItem(STORAGE_KEY);
    setHasSavedDraft(false);
  };

  const saveDraftManual = () => {
    const draftData = { ...data, password: '' }; // Security: omit password
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ step, data: draftData }));
    setHasSavedDraft(true);
    setIsAutoSaving(true);
    setTimeout(() => setIsAutoSaving(false), 800);
  };

  // --- Accessibility Logic ---

  useEffect(() => {
    if (isOpen) {
      // Focus trap
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') onClose();
        if (e.key === 'Tab' && modalRef.current) {
          const focusableElements = modalRef.current.querySelectorAll(
            'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
          );
          const first = focusableElements[0] as HTMLElement;
          const last = focusableElements[focusableElements.length - 1] as HTMLElement;

          if (e.shiftKey) {
            if (document.activeElement === first) {
              e.preventDefault();
              last.focus();
            }
          } else {
            if (document.activeElement === last) {
              e.preventDefault();
              first.focus();
            }
          }
        }
      };

      document.addEventListener('keydown', handleKeyDown);
      // Focus first element
      setTimeout(() => firstFocusableRef.current?.focus(), 100);
      return () => document.removeEventListener('keydown', handleKeyDown);
    }
  }, [isOpen, onClose]);

  // --- AI Fetch Logic ---

  const fetchAiSuggestions = useCallback(async () => {
    setIsLoadingAi(true);
    // Comment: In real app, call fetch('/api/ai/suggest-onboarding-task?userId=' + userId)
    // Simulating server delay
    setTimeout(() => {
      setAiSuggestions(ONBOARDING_MOCK_DATA.defaultAiSuggestions);
      setIsLoadingAi(false);
    }, 2000);
  }, []);

  useEffect(() => {
    if (step === 5 && aiSuggestions.length === 0) {
      fetchAiSuggestions();
    }
  }, [step, aiSuggestions.length, fetchAiSuggestions]);

  // --- Validation Logic ---

  const validateStep = (currentStep: number): boolean => {
    const newErrors: Record<string, string> = {};
    let isValid = true;

    if (currentStep === 1) {
      if (!data.fullName.trim()) newErrors.fullName = "Full Name is required";
      if (!data.email.trim() || !/^\S+@\S+\.\S+$/.test(data.email)) newErrors.email = "Valid Email is required";
      if (!data.password || data.password.length < 6) newErrors.password = "Password must be at least 6 characters";
      if (!data.location.isRemote) {
        if (!data.location.country) newErrors.location = "Please select a location or check 'Remote'";
      }
    }

    if (currentStep === 2) {
      if (!data.spiritualBackground) newErrors.spiritualBackground = "Please select your background";
      if (data.languages.length === 0) newErrors.languages = "Please add at least one language";
    }

    if (currentStep === 3) {
      const selected = data.sevaPreferences.filter(s => s.selected);
      if (selected.length === 0) newErrors.seva = "Please select at least one area of interest";
    }

    if (currentStep === 4) {
      if (!data.experienceLevel) newErrors.experienceLevel = "Please select your experience level";
      if (data.availabilityWeekly.length === 0) newErrors.availability = "Please select at least one day";
    }

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) isValid = false;
    return isValid;
  };

  const handleNext = () => {
    if (validateStep(step)) {
      setStep(prev => prev + 1);
      topRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleBack = () => {
    setStep(prev => prev - 1);
    topRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleComplete = async () => {
    // Comment: In real app, call POST /api/users/onboarding/complete with data
    console.log("Submitting onboarding data:", data);
    clearDraft();
    if (onComplete) onComplete();
    onClose();
  };

  // --- Render Steps ---

  const renderStep0_Welcome = () => (
    <div className="text-center py-8 space-y-6">
      <div className="w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center mx-auto text-orange-600 mb-4">
        <Heart size={40} fill="currentColor" />
      </div>
      <h2 className="text-3xl font-bold text-slate-900">Welcome to Volunteer Connect</h2>
      <p className="text-slate-600 max-w-md mx-auto text-lg">
        Join a global community of conscious volunteers. Let's find the perfect service opportunity aligned with your soul's purpose.
      </p>
      
      <div className="space-y-3 max-w-xs mx-auto pt-4">
        <button 
          onClick={() => setStep(1)}
          ref={firstFocusableRef}
          className="w-full py-3 bg-orange-600 text-white rounded-xl font-bold hover:bg-orange-700 transition-colors shadow-lg"
        >
          Let's Begin
        </button>
        
        {hasSavedDraft && (
          <button 
            onClick={loadDraft}
            className="w-full py-3 bg-white border border-slate-200 text-slate-700 rounded-xl font-bold hover:bg-slate-50 transition-colors flex items-center justify-center gap-2"
          >
            <RefreshCw size={16} /> Resume Saved Draft
          </button>
        )}
        
        <button 
          onClick={onClose}
          className="w-full py-2 text-slate-400 hover:text-slate-600 text-sm font-medium"
        >
          Skip for now
        </button>
      </div>
    </div>
  );

  const renderStep1_Profile = () => {
    // Helper to get dropdown options based on hierarchy
    const countries = ONBOARDING_MOCK_DATA.locations.countries;
    const selectedCountry = countries.find(c => c.name === data.location.country);
    const selectedState = selectedCountry?.states.find(s => s.name === data.location.state);
    const selectedDistrict = selectedState?.districts.find(d => d.name === data.location.district);

    return (
      <div className="space-y-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Full Name <span className="text-red-500">*</span></label>
            <input 
              type="text" 
              value={data.fullName}
              onChange={e => setData({...data, fullName: e.target.value})}
              className={`w-full p-3 bg-slate-50 border rounded-lg outline-none focus:ring-2 focus:ring-orange-500/20 ${errors.fullName ? 'border-red-500' : 'border-slate-200'}`}
              placeholder="e.g. Rahul Sharma"
              ref={firstFocusableRef}
            />
            {errors.fullName && <p className="text-red-500 text-xs mt-1">{errors.fullName}</p>}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Email <span className="text-red-500">*</span></label>
              <input 
                type="email" 
                value={data.email}
                onChange={e => setData({...data, email: e.target.value})}
                className={`w-full p-3 bg-slate-50 border rounded-lg outline-none focus:ring-2 focus:ring-orange-500/20 ${errors.email ? 'border-red-500' : 'border-slate-200'}`}
                placeholder="rahul@example.com"
              />
              {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">WhatsApp (Optional)</label>
              <input 
                type="tel" 
                value={data.whatsapp}
                onChange={e => setData({...data, whatsapp: e.target.value})}
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-orange-500/20"
                placeholder="+91 9876543210"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Password <span className="text-red-500">*</span></label>
            <div className="relative">
              <input 
                type="password" 
                value={data.password}
                onChange={e => setData({...data, password: e.target.value})}
                className={`w-full pl-10 pr-3 py-3 bg-slate-50 border rounded-lg outline-none focus:ring-2 focus:ring-orange-500/20 ${errors.password ? 'border-red-500' : 'border-slate-200'}`}
                placeholder="Create a secure password"
              />
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                <Lock size={18} />
              </div>
            </div>
            {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-slate-800">Location</h3>
            <label className="flex items-center gap-2 cursor-pointer">
              <input 
                type="checkbox" 
                checked={data.location.isRemote}
                onChange={e => setData({...data, location: {...data.location, isRemote: e.target.checked}})}
                className="w-4 h-4 accent-orange-600"
              />
              <span className="text-sm font-medium text-slate-600">I only want Online / Remote seva</span>
            </label>
          </div>

          {!data.location.isRemote && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-fade-in">
              <select 
                value={data.location.country}
                onChange={e => setData({...data, location: { ...data.location, country: e.target.value, state: '', district: '', city: '' }})}
                className="p-3 bg-slate-50 border border-slate-200 rounded-lg text-sm"
              >
                <option value="">Select Country</option>
                {countries.map(c => <option key={c.name} value={c.name}>{c.name}</option>)}
              </select>

              <select 
                value={data.location.state}
                disabled={!data.location.country}
                onChange={e => setData({...data, location: { ...data.location, state: e.target.value, district: '', city: '' }})}
                className="p-3 bg-slate-50 border border-slate-200 rounded-lg text-sm disabled:opacity-50"
              >
                <option value="">Select State</option>
                {selectedCountry?.states.map(s => <option key={s.name} value={s.name}>{s.name}</option>)}
              </select>

              <select 
                value={data.location.district}
                disabled={!data.location.state}
                onChange={e => setData({...data, location: { ...data.location, district: e.target.value, city: '' }})}
                className="p-3 bg-slate-50 border border-slate-200 rounded-lg text-sm disabled:opacity-50"
              >
                <option value="">Select District</option>
                {selectedState?.districts.map(d => <option key={d.name} value={d.name}>{d.name}</option>)}
              </select>

              <select 
                value={data.location.city}
                disabled={!data.location.district}
                onChange={e => setData({...data, location: { ...data.location, city: e.target.value }})}
                className="p-3 bg-slate-50 border border-slate-200 rounded-lg text-sm disabled:opacity-50"
              >
                <option value="">Select City / Area</option>
                {selectedDistrict?.cities.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          )}
          {errors.location && <p className="text-red-500 text-xs mt-2">{errors.location}</p>}
        </div>

        <div className="bg-blue-50 p-3 rounded-lg flex gap-3 items-start text-xs text-blue-800">
           <Shield size={14} className="shrink-0 mt-0.5" />
           <p>Your contact details will only be shared with team coordinators after you apply for a task.</p>
        </div>
      </div>
    );
  };

  const renderStep2_Background = () => (
    <div className="space-y-8">
      <div>
        <h3 className="font-bold text-slate-800 mb-4">Languages Known <span className="text-red-500">*</span></h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {ONBOARDING_MOCK_DATA.languages.map(lang => {
            const isSelected = data.languages.some(l => l.name === lang);
            const currentSkill = data.languages.find(l => l.name === lang) || { read: false, speak: false };

            return (
              <div key={lang} className={`p-3 rounded-xl border transition-all ${isSelected ? 'border-orange-500 bg-orange-50' : 'border-slate-200 bg-white'}`}>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-bold text-slate-700">{lang}</span>
                  <input 
                    type="checkbox" 
                    checked={isSelected}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setData({ ...data, languages: [...data.languages, { name: lang, read: true, speak: true }] });
                      } else {
                        setData({ ...data, languages: data.languages.filter(l => l.name !== lang) });
                      }
                    }}
                    className="w-5 h-5 accent-orange-600"
                  />
                </div>
                {isSelected && (
                  <div className="flex gap-4 text-xs mt-2 animate-fade-in">
                    <label className="flex items-center gap-1 cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={currentSkill.read}
                        onChange={e => {
                          const updated = data.languages.map(l => l.name === lang ? { ...l, read: e.target.checked } : l);
                          setData({ ...data, languages: updated });
                        }}
                      /> Read
                    </label>
                    <label className="flex items-center gap-1 cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={currentSkill.speak}
                        onChange={e => {
                           const updated = data.languages.map(l => l.name === lang ? { ...l, speak: e.target.checked } : l);
                           setData({ ...data, languages: updated });
                        }}
                      /> Speak
                    </label>
                  </div>
                )}
              </div>
            );
          })}
        </div>
        {errors.languages && <p className="text-red-500 text-xs mt-2">{errors.languages}</p>}
      </div>

      <div>
        <h3 className="font-bold text-slate-800 mb-3">Spiritual Background <span className="text-red-500">*</span></h3>
        <div className="flex flex-wrap gap-3">
          {['Meditator', 'Teacher', 'Newcomer', 'Prefer not to say'].map(opt => (
            <button
              key={opt}
              onClick={() => setData({ ...data, spiritualBackground: opt as any })}
              className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
                data.spiritualBackground === opt 
                  ? 'bg-slate-900 text-white border-slate-900' 
                  : 'bg-white text-slate-600 border-slate-200 hover:border-slate-400'
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
        {errors.spiritualBackground && <p className="text-red-500 text-xs mt-2">{errors.spiritualBackground}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">Tell us briefly about your practice (Optional)</label>
        <textarea 
          rows={3}
          maxLength={300}
          value={data.practiceDetails}
          onChange={e => setData({...data, practiceDetails: e.target.value})}
          className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-orange-500/20"
          placeholder="I have been practicing Anapanasati since..."
        />
        <div className="text-right text-xs text-slate-400 mt-1">{data.practiceDetails.length}/300</div>
      </div>
    </div>
  );

  const renderStep3_Seva = () => (
    <div className="space-y-8">
      <div>
         <p className="text-slate-600 mb-4">Select the areas you are interested in. You can prioritize them.</p>
         
         <div className="grid md:grid-cols-2 gap-8">
            {/* Online Column */}
            <div className="space-y-3">
               <h4 className="font-bold text-slate-800 flex items-center gap-2">
                  <Globe size={16} className="text-blue-500" /> Online Seva
               </h4>
               {data.sevaPreferences.filter(s => s.type === 'online').map(item => (
                  <SevaOption 
                     key={item.id} 
                     item={item} 
                     onChange={(updated) => {
                        const newPrefs = data.sevaPreferences.map(p => p.id === updated.id ? updated : p);
                        setData({ ...data, sevaPreferences: newPrefs });
                     }}
                  />
               ))}
            </div>

            {/* Offline Column */}
            <div className="space-y-3">
               <h4 className="font-bold text-slate-800 flex items-center gap-2">
                  <MapPin size={16} className="text-orange-500" /> Offline / On-site
               </h4>
               {data.sevaPreferences.filter(s => s.type === 'offline').map(item => (
                  <SevaOption 
                     key={item.id} 
                     item={item} 
                     onChange={(updated) => {
                        const newPrefs = data.sevaPreferences.map(p => p.id === updated.id ? updated : p);
                        setData({ ...data, sevaPreferences: newPrefs });
                     }}
                  />
               ))}
            </div>
         </div>
         {errors.seva && <p className="text-red-500 text-xs mt-4 text-center bg-red-50 p-2 rounded">{errors.seva}</p>}
      </div>
    </div>
  );

  const renderStep4_Experience = () => (
     <div className="space-y-8">
        <div>
           <h3 className="font-bold text-slate-800 mb-3">Volunteering Experience <span className="text-red-500">*</span></h3>
           <div className="grid grid-cols-3 gap-4">
              {['Beginner', 'Intermediate', 'Expert'].map(level => (
                 <button
                    key={level}
                    onClick={() => setData({ ...data, experienceLevel: level as any })}
                    className={`p-4 rounded-xl border text-center transition-all ${
                       data.experienceLevel === level 
                       ? 'bg-orange-50 border-orange-500 text-orange-700 font-bold shadow-sm' 
                       : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                 >
                    {level}
                 </button>
              ))}
           </div>
           {errors.experienceLevel && <p className="text-red-500 text-xs mt-2">{errors.experienceLevel}</p>}
        </div>

        <div>
           <h3 className="font-bold text-slate-800 mb-3">Availability <span className="text-red-500">*</span></h3>
           
           <div className="mb-4">
              <label className="text-sm text-slate-600 mb-2 block">Typical Times of Day</label>
              <div className="flex gap-4">
                 {['Morning', 'Afternoon', 'Evening'].map(time => (
                    <label key={time} className="flex items-center gap-2 cursor-pointer bg-slate-50 px-4 py-2 rounded-lg border border-slate-200 hover:bg-slate-100">
                       <input 
                          type="checkbox"
                          checked={data.availabilityDaily[time.toLowerCase() as keyof typeof data.availabilityDaily]}
                          onChange={e => setData({
                             ...data, 
                             availabilityDaily: { ...data.availabilityDaily, [time.toLowerCase()]: e.target.checked }
                          })}
                          className="w-4 h-4 accent-orange-600"
                       />
                       <span className="text-sm font-medium text-slate-700">{time}</span>
                    </label>
                 ))}
              </div>
           </div>

           <div className="mb-4">
              <label className="text-sm text-slate-600 mb-2 block">Days of the Week</label>
              <div className="flex flex-wrap gap-2">
                 {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
                    <button
                       key={day}
                       onClick={() => {
                          const exists = data.availabilityWeekly.includes(day);
                          const newDays = exists 
                             ? data.availabilityWeekly.filter(d => d !== day)
                             : [...data.availabilityWeekly, day];
                          setData({ ...data, availabilityWeekly: newDays });
                       }}
                       className={`w-10 h-10 rounded-full text-xs font-bold transition-colors ${
                          data.availabilityWeekly.includes(day)
                          ? 'bg-slate-900 text-white'
                          : 'bg-white border border-slate-200 text-slate-500 hover:border-slate-400'
                       }`}
                    >
                       {day}
                    </button>
                 ))}
              </div>
              {errors.availability && <p className="text-red-500 text-xs mt-2">{errors.availability}</p>}
           </div>

           <div className="grid grid-cols-2 gap-4">
              <div>
                 <label className="text-sm text-slate-600 mb-1 block">Start Time</label>
                 <input 
                    type="time" 
                    value={data.contactWindowStart}
                    onChange={e => setData({...data, contactWindowStart: e.target.value})}
                    className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-sm"
                 />
              </div>
              <div>
                 <label className="text-sm text-slate-600 mb-1 block">End Time</label>
                 <input 
                    type="time" 
                    value={data.contactWindowEnd}
                    onChange={e => setData({...data, contactWindowEnd: e.target.value})}
                    className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-sm"
                 />
              </div>
           </div>
        </div>
     </div>
  );

  const renderStep5_AISuggestions = () => (
     <div className="min-h-[400px]">
        <div className="text-center mb-8">
           <div className="inline-flex items-center justify-center p-3 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl text-white mb-4 shadow-lg">
              <Award size={32} />
           </div>
           <h2 className="text-2xl font-bold text-slate-900">Recommended First Tasks</h2>
           <p className="text-slate-500">Our intelligent system picked these for you based on your profile.</p>
        </div>

        {isLoadingAi ? (
           <div className="flex flex-col items-center justify-center py-12 space-y-4">
              <Loader2 size={40} className="animate-spin text-orange-500" />
              <p className="text-slate-400 text-sm">Analyzing your skills and availability...</p>
           </div>
        ) : (
           <div className="space-y-4 animate-scale-in">
              {aiSuggestions.map(task => (
                 <div 
                    key={task.id}
                    className={`bg-white p-5 rounded-xl border-2 transition-all cursor-pointer hover:shadow-md ${
                       data.selectedTaskId === task.id ? 'border-orange-500 ring-2 ring-orange-100' : 'border-slate-100 hover:border-orange-200'
                    }`}
                    onClick={() => setData({ ...data, selectedTaskId: task.id })}
                 >
                    <div className="flex justify-between items-start mb-2">
                       <h4 className="font-bold text-slate-800 text-lg">{task.title}</h4>
                       <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-1 rounded-full">
                          {task.matchScore}% Match
                       </span>
                    </div>
                    <p className="text-slate-600 text-sm mb-4">{task.description}</p>
                    <div className="flex items-center justify-between">
                       <div className="flex gap-2">
                          {task.tags.map(tag => (
                             <span key={tag} className="text-xs bg-slate-50 text-slate-500 px-2 py-1 rounded border border-slate-200">{tag}</span>
                          ))}
                          <span className="text-xs font-bold text-slate-400 flex items-center gap-1 px-2">
                             <div className="w-1 h-1 bg-slate-400 rounded-full"></div> {task.estimatedHours}h
                          </span>
                       </div>
                       <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                          data.selectedTaskId === task.id ? 'border-orange-600 bg-orange-600 text-white' : 'border-slate-300'
                       }`}>
                          {data.selectedTaskId === task.id && <CheckCircle size={14} />}
                       </div>
                    </div>
                 </div>
              ))}
              <div className="text-center pt-4">
                 <button 
                    onClick={() => handleNext()} 
                    className="text-slate-400 text-sm hover:text-slate-600 underline"
                 >
                    Skip and choose later
                 </button>
              </div>
           </div>
        )}
     </div>
  );

  const renderStep6_Completion = () => (
     <div className="text-center py-8 space-y-8 animate-fade-in">
        <div className="relative inline-block">
           <div className="absolute inset-0 bg-yellow-400 blur-xl opacity-20 rounded-full animate-pulse"></div>
           <img src={ONBOARDING_MOCK_DATA.badges.firstSteps.imageUrl} alt="Badge" className="w-32 h-32 relative z-10 drop-shadow-lg mx-auto" />
        </div>
        
        <div>
           <h2 className="text-3xl font-bold text-slate-900 mb-2">You're All Set, {data.fullName.split(' ')[0]}!</h2>
           <p className="text-slate-600">You've earned the <span className="font-bold text-orange-600">First Steps</span> badge.</p>
        </div>

        <div className="bg-slate-50 max-w-sm mx-auto p-4 rounded-xl border border-slate-200 text-left">
           <h4 className="font-bold text-slate-800 text-sm mb-2 border-b border-slate-200 pb-2">Profile Summary</h4>
           <div className="space-y-1 text-sm text-slate-600">
              <p><span className="text-slate-400 w-20 inline-block">Role:</span> {data.experienceLevel} Volunteer</p>
              <p><span className="text-slate-400 w-20 inline-block">Focus:</span> {data.sevaPreferences.filter(s => s.selected).map(s => s.name).slice(0, 2).join(', ')}...</p>
              <p><span className="text-slate-400 w-20 inline-block">Goal:</span> {data.selectedTaskId ? '1 Task Selected' : 'Exploring'}</p>
           </div>
        </div>

        <div className="flex flex-col gap-3 max-w-xs mx-auto">
           <button 
              onClick={handleComplete}
              className="w-full py-3 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition-colors shadow-lg"
           >
              Go to Dashboard
           </button>
           <button className="w-full py-3 bg-white border border-slate-200 text-slate-700 rounded-xl font-bold hover:bg-slate-50 transition-colors">
              Edit Profile
           </button>
        </div>
     </div>
  );

  // --- Main Render ---

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/90 backdrop-blur-sm p-4 overflow-y-auto" role="dialog" aria-modal="true">
      <div ref={modalRef} className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] relative animate-scale-in">
        
        {/* Top Bar */}
        <div ref={topRef} className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-white z-10">
           <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-orange-600 rounded flex items-center justify-center text-white font-bold text-xs">V</div>
              <span className="font-bold text-slate-800">Onboarding</span>
           </div>
           
           <div className="flex items-center gap-3">
              {step > 0 && step < 6 && (
                 <button 
                    onClick={saveDraftManual}
                    className="text-xs font-bold text-slate-500 hover:text-orange-600 flex items-center gap-1"
                 >
                    {isAutoSaving ? <Loader2 size={12} className="animate-spin" /> : <Save size={12} />}
                    {isAutoSaving ? 'Saving...' : 'Save Draft'}
                 </button>
              )}
              <button onClick={onClose} className="text-slate-400 hover:text-slate-600 p-1 rounded-full hover:bg-slate-100">
                 <X size={20} />
              </button>
           </div>
        </div>

        {/* Progress Bar */}
        {step > 0 && step < 6 && (
           <div className="w-full h-1 bg-slate-100">
              <div className="h-full bg-orange-500 transition-all duration-500" style={{ width: `${(step / 5) * 100}%` }}></div>
           </div>
        )}

        {/* Body */}
        <div className="p-6 md:p-8 overflow-y-auto flex-1">
           {step === 0 && renderStep0_Welcome()}
           {step === 1 && renderStep1_Profile()}
           {step === 2 && renderStep2_Background()}
           {step === 3 && renderStep3_Seva()}
           {step === 4 && renderStep4_Experience()}
           {step === 5 && renderStep5_AISuggestions()}
           {step === 6 && renderStep6_Completion()}
        </div>

        {/* Footer Actions */}
        {step > 0 && step < 6 && (
           <div className="p-6 border-t border-slate-100 bg-slate-50 flex justify-between items-center">
              <button 
                 onClick={handleBack}
                 className="flex items-center gap-1 text-slate-500 font-bold hover:text-slate-800 px-3 py-2 rounded-lg hover:bg-slate-200 transition-colors"
              >
                 <ChevronLeft size={18} /> Back
              </button>
              <button 
                 onClick={handleNext}
                 disabled={step === 5 && isLoadingAi}
                 className="flex items-center gap-2 bg-slate-900 text-white px-6 py-3 rounded-xl font-bold hover:bg-slate-800 transition-colors shadow-md disabled:opacity-50"
              >
                 {step === 5 && data.selectedTaskId ? 'Save Selection' : step === 5 ? 'Skip' : 'Continue'} <ChevronRight size={18} />
              </button>
           </div>
        )}
        
      </div>
    </div>
  );
};
