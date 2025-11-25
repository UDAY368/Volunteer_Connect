
import React, { useState, useEffect } from 'react';
import { 
  Search, Filter, Map, List, ChevronDown, Sparkles, X, 
  MapPin, Calendar, Clock, SlidersHorizontal, ArrowUpRight 
} from 'lucide-react';
import { Opportunity, OpportunityFilters, SortOption } from '../types';
import { DISCOVER_MOCK_DATA, MOCK_CATEGORIES } from '../mocks/discoverPageData';
import { OpportunityCard } from './OpportunityCard';

// Helper function to simulate API Fetch
// In real app: POST /api/ai/match { userId, filters }
const fetchDiscover = async (filters: OpportunityFilters): Promise<{ results: Opportunity[], suggestions: Opportunity[] }> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      // Filter logic (mock implementation)
      let results = DISCOVER_MOCK_DATA.filter(item => {
        const matchesQuery = !filters.query || item.title.toLowerCase().includes(filters.query.toLowerCase()) || item.description.toLowerCase().includes(filters.query.toLowerCase());
        const matchesOnline = !filters.isOnline || item.location === 'Remote';
        // Add more filter logic here...
        return matchesQuery && matchesOnline;
      });
      
      const suggestions = DISCOVER_MOCK_DATA.sort((a, b) => (b.matchScore || 0) - (a.matchScore || 0)).slice(0, 3);
      
      resolve({ results, suggestions });
    }, 600);
  });
};

export const DiscoverPage: React.FC = () => {
  // State
  const [viewMode, setViewMode] = useState<'grid' | 'map'>('grid');
  const [filters, setFilters] = useState<OpportunityFilters>({
    query: '',
    skills: [],
    location: '',
    isOnline: false,
    dateRange: { start: null, end: null },
    minHours: 1,
    maxHours: 20,
    radius: 10,
    categories: [],
    urgency: []
  });
  const [sortOption, setSortOption] = useState<SortOption>('relevance');
  const [opportunities, setOpportunities] = useState<Opportunity[]>([]);
  const [suggestions, setSuggestions] = useState<Opportunity[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [skillInput, setSkillInput] = useState('');

  // Initial Load
  useEffect(() => {
    loadData();
  }, [filters]); // Reload when filters change (debounce in real app)

  const loadData = async () => {
    setIsLoading(true);
    const data = await fetchDiscover(filters);
    
    // Sort logic
    let sorted = [...data.results];
    if (sortOption === 'relevance') sorted.sort((a, b) => (b.matchScore || 0) - (a.matchScore || 0));
    if (sortOption === 'newest') sorted.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    if (sortOption === 'impact') sorted.sort((a, b) => (b.hoursEstimate || 0) - (a.hoursEstimate || 0)); // Proxy for impact
    
    setOpportunities(sorted);
    setSuggestions(data.suggestions);
    setIsLoading(false);
  };

  const handleFilterChange = (key: keyof OpportunityFilters, value: any) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const addSkill = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && skillInput.trim()) {
      if (!filters.skills.includes(skillInput.trim())) {
        handleFilterChange('skills', [...filters.skills, skillInput.trim()]);
      }
      setSkillInput('');
    }
  };

  const removeSkill = (skill: string) => {
    handleFilterChange('skills', filters.skills.filter(s => s !== skill));
  };

  const toggleCategory = (category: string) => {
    const current = filters.categories;
    const next = current.includes(category) 
      ? current.filter(c => c !== category)
      : [...current, category];
    handleFilterChange('categories', next);
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      
      {/* Top Search Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30 px-4 md:px-8 py-4 shadow-sm">
        <div className="max-w-7xl mx-auto space-y-4">
          
          {/* Main Search Row */}
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
              <input 
                type="text" 
                value={filters.query}
                onChange={(e) => handleFilterChange('query', e.target.value)}
                placeholder="Search opportunities (e.g. 'Translation', 'Event Support')..." 
                className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-orange-500/20 outline-none transition-all"
              />
            </div>
            
            <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 no-scrollbar">
              <div className="relative min-w-[140px]">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="text" 
                  value={filters.location}
                  onChange={(e) => handleFilterChange('location', e.target.value)}
                  placeholder="City or Zip" 
                  className="w-full pl-10 pr-2 py-3 bg-white border border-slate-200 rounded-xl text-sm focus:border-orange-500 outline-none"
                />
              </div>

              <div className="flex items-center bg-white border border-slate-200 rounded-xl px-4 min-w-max">
                <label className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer select-none">
                  <input 
                    type="checkbox" 
                    checked={filters.isOnline}
                    onChange={(e) => handleFilterChange('isOnline', e.target.checked)}
                    className="accent-orange-600 w-4 h-4"
                  />
                  <span>Remote / Online</span>
                </label>
              </div>

              <button 
                onClick={() => setShowMobileFilters(!showMobileFilters)}
                className="md:hidden flex items-center gap-2 px-4 py-3 bg-slate-100 rounded-xl text-slate-700 font-medium"
              >
                <Filter size={18} /> Filters
              </button>
            </div>
          </div>

          {/* Secondary Filter Row (Desktop) */}
          <div className="hidden md:flex items-center gap-6 text-sm">
            
            {/* Skills Chip Input */}
            <div className="flex items-center gap-2 flex-1">
              <span className="text-slate-500 font-medium">Skills:</span>
              <div className="flex flex-wrap gap-2">
                {filters.skills.map(skill => (
                  <span key={skill} className="bg-orange-50 text-orange-700 px-2 py-1 rounded-md flex items-center gap-1 text-xs font-medium border border-orange-100">
                    {skill} <button onClick={() => removeSkill(skill)}><X size={12} /></button>
                  </span>
                ))}
                <input 
                  type="text" 
                  value={skillInput}
                  onChange={(e) => setSkillInput(e.target.value)}
                  onKeyDown={addSkill}
                  placeholder={filters.skills.length ? "+ add more" : "Type skill & enter..."}
                  className="bg-transparent outline-none text-slate-600 w-32 placeholder:text-slate-400"
                />
              </div>
            </div>

            <div className="flex items-center gap-2">
               <span className="text-slate-500 font-medium whitespace-nowrap">Max Hours:</span>
               <input 
                 type="range" 
                 min="1" max="40" 
                 value={filters.maxHours} 
                 onChange={(e) => handleFilterChange('maxHours', parseInt(e.target.value))}
                 className="w-24 accent-orange-600 h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer"
               />
               <span className="text-slate-700 w-8">{filters.maxHours}h</span>
            </div>

            <div className="flex items-center bg-slate-100 rounded-lg p-1">
               <button 
                 onClick={() => setViewMode('grid')}
                 className={`p-1.5 rounded-md transition-all ${viewMode === 'grid' ? 'bg-white shadow-sm text-slate-800' : 'text-slate-500 hover:text-slate-700'}`}
               >
                 <List size={18} />
               </button>
               <button 
                 onClick={() => setViewMode('map')}
                 className={`p-1.5 rounded-md transition-all ${viewMode === 'map' ? 'bg-white shadow-sm text-slate-800' : 'text-slate-500 hover:text-slate-700'}`}
               >
                 <Map size={18} />
               </button>
            </div>
          </div>
        </div>
      </header>

      <div className="flex-1 max-w-7xl w-full mx-auto px-4 md:px-8 py-8 flex gap-8 relative">
        
        {/* Sidebar Filters (Desktop) */}
        <aside className={`w-64 flex-shrink-0 space-y-8 ${showMobileFilters ? 'fixed inset-0 z-50 bg-white p-6 overflow-y-auto' : 'hidden md:block'}`}>
          
          {showMobileFilters && (
             <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-slate-800">Filters</h3>
                <button onClick={() => setShowMobileFilters(false)} className="p-2 bg-slate-100 rounded-full"><X size={20}/></button>
             </div>
          )}

          {/* AI Suggestions Widget */}
          <div className="bg-gradient-to-br from-indigo-900 to-slate-900 rounded-2xl p-5 text-white shadow-lg relative overflow-hidden">
             <div className="absolute top-0 right-0 p-4 opacity-10">
                <Sparkles size={64} />
             </div>
             <div className="relative z-10">
                <h3 className="font-bold flex items-center gap-2 mb-4">
                  <Sparkles size={16} className="text-amber-400" /> Suggested for you
                </h3>
                <div className="space-y-3">
                   {suggestions.map(s => (
                     <div key={s.id} className="bg-white/10 backdrop-blur-sm p-3 rounded-xl border border-white/10 hover:bg-white/20 transition-colors cursor-pointer group">
                        <div className="flex justify-between items-start">
                           <h4 className="text-sm font-medium leading-tight mb-1 group-hover:text-amber-200 transition-colors">{s.title}</h4>
                           <span className="text-xs font-bold text-green-300">{s.matchScore}%</span>
                        </div>
                        <p className="text-xs text-indigo-200 truncate">{s.location}</p>
                     </div>
                   ))}
                </div>
             </div>
          </div>

          <div>
             <h4 className="font-bold text-slate-800 mb-3 flex items-center justify-between">
                Categories
                <span className="text-xs font-normal text-slate-400">Select multiple</span>
             </h4>
             <div className="space-y-2">
                {MOCK_CATEGORIES.map(cat => (
                  <label key={cat} className="flex items-center gap-3 cursor-pointer group">
                    <div className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${filters.categories.includes(cat) ? 'bg-orange-600 border-orange-600' : 'border-slate-300 bg-white group-hover:border-orange-400'}`}>
                       {filters.categories.includes(cat) && <X size={12} className="text-white transform rotate-45" strokeWidth={4} />}
                    </div>
                    <input 
                      type="checkbox" 
                      className="hidden" 
                      checked={filters.categories.includes(cat)}
                      onChange={() => toggleCategory(cat)}
                    />
                    <span className={`text-sm ${filters.categories.includes(cat) ? 'text-slate-800 font-medium' : 'text-slate-600'}`}>
                      {cat}
                    </span>
                  </label>
                ))}
             </div>
          </div>

          <div>
             <h4 className="font-bold text-slate-800 mb-3">Urgency</h4>
             <div className="space-y-2">
                {['High', 'Medium', 'Low'].map(level => (
                   <label key={level} className="flex items-center gap-3 cursor-pointer">
                      <input 
                        type="checkbox" 
                        className="accent-orange-600 w-4 h-4"
                        checked={filters.urgency.includes(level)}
                        onChange={(e) => {
                           const next = e.target.checked 
                              ? [...filters.urgency, level]
                              : filters.urgency.filter(u => u !== level);
                           handleFilterChange('urgency', next);
                        }}
                      />
                      <span className="text-sm text-slate-600">{level} Priority</span>
                   </label>
                ))}
             </div>
          </div>
        </aside>

        {/* Results Area */}
        <main className="flex-1 min-w-0">
          
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
            <div>
               <h1 className="text-2xl font-bold text-slate-900">
                  {isLoading ? 'Searching...' : `${opportunities.length} Opportunities Found`}
               </h1>
               <p className="text-slate-500 text-sm">Based on your preferences and profile.</p>
            </div>
            
            <div className="flex items-center gap-2">
               <span className="text-sm text-slate-500 hidden sm:inline">Sort by:</span>
               <div className="relative">
                  <select 
                    value={sortOption}
                    onChange={(e) => setSortOption(e.target.value as SortOption)}
                    className="appearance-none bg-white border border-slate-200 text-slate-700 py-2 pl-4 pr-10 rounded-lg text-sm font-medium focus:ring-2 focus:ring-orange-500/20 outline-none cursor-pointer"
                  >
                     <option value="relevance">Relevance (AI)</option>
                     <option value="newest">Newest First</option>
                     <option value="nearest">Nearest</option>
                     <option value="impact">Highest Impact</option>
                  </select>
                  <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
               </div>
            </div>
          </div>

          {viewMode === 'grid' ? (
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                {isLoading ? (
                   // Loading Skeletons
                   [...Array(6)].map((_, i) => (
                      <div key={i} className="bg-white rounded-xl h-80 animate-pulse border border-slate-100">
                         <div className="h-32 bg-slate-100 w-full rounded-t-xl"></div>
                         <div className="p-4 space-y-3">
                            <div className="h-6 bg-slate-100 rounded w-3/4"></div>
                            <div className="h-4 bg-slate-100 rounded w-full"></div>
                            <div className="h-4 bg-slate-100 rounded w-2/3"></div>
                         </div>
                      </div>
                   ))
                ) : (
                   opportunities.map(opp => (
                      <OpportunityCard 
                        key={opp.id} 
                        opportunity={opp} 
                        onApply={(id) => console.log("Applied to", id)} 
                        showMatchScore={true}
                      />
                   ))
                )}
                
                {!isLoading && opportunities.length === 0 && (
                   <div className="col-span-full py-20 text-center">
                      <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-400">
                         <Search size={32} />
                      </div>
                      <h3 className="text-lg font-bold text-slate-700">No opportunities found</h3>
                      <p className="text-slate-500 max-w-sm mx-auto mt-2">Try adjusting your filters or search for broader terms.</p>
                      <button 
                        onClick={() => setFilters({ ...filters, query: '', skills: [], categories: [] })}
                        className="mt-6 text-orange-600 font-medium hover:underline"
                      >
                         Clear all filters
                      </button>
                   </div>
                )}
             </div>
          ) : (
             <div className="bg-slate-200 rounded-2xl h-[600px] flex items-center justify-center relative overflow-hidden shadow-inner border border-slate-300">
                {/* Mock Map Placeholder */}
                <div className="absolute inset-0 bg-[url('https://upload.wikimedia.org/wikipedia/commons/e/ec/World_map_blank_without_borders.svg')] bg-cover opacity-20"></div>
                
                <div className="relative z-10 text-center p-8 bg-white/90 backdrop-blur-md rounded-2xl shadow-xl max-w-md">
                   <Map className="w-12 h-12 text-orange-500 mx-auto mb-4" />
                   <h3 className="text-xl font-bold text-slate-800 mb-2">Map View (Preview)</h3>
                   <p className="text-slate-600 mb-6">
                      Visualize opportunities geographically. In the production build, this will be an interactive Google Map with clustered pins.
                   </p>
                   <div className="flex justify-center gap-2">
                      <div className="flex items-center gap-1 text-xs font-bold text-slate-500">
                         <div className="w-3 h-3 bg-red-500 rounded-full"></div> Urgent
                      </div>
                      <div className="flex items-center gap-1 text-xs font-bold text-slate-500">
                         <div className="w-3 h-3 bg-orange-500 rounded-full"></div> Standard
                      </div>
                   </div>
                   
                   {/* Mock Pins */}
                   <div className="absolute -top-32 -left-20 animate-bounce delay-75">
                      <MapPin size={32} className="text-red-500 drop-shadow-lg" fill="currentColor" />
                   </div>
                   <div className="absolute -bottom-20 -right-12 animate-bounce delay-100">
                      <MapPin size={32} className="text-orange-500 drop-shadow-lg" fill="currentColor" />
                   </div>
                </div>
             </div>
          )}

          {/* Pagination / Load More */}
          {opportunities.length > 0 && !isLoading && (
             <div className="mt-12 flex justify-center">
                <button className="px-6 py-3 bg-white border border-slate-200 text-slate-600 font-medium rounded-xl hover:bg-slate-50 transition-colors shadow-sm">
                   Load More Opportunities
                </button>
             </div>
          )}
        </main>
      </div>
    </div>
  );
};
