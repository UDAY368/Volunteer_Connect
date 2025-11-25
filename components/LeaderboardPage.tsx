
import React, { useState, useEffect } from 'react';
import { 
  Trophy, Medal, Search, Filter, Globe, MapPin, Users, 
  ChevronRight, Star, Lock, Gift, Check, X, Loader2
} from 'lucide-react';
import * as LucideIcons from 'lucide-react';
import { LeaderboardEntry, BadgeProgress, Reward } from '../types';
import { LEADERBOARD_MOCK, BADGES_PROGRESS_MOCK, REWARDS_MOCK } from '../mocks/leaderboardPageData';

// Dynamic Icon Component
const DynamicIcon = ({ name, className }: { name: string, className?: string }) => {
  const Icon = (LucideIcons as any)[name] || Star;
  return <Icon className={className} />;
};

export const LeaderboardPage: React.FC = () => {
  const [scope, setScope] = useState<'global' | 'country' | 'city' | 'team'>('global');
  const [searchQuery, setSearchQuery] = useState('');
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [badges, setBadges] = useState<BadgeProgress[]>([]);
  const [rewards, setRewards] = useState<Reward[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  
  // Redeem Modal
  const [redeemModalOpen, setRedeemModalOpen] = useState(false);
  const [selectedReward, setSelectedReward] = useState<Reward | null>(null);
  const [userPoints, setUserPoints] = useState(1250); // Mock current user points

  useEffect(() => {
    loadData();
  }, [scope]);

  const loadData = async () => {
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      // Simple mock filter logic
      let data = [...LEADERBOARD_MOCK];
      if (scope === 'country') data = data.filter(u => u.location.includes('India'));
      setLeaderboard(data);
      setBadges(BADGES_PROGRESS_MOCK);
      setRewards(REWARDS_MOCK);
      setIsLoading(false);
    }, 600);
  };

  const filteredLeaderboard = leaderboard.filter(entry => 
    entry.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    entry.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleRedeem = (reward: Reward) => {
    if (userPoints >= reward.pointsCost) {
      setUserPoints(prev => prev - reward.pointsCost);
      alert(`Successfully redeemed: ${reward.title}! Check your email for details.`);
      setRedeemModalOpen(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      {/* Header Stats */}
      <div className="flex flex-col md:flex-row justify-between items-end mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-2">
            <Trophy className="text-amber-500" /> Leaderboard & Rewards
          </h1>
          <p className="text-slate-500 mt-1">Track your impact, earn badges, and redeem karma points.</p>
        </div>
        <div className="bg-gradient-to-r from-orange-500 to-amber-500 text-white px-6 py-3 rounded-xl shadow-lg flex items-center gap-3">
          <div className="bg-white/20 p-2 rounded-lg">
            <Star className="fill-current text-yellow-300" size={24} />
          </div>
          <div>
            <p className="text-xs font-bold uppercase opacity-90">My Karma Points</p>
            <p className="text-2xl font-bold">{userPoints.toLocaleString()}</p>
          </div>
          <button 
            onClick={() => setRedeemModalOpen(true)}
            className="ml-2 bg-white text-orange-600 px-3 py-1.5 rounded-lg text-sm font-bold hover:bg-orange-50 transition-colors"
          >
            Redeem
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-8">
        
        {/* Left Column: Leaderboard */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
            
            {/* Toolbar */}
            <div className="p-4 border-b border-slate-100 flex flex-col sm:flex-row justify-between gap-4">
              <div className="flex bg-slate-100 p-1 rounded-lg self-start">
                {[
                  { id: 'global', label: 'Global', icon: Globe },
                  { id: 'country', label: 'Country', icon: MapPin },
                  { id: 'team', label: 'My Team', icon: Users },
                ].map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setScope(tab.id as any)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${
                      scope === tab.id 
                        ? 'bg-white text-slate-900 shadow-sm' 
                        : 'text-slate-500 hover:text-slate-700'
                    }`}
                  >
                    <tab.icon size={16} />
                    {tab.label}
                  </button>
                ))}
              </div>
              
              <div className="relative w-full sm:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search volunteers..." 
                  className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-orange-500/20 outline-none"
                />
              </div>
            </div>

            {/* Table */}
            {isLoading ? (
               <div className="p-12 flex justify-center"><Loader2 className="animate-spin text-orange-500" /></div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-slate-50 text-slate-500 text-xs uppercase font-semibold">
                    <tr>
                      <th className="px-6 py-4 text-left w-16">Rank</th>
                      <th className="px-6 py-4 text-left">Volunteer</th>
                      <th className="px-6 py-4 text-center">Badges</th>
                      <th className="px-6 py-4 text-right">Hours</th>
                      <th className="px-6 py-4 text-right">Points</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100" aria-live="polite">
                    {filteredLeaderboard.map((entry) => (
                      <tr 
                        key={entry.userId} 
                        className={`hover:bg-orange-50/30 transition-colors ${entry.userId === 'u1' ? 'bg-orange-50/50' : ''}`}
                      >
                        <td className="px-6 py-4">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                            entry.rank === 1 ? 'bg-yellow-100 text-yellow-700' :
                            entry.rank === 2 ? 'bg-slate-200 text-slate-700' :
                            entry.rank === 3 ? 'bg-amber-100 text-amber-800' :
                            'text-slate-500'
                          }`}>
                            {entry.rank}
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <img src={entry.avatarUrl} alt={entry.name} className="w-10 h-10 rounded-full border border-slate-200" />
                            <div>
                              <div className="font-bold text-slate-800 flex items-center gap-2">
                                {entry.name}
                                {entry.userId === 'u1' && <span className="text-xs bg-slate-200 text-slate-600 px-1.5 rounded">You</span>}
                              </div>
                              <div className="text-xs text-slate-500">{entry.location}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex justify-center -space-x-2">
                            {entry.topBadge && (
                               <div className="w-8 h-8 bg-white rounded-full border border-slate-200 flex items-center justify-center text-amber-500 z-10" title="Top Badge">
                                  <DynamicIcon name={entry.topBadge} className="w-4 h-4" />
                               </div>
                            )}
                            <div className="w-8 h-8 bg-slate-100 rounded-full border border-white flex items-center justify-center text-xs text-slate-500">
                               +3
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-right font-medium text-slate-600">
                          {entry.hours}
                        </td>
                        <td className="px-6 py-4 text-right font-bold text-orange-600">
                          {entry.points.toLocaleString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            
            {filteredLeaderboard.length === 0 && !isLoading && (
               <div className="p-8 text-center text-slate-500">
                  No volunteers found matching your search.
               </div>
            )}
            
            <div className="p-4 border-t border-slate-100 bg-slate-50 flex justify-center">
               <button className="text-sm font-medium text-slate-600 hover:text-orange-600">Load More</button>
            </div>
          </div>
        </div>

        {/* Right Column: Badges & Rewards */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Badge Gallery */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
            <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
              <Medal className="text-purple-500" /> My Badges
            </h3>
            <div className="space-y-4">
              {badges.map(badge => (
                <div key={badge.id} className="border border-slate-100 rounded-xl p-3 flex gap-3 hover:shadow-md transition-shadow">
                  <div className={`w-12 h-12 shrink-0 rounded-full flex items-center justify-center ${
                    badge.achieved ? 'bg-amber-100 text-amber-600' : 'bg-slate-100 text-slate-400 grayscale'
                  }`}>
                    <DynamicIcon name={badge.icon} className="w-6 h-6" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start mb-1">
                      <h4 className={`font-bold text-sm truncate ${badge.achieved ? 'text-slate-800' : 'text-slate-500'}`}>
                        {badge.name}
                      </h4>
                      {badge.achieved && <Check size={14} className="text-green-500 mt-1" />}
                    </div>
                    <p className="text-xs text-slate-500 mb-2 truncate">{badge.criteria}</p>
                    
                    {/* Progress Bar */}
                    <div className="w-full bg-slate-100 rounded-full h-1.5 mb-1">
                      <div 
                        className={`h-1.5 rounded-full ${badge.achieved ? 'bg-green-500' : 'bg-orange-500'}`} 
                        style={{ width: `${Math.min(100, (badge.current / badge.target) * 100)}%` }}
                      ></div>
                    </div>
                    <div className="flex justify-between text-[10px] text-slate-400 font-medium">
                      <span>{badge.current} / {badge.target}</span>
                      <span>{Math.floor((badge.current / badge.target) * 100)}%</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Featured Reward Teaser */}
          <div className="bg-gradient-to-br from-indigo-900 to-purple-900 rounded-2xl p-6 text-white text-center">
             <Gift className="mx-auto text-pink-400 mb-3" size={32} />
             <h3 className="font-bold text-lg mb-2">Redeem Points</h3>
             <p className="text-indigo-200 text-sm mb-4">You have {userPoints.toLocaleString()} points available to redeem for exclusive rewards.</p>
             <button 
                onClick={() => setRedeemModalOpen(true)}
                className="w-full py-2 bg-white text-indigo-900 rounded-lg font-bold hover:bg-indigo-50 transition-colors"
             >
                View Rewards Catalog
             </button>
          </div>
        </div>
      </div>

      {/* Redeem Modal */}
      {redeemModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-slate-50 rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden animate-scale-in">
            <div className="p-6 bg-white border-b border-slate-200 flex justify-between items-center shrink-0">
               <div>
                  <h2 className="text-xl font-bold text-slate-900">Rewards Catalog</h2>
                  <p className="text-slate-500 text-sm">Redeem your hard-earned Karma Points.</p>
               </div>
               <div className="flex items-center gap-4">
                  <div className="bg-orange-50 text-orange-700 px-3 py-1 rounded-lg font-bold text-sm">
                     {userPoints.toLocaleString()} PTS
                  </div>
                  <button onClick={() => setRedeemModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                     <X size={24} />
                  </button>
               </div>
            </div>
            
            <div className="flex-1 overflow-y-auto p-6">
               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {rewards.map(reward => (
                     <div key={reward.id} className="bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-lg transition-all flex flex-col group">
                        <div className="h-40 overflow-hidden relative">
                           <img src={reward.imageUrl} alt={reward.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                           <span className="absolute top-2 right-2 bg-black/60 backdrop-blur text-white text-xs font-bold px-2 py-1 rounded">
                              {reward.category}
                           </span>
                        </div>
                        <div className="p-4 flex-1 flex flex-col">
                           <h3 className="font-bold text-slate-800 mb-1">{reward.title}</h3>
                           <p className="text-slate-500 text-sm mb-4 flex-1">{reward.description}</p>
                           
                           <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-50">
                              <span className="font-bold text-orange-600">{reward.pointsCost} PTS</span>
                              <button 
                                 onClick={() => handleRedeem(reward)}
                                 disabled={userPoints < reward.pointsCost}
                                 className={`px-4 py-2 rounded-lg text-sm font-bold transition-colors ${
                                    userPoints >= reward.pointsCost 
                                    ? 'bg-slate-900 text-white hover:bg-slate-800' 
                                    : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                                 }`}
                              >
                                 {userPoints >= reward.pointsCost ? 'Redeem' : 'Need Points'}
                              </button>
                           </div>
                        </div>
                     </div>
                  ))}
               </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
