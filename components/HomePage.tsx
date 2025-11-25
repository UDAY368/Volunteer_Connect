
import React, { useState, useEffect } from 'react';
import { 
  Search, MapPin, Calendar, Globe, ChevronLeft, ChevronRight, 
  Menu, X, User, Users, Bell, LayoutGrid, Heart, Video, Shield, Award,
  Clock, CheckCircle, ArrowRight, LogOut, LayoutDashboard, Settings
} from 'lucide-react';
import { UserRole, HomeData } from '../types';
import { HOME_PAGE_MOCK } from '../mocks/homePageData';

interface HomePageProps {
  userRole?: UserRole; // If undefined, assume not logged in for demo
  onNavigate: (page: string) => void;
  isLoggedIn: boolean;
  onSignInClick: () => void;
  onSignUpClick: () => void;
  onLogout: () => void;
}

// Helper function to simulate API call
async function fetchHomeData(): Promise<HomeData> {
  // Comment: GET /api/home/spotlight
  // Comment: GET /api/users/me/summary
  return new Promise((resolve) => {
    setTimeout(() => resolve(HOME_PAGE_MOCK), 500);
  });
}

export const HomePage: React.FC<HomePageProps> = ({ userRole, onNavigate, isLoggedIn, onSignInClick, onSignUpClick, onLogout }) => {
  const [data, setData] = useState<HomeData | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentSpotlight, setCurrentSpotlight] = useState(0);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  
  // Search State
  const [searchSkills, setSearchSkills] = useState<string[]>([]);
  const [skillInput, setSkillInput] = useState('');
  const [location, setLocation] = useState('');
  const [showSkillSuggestions, setShowSkillSuggestions] = useState(false);

  useEffect(() => {
    fetchHomeData().then(setData);
  }, []);

  const nextSpotlight = () => {
    if (data) {
      setCurrentSpotlight((prev) => (prev + 1) % data.spotlights.length);
    }
  };

  const prevSpotlight = () => {
    if (data) {
      setCurrentSpotlight((prev) => (prev - 1 + data.spotlights.length) % data.spotlights.length);
    }
  };

  // Keyboard navigation for carousel
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') nextSpotlight();
      if (e.key === 'ArrowLeft') prevSpotlight();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [data]);

  const addSkill = (skill: string) => {
    if (!searchSkills.includes(skill)) {
      setSearchSkills([...searchSkills, skill]);
    }
    setSkillInput('');
    setShowSkillSuggestions(false);
  };

  const removeSkill = (skill: string) => {
    setSearchSkills(searchSkills.filter(s => s !== skill));
  };

  if (!data) return <div className="min-h-screen flex items-center justify-center"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div></div>;

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900">
      
      {/* Announcement Strip */}
      <div className="bg-slate-900 text-slate-200 text-xs py-2 px-4 text-center relative" role="status" aria-live="polite">
        <span className="font-bold text-orange-400 mr-2">NEW:</span>
        {data.announcements[0].text}
        <button onClick={() => onNavigate('notices')} className="ml-2 underline hover:text-white">View details</button>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-slate-100" role="banner">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => onNavigate('home')}>
              <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-amber-500 rounded-lg flex items-center justify-center text-white font-bold text-lg">V</div>
              <span className="font-bold text-xl tracking-tight text-slate-800">Volunteer Connect</span>
            </div>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center space-x-8" role="navigation">
              <button onClick={() => onNavigate('opportunities')} className="text-slate-600 hover:text-orange-600 font-medium transition-colors">Discover</button>
              <button onClick={() => onNavigate('events')} className="text-slate-600 hover:text-orange-600 font-medium transition-colors">Events</button>
              <button onClick={() => onNavigate('teams')} className="text-slate-600 hover:text-orange-600 font-medium transition-colors">Teams</button>
              {isLoggedIn && (
                <button onClick={() => onNavigate('dashboard')} className="text-slate-600 hover:text-orange-600 font-medium transition-colors">My Contributions</button>
              )}
              {userRole === UserRole.ADMIN && (
                <button onClick={() => onNavigate('admin')} className="text-slate-600 hover:text-orange-600 font-medium transition-colors">Admin</button>
              )}
            </nav>

            {/* User / Auth */}
            <div className="hidden md:flex items-center gap-4">
              {isLoggedIn ? (
                <div className="flex items-center gap-3">
                  <button 
                    onClick={() => onNavigate('notices')}
                    className="p-2 text-slate-500 hover:bg-slate-50 rounded-full relative"
                  >
                    <Bell size={20} />
                    <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
                  </button>
                  
                  <div className="relative">
                    <button 
                      onClick={() => setShowProfileMenu(!showProfileMenu)}
                      className="w-9 h-9 rounded-full bg-slate-200 border-2 border-white shadow-sm overflow-hidden hover:ring-2 hover:ring-orange-500 transition-all focus:outline-none"
                    >
                      <img src="https://picsum.photos/100/100" alt="User" />
                    </button>

                    {/* Profile Dropdown */}
                    {showProfileMenu && (
                      <>
                        <div className="fixed inset-0 z-40" onClick={() => setShowProfileMenu(false)}></div>
                        <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-slate-100 py-2 animate-scale-in z-50 origin-top-right">
                          <div className="px-4 py-3 border-b border-slate-50 mb-1 bg-slate-50/50">
                            <p className="text-sm font-bold text-slate-800">Rahul Sharma</p>
                            <p className="text-xs text-slate-500">Volunteer (Sevak)</p>
                          </div>
                          <button 
                            onClick={() => { onNavigate('profile'); setShowProfileMenu(false); }}
                            className="w-full text-left px-4 py-2.5 text-sm text-slate-700 hover:bg-orange-50 hover:text-orange-700 flex items-center gap-3 transition-colors"
                          >
                            <User size={16} /> My Profile
                          </button>
                          <button 
                            onClick={() => { onNavigate('dashboard'); setShowProfileMenu(false); }}
                            className="w-full text-left px-4 py-2.5 text-sm text-slate-700 hover:bg-orange-50 hover:text-orange-700 flex items-center gap-3 transition-colors"
                          >
                            <LayoutDashboard size={16} /> Dashboard
                          </button>
                          <button 
                            onClick={() => { onNavigate('settings'); setShowProfileMenu(false); }}
                            className="w-full text-left px-4 py-2.5 text-sm text-slate-700 hover:bg-orange-50 hover:text-orange-700 flex items-center gap-3 transition-colors"
                          >
                            <Settings size={16} /> Account Settings
                          </button>
                          <div className="h-px bg-slate-100 my-1"></div>
                          <button 
                            onClick={() => { onLogout(); setShowProfileMenu(false); }}
                            className="w-full text-left px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 flex items-center gap-3 transition-colors"
                          >
                            <LogOut size={16} /> Sign Out
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              ) : (
                <div className="flex items-center gap-3">
                  <button onClick={onSignInClick} className="text-slate-600 font-medium hover:text-slate-900">Sign In</button>
                  <button onClick={onSignUpClick} className="bg-slate-900 text-white px-4 py-2 rounded-lg font-medium hover:bg-slate-800 transition-colors shadow-lg shadow-slate-900/10">
                    Sign Up
                  </button>
                </div>
              )}
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center">
              <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="p-2 text-slate-600">
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-slate-100 px-4 pt-2 pb-6 shadow-lg absolute w-full left-0 top-16">
            <div className="flex flex-col space-y-4">
              <button onClick={() => onNavigate('opportunities')} className="text-left font-medium text-slate-600 py-2 border-b border-slate-50">Discover Opportunities</button>
              <button onClick={() => onNavigate('events')} className="text-left font-medium text-slate-600 py-2 border-b border-slate-50">Global Events</button>
              <button onClick={() => onNavigate('teams')} className="text-left font-medium text-slate-600 py-2 border-b border-slate-50">Teams</button>
              {isLoggedIn ? (
                <>
                  <button onClick={() => onNavigate('dashboard')} className="text-left font-medium text-orange-600 py-2">My Dashboard</button>
                  <button onClick={() => onNavigate('profile')} className="text-left font-medium text-slate-600 py-2">My Profile</button>
                  <button onClick={() => onNavigate('settings')} className="text-left font-medium text-slate-600 py-2">Account Settings</button>
                  <button onClick={() => onNavigate('notices')} className="text-left font-medium text-slate-600 py-2 flex items-center gap-2">
                    Notifications <span className="bg-red-500 text-white text-[10px] px-1.5 rounded-full">New</span>
                  </button>
                  <div className="flex items-center justify-between pt-4 border-t border-slate-100 mt-2">
                     <div className="flex items-center gap-3">
                        <img src="https://picsum.photos/100/100" className="w-10 h-10 rounded-full" alt="User" />
                        <div className="flex flex-col">
                           <span className="font-semibold text-slate-900">Rahul Sharma</span>
                           <span className="text-xs text-slate-500">Volunteer</span>
                        </div>
                     </div>
                     <button onClick={onLogout} className="text-red-600 p-2 bg-red-50 rounded-full"><LogOut size={18} /></button>
                  </div>
                </>
              ) : (
                <div className="grid grid-cols-2 gap-4 pt-2">
                  <button onClick={onSignInClick} className="py-2 justify-center border border-slate-200 rounded-lg">Sign In</button>
                  <button onClick={onSignUpClick} className="py-2 justify-center bg-orange-600 text-white rounded-lg">Sign Up</button>
                </div>
              )}
            </div>
          </div>
        )}
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative bg-slate-50 overflow-hidden" aria-label="Introduction">
          <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-orange-100/40 to-transparent pointer-events-none"></div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 relative z-10">
            <div className="max-w-3xl">
              <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight mb-6">
                Serve, Learn, <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-amber-600">Grow.</span>
              </h1>
              <p className="text-lg md:text-xl text-slate-600 mb-8 leading-relaxed max-w-2xl">
                Join the global movement of conscious volunteering. Connect with opportunities that match your soul's purpose and contribute to the Dhyana Dharma ecosystem.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button onClick={() => onNavigate('opportunities')} className="px-8 py-4 bg-orange-600 text-white rounded-xl font-bold hover:bg-orange-700 transition-colors shadow-xl shadow-orange-600/20 flex items-center justify-center gap-2">
                  Discover Opportunities <ArrowRight size={18} />
                </button>
                {!isLoggedIn && (
                  <button onClick={onSignUpClick} className="px-8 py-4 bg-white text-slate-700 border border-slate-200 rounded-xl font-bold hover:bg-slate-50 transition-colors flex items-center justify-center">
                    Create Profile
                  </button>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Search Bar Section */}
        <section className="relative -mt-8 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 z-20">
          <div className="bg-white rounded-2xl shadow-xl border border-slate-100 p-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              
              {/* Skills Input */}
              <div className="md:col-span-2 relative">
                <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Skills & Interests</label>
                <div className="flex flex-wrap gap-2 p-2 bg-slate-50 border border-slate-200 rounded-lg min-h-[46px]">
                  {searchSkills.map(skill => (
                    <span key={skill} className="bg-orange-100 text-orange-800 text-xs px-2 py-1 rounded-md flex items-center gap-1">
                      {skill} <button onClick={() => removeSkill(skill)}><X size={12} /></button>
                    </span>
                  ))}
                  <input 
                    type="text" 
                    value={skillInput}
                    onChange={(e) => {
                      setSkillInput(e.target.value);
                      setShowSkillSuggestions(true);
                    }}
                    placeholder={searchSkills.length ? "" : "e.g. Translation, Event Mgmt..."}
                    className="bg-transparent outline-none text-sm flex-1 min-w-[120px]"
                    aria-label="Search skills"
                  />
                </div>
                {/* Autocomplete Dropdown */}
                {showSkillSuggestions && skillInput && (
                  <div className="absolute top-full left-0 w-full bg-white border border-slate-200 rounded-lg shadow-lg mt-1 max-h-48 overflow-y-auto z-30">
                    {data.autocomplete.skills
                      .filter(s => s.toLowerCase().includes(skillInput.toLowerCase()) && !searchSkills.includes(s))
                      .map(s => (
                        <button 
                          key={s} 
                          onClick={() => addSkill(s)}
                          className="w-full text-left px-4 py-2 text-sm hover:bg-orange-50 text-slate-700"
                        >
                          {s}
                        </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Location Input */}
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Location</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-3 text-slate-400" size={18} />
                  <select 
                    value={location} 
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-lg text-sm appearance-none outline-none focus:ring-2 focus:ring-orange-500/20"
                    aria-label="Select location"
                  >
                    <option value="">Anywhere</option>
                    {data.autocomplete.locations.map(loc => (
                      <option key={loc} value={loc}>{loc}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Search Button */}
              <div className="flex items-end">
                <button 
                  onClick={() => onNavigate('opportunities')}
                  className="w-full bg-slate-900 hover:bg-slate-800 text-white py-3 rounded-lg font-bold transition-colors flex items-center justify-center gap-2"
                >
                  <Search size={18} /> Search
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Spotlight Carousel */}
        <section className="py-16 bg-white" aria-label="Featured Opportunities">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-end mb-8">
              <div>
                <h2 className="text-2xl font-bold text-slate-900">Spotlight</h2>
                <p className="text-slate-500 mt-1">Featured events, urgent tasks, and updates from Masters.</p>
              </div>
              <div className="flex gap-2">
                <button onClick={prevSpotlight} className="p-2 border border-slate-200 rounded-full hover:bg-slate-50 transition-colors" aria-label="Previous slide">
                  <ChevronLeft size={20} />
                </button>
                <button onClick={nextSpotlight} className="p-2 border border-slate-200 rounded-full hover:bg-slate-50 transition-colors" aria-label="Next slide">
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-2xl shadow-2xl h-[400px]">
              {data.spotlights.map((item, index) => (
                <div 
                  key={item.id}
                  className={`absolute top-0 left-0 w-full h-full transition-opacity duration-500 ease-in-out ${
                    index === currentSpotlight ? 'opacity-100 z-10' : 'opacity-0 z-0'
                  }`}
                >
                  <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex flex-col justify-end p-8 md:p-12">
                    <div className="inline-block px-3 py-1 bg-orange-600 text-white text-xs font-bold uppercase tracking-wider rounded-full mb-4 w-max">
                      {item.type}
                    </div>
                    <h3 className="text-3xl md:text-4xl font-bold text-white mb-2">{item.title}</h3>
                    <p className="text-slate-200 text-lg mb-6 max-w-2xl">{item.description}</p>
                    <div className="flex flex-wrap items-center gap-6">
                      <span className="text-slate-300 flex items-center gap-2 text-sm font-medium">
                        <Clock size={16} /> {item.dateOrTime}
                      </span>
                      <button onClick={() => onNavigate(item.ctaLink)} className="px-6 py-2 bg-white text-slate-900 rounded-lg font-bold hover:bg-slate-100 transition-colors">
                        {item.ctaLabel}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* My Snapshot (Authenticated) */}
        {isLoggedIn && (
          <section className="py-12 bg-slate-50 border-y border-slate-200" aria-label="My Snapshot">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-center gap-3 mb-8">
                <h2 className="text-2xl font-bold text-slate-900">My Snapshot</h2>
                <div className="h-px flex-1 bg-slate-200"></div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {/* KPI Cards */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex flex-col justify-between">
                  <div className="text-slate-500 text-sm font-medium mb-2">Hours This Month</div>
                  <div className="text-3xl font-bold text-slate-800">{data.userSummary.hoursThisMonth}</div>
                  <div className="text-xs text-green-600 mt-2 flex items-center gap-1">
                    <div className="w-full bg-slate-100 rounded-full h-1.5 mt-1">
                      <div className="bg-green-500 h-1.5 rounded-full" style={{ width: '60%' }}></div>
                    </div>
                  </div>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex flex-col justify-between">
                  <div className="text-slate-500 text-sm font-medium mb-2">Active Tasks</div>
                  <div className="text-3xl font-bold text-slate-800">{data.userSummary.activeTasks}</div>
                  <a href="#" onClick={(e) => { e.preventDefault(); onNavigate('dashboard'); }} className="text-xs text-orange-600 font-medium mt-2 hover:underline">View all tasks</a>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex flex-col justify-between">
                  <div className="text-slate-500 text-sm font-medium mb-2">Top Badges</div>
                  <div className="flex gap-2">
                    {data.userSummary.topBadges.map(badge => (
                      <div key={badge.id} className="w-10 h-10 bg-amber-50 rounded-full flex items-center justify-center text-amber-600" title={badge.name}>
                        <Award size={20} />
                      </div>
                    ))}
                  </div>
                  <div className="text-xs text-slate-400 mt-2">Earned 3 badges</div>
                </div>

                {/* Quick Actions */}
                <div className="grid grid-rows-2 gap-3">
                  <button onClick={() => onNavigate('log-hours')} className="flex items-center justify-center gap-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors text-sm font-medium">
                    <Clock size={16} /> Log Hours
                  </button>
                  <button onClick={() => onNavigate('teams')} className="flex items-center justify-center gap-2 bg-white border border-slate-200 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors text-sm font-medium">
                    <User size={16} /> Join a Team
                  </button>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Shortcuts Grid */}
        <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" aria-label="Quick Access">
          <h2 className="text-xl font-bold text-slate-900 mb-6">Explore by Role</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
             {/* Dynamic based on role or general shortcuts */}
             <ShortcutTile icon={<LayoutGrid />} label="All Tasks" onClick={() => onNavigate('opportunities')} />
             <ShortcutTile icon={<Globe />} label="Global Events" onClick={() => onNavigate('events')} />
             <ShortcutTile icon={<Users />} label="Teams" onClick={() => onNavigate('teams')} />
             <ShortcutTile icon={<Heart />} label="Donate" onClick={() => onNavigate('donate')} />
             <ShortcutTile icon={<Video />} label="Master's Messages" onClick={() => onNavigate('media')} />
             
             {userRole === UserRole.COORDINATOR && (
               <ShortcutTile icon={<CheckCircle />} label="Create Task" onClick={() => onNavigate('create-task')} highlight />
             )}
             {userRole === UserRole.ADMIN && (
               <ShortcutTile icon={<Shield />} label="Admin Dashboard" onClick={() => onNavigate('admin')} highlight />
             )}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4 text-white">
              <div className="w-6 h-6 bg-gradient-to-br from-orange-500 to-amber-500 rounded flex items-center justify-center font-bold text-xs">V</div>
              <span className="font-bold text-lg">Volunteer Connect</span>
            </div>
            <p className="text-sm leading-relaxed">
              Empowering meditators to serve the world. Part of the PSSM / Dhyana Dharma ecosystem.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4">Platform</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white">Find Opportunities</a></li>
              <li><a href="#" className="hover:text-white">Events</a></li>
              <li><a href="#" className="hover:text-white">Teams</a></li>
              <li><a href="#" className="hover:text-white">Leaderboard</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Community</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white">Guidelines</a></li>
              <li><a href="#" className="hover:text-white">Support</a></li>
              <li><a href="#" className="hover:text-white">Donate</a></li>
              <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Connect</h4>
            <div className="flex gap-4">
              <div className="w-8 h-8 bg-slate-800 rounded-full flex items-center justify-center hover:bg-orange-600 transition-colors cursor-pointer"><Globe size={16} /></div>
              <div className="w-8 h-8 bg-slate-800 rounded-full flex items-center justify-center hover:bg-orange-600 transition-colors cursor-pointer"><Video size={16} /></div>
              <div className="w-8 h-8 bg-slate-800 rounded-full flex items-center justify-center hover:bg-orange-600 transition-colors cursor-pointer"><Heart size={16} /></div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

// Utility Component for Shortcuts
const ShortcutTile = ({ icon, label, onClick, highlight = false }: { icon: React.ReactElement, label: string, onClick: () => void, highlight?: boolean }) => (
  <button 
    onClick={onClick}
    className={`flex flex-col items-center justify-center p-6 rounded-xl border transition-all duration-300 hover:-translate-y-1 ${
      highlight 
        ? 'bg-orange-50 border-orange-200 text-orange-700 hover:shadow-md' 
        : 'bg-white border-slate-100 text-slate-600 hover:shadow-md hover:border-slate-200'
    }`}
  >
    <div className={`mb-3 ${highlight ? 'text-orange-600' : 'text-slate-400'}`}>
      {React.cloneElement(icon, { size: 28 } as any)}
    </div>
    <span className="text-sm font-medium">{label}</span>
  </button>
);
