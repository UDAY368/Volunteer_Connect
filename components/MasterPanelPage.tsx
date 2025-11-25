
import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, UserPlus, Star, Megaphone, Plus, 
  Search, Calendar, Clock, CheckCircle, Lock, Globe,
  Paperclip, Send, X, MoreHorizontal, Loader2, Award
} from 'lucide-react';
import { MasterStats, VolunteerRequest, Endorsement, TeamMember } from '../types';
import { MASTER_STATS_MOCK, MASTER_REQUESTS_MOCK, RECENT_ENDORSEMENTS_MOCK } from '../mocks/masterPanelData';
import { TEAM_MEMBERS_MOCK } from '../mocks/teamPageData'; // Reusing for user search

export const MasterPanelPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'requests' | 'endorse' | 'broadcast'>('overview');
  const [stats, setStats] = useState<MasterStats | null>(null);
  const [requests, setRequests] = useState<VolunteerRequest[]>([]);
  const [endorsements, setEndorsements] = useState<Endorsement[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Request Form State
  const [showRequestForm, setShowRequestForm] = useState(false);
  const [reqForm, setReqForm] = useState({
    programName: '',
    roles: '',
    skills: '',
    count: 5,
    hours: 10
  });

  // Endorsement State
  const [userSearch, setUserSearch] = useState('');
  const [selectedUser, setSelectedUser] = useState<TeamMember | null>(null);
  const [endorseRating, setEndorseRating] = useState(5);
  const [endorseNote, setEndorseNote] = useState('');
  const [endorsePublic, setEndorsePublic] = useState(true);

  // Broadcast State
  const [broadcastText, setBroadcastText] = useState('');
  const [broadcastPin, setBroadcastPin] = useState(false);

  useEffect(() => {
    // Simulate API calls
    setTimeout(() => {
      setStats(MASTER_STATS_MOCK);
      setRequests(MASTER_REQUESTS_MOCK);
      setEndorsements(RECENT_ENDORSEMENTS_MOCK);
      setIsLoading(false);
    }, 800);
  }, []);

  const handleCreateRequest = (e: React.FormEvent) => {
    e.preventDefault();
    const newReq: VolunteerRequest = {
      id: `req-${Date.now()}`,
      programName: reqForm.programName,
      description: 'New program request created via dashboard.',
      dates: { start: new Date().toISOString().split('T')[0], end: new Date().toISOString().split('T')[0] },
      rolesNeeded: reqForm.roles.split(',').map(s => s.trim()),
      skills: reqForm.skills.split(',').map(s => s.trim()),
      languages: ['English'],
      expectedHours: reqForm.hours,
      countRequired: reqForm.count,
      status: 'Active',
      createdAt: new Date().toISOString().split('T')[0]
    };
    setRequests([newReq, ...requests]);
    setShowRequestForm(false);
    alert("Request created successfully!");
  };

  const handleEndorse = () => {
    if (!selectedUser) return;
    const newEndorsement: Endorsement = {
      id: `end-${Date.now()}`,
      volunteerId: selectedUser.id,
      volunteerName: selectedUser.name,
      volunteerAvatar: selectedUser.avatarUrl,
      rating: endorseRating,
      note: endorseNote,
      isPublic: endorsePublic,
      date: new Date().toISOString().split('T')[0]
    };
    setEndorsements([newEndorsement, ...endorsements]);
    setSelectedUser(null);
    setEndorseNote('');
    alert("Endorsement submitted successfully.");
  };

  const handleBroadcast = () => {
    alert(`Broadcast sent to all volunteers! (Pin: ${broadcastPin})`);
    setBroadcastText('');
  };

  if (isLoading) return <div className="h-screen flex items-center justify-center"><Loader2 className="animate-spin text-orange-600" size={32} /></div>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in min-h-screen pb-24">
      
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Master's Panel</h1>
        <p className="text-slate-500">Manage your programs, request seva support, and mentor volunteers.</p>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 mb-8 overflow-hidden">
        <div className="border-b border-slate-100 flex overflow-x-auto">
          {[
            { id: 'overview', label: 'Dashboard', icon: LayoutDashboard },
            { id: 'requests', label: 'Request Volunteers', icon: UserPlus },
            { id: 'endorse', label: 'Endorsements', icon: Star },
            { id: 'broadcast', label: 'Broadcasts', icon: Megaphone },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-6 py-4 font-medium text-sm transition-colors whitespace-nowrap ${
                activeTab === tab.id 
                  ? 'bg-orange-50 text-orange-700 border-b-2 border-orange-500' 
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900 border-b-2 border-transparent'
              }`}
            >
              <tab.icon size={18} />
              {tab.label}
            </button>
          ))}
        </div>

        <div className="p-6 bg-slate-50 min-h-[400px]">
          
          {/* OVERVIEW TAB */}
          {activeTab === 'overview' && stats && (
            <div className="space-y-8 animate-fade-in">
              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200">
                  <div className="text-slate-500 text-xs font-bold uppercase mb-2">Active Requests</div>
                  <div className="text-3xl font-bold text-slate-800">{stats.activeRequests}</div>
                </div>
                <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200">
                  <div className="text-slate-500 text-xs font-bold uppercase mb-2">Pending Approvals</div>
                  <div className="text-3xl font-bold text-orange-600">{stats.pendingApprovals}</div>
                </div>
                <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200">
                  <div className="text-slate-500 text-xs font-bold uppercase mb-2">Endorsements</div>
                  <div className="text-3xl font-bold text-purple-600">{stats.recentEndorsements}</div>
                </div>
                <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200">
                  <div className="text-slate-500 text-xs font-bold uppercase mb-2">Lives Touched</div>
                  <div className="text-3xl font-bold text-green-600">{stats.totalVolunteersInfluenced}</div>
                </div>
              </div>

              {/* Recent Activity */}
              <div className="grid lg:grid-cols-2 gap-8">
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                  <h3 className="font-bold text-slate-800 mb-4 flex items-center justify-between">
                     Recent Requests
                     <button onClick={() => setActiveTab('requests')} className="text-xs text-orange-600 hover:underline">View All</button>
                  </h3>
                  <div className="space-y-4">
                     {requests.slice(0, 3).map(req => (
                        <div key={req.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-100">
                           <div>
                              <div className="font-bold text-sm text-slate-800">{req.programName}</div>
                              <div className="text-xs text-slate-500">{req.rolesNeeded.join(', ')}</div>
                           </div>
                           <span className={`px-2 py-1 rounded text-xs font-bold ${req.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-slate-200 text-slate-600'}`}>
                              {req.status}
                           </span>
                        </div>
                     ))}
                  </div>
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                  <h3 className="font-bold text-slate-800 mb-4">Pending Approvals</h3>
                  <div className="space-y-3">
                     {[1,2,3].map(i => (
                        <div key={i} className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
                           <div className="w-8 h-8 rounded-full bg-slate-200"></div>
                           <div className="flex-1">
                              <div className="text-sm font-bold text-slate-800">Volunteer Application #{i}</div>
                              <div className="text-xs text-slate-500">Applied for "Silence Retreat"</div>
                           </div>
                           <div className="flex gap-2">
                              <button className="p-1 bg-green-100 text-green-600 rounded hover:bg-green-200"><CheckCircle size={14} /></button>
                              <button className="p-1 bg-red-100 text-red-600 rounded hover:bg-red-200"><X size={14} /></button>
                           </div>
                        </div>
                     ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* REQUESTS TAB */}
          {activeTab === 'requests' && (
            <div className="animate-fade-in">
              <div className="flex justify-between items-center mb-6">
                 <h2 className="text-xl font-bold text-slate-800">Your Volunteer Requests</h2>
                 <button 
                   onClick={() => setShowRequestForm(true)}
                   className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-lg font-bold hover:bg-slate-800 transition-colors"
                 >
                    <Plus size={18} /> New Request
                 </button>
              </div>

              {showRequestForm ? (
                 <div className="bg-white p-6 rounded-xl border border-slate-200 max-w-2xl mx-auto">
                    <h3 className="font-bold text-lg mb-4">Create New Opportunity</h3>
                    <form onSubmit={handleCreateRequest} className="space-y-4">
                       <div>
                          <label className="block text-sm font-medium text-slate-700 mb-1">Program Name</label>
                          <input 
                             required
                             value={reqForm.programName}
                             onChange={e => setReqForm({...reqForm, programName: e.target.value})}
                             className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm"
                          />
                       </div>
                       <div className="grid grid-cols-2 gap-4">
                          <div>
                             <label className="block text-sm font-medium text-slate-700 mb-1">Volunteers Needed</label>
                             <input 
                                type="number"
                                required
                                value={reqForm.count}
                                onChange={e => setReqForm({...reqForm, count: parseInt(e.target.value)})}
                                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm"
                             />
                          </div>
                          <div>
                             <label className="block text-sm font-medium text-slate-700 mb-1">Exp. Hours</label>
                             <input 
                                type="number"
                                required
                                value={reqForm.hours}
                                onChange={e => setReqForm({...reqForm, hours: parseInt(e.target.value)})}
                                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm"
                             />
                          </div>
                       </div>
                       <div>
                          <label className="block text-sm font-medium text-slate-700 mb-1">Roles (comma separated)</label>
                          <input 
                             placeholder="e.g. Kitchen, Usher, Registration"
                             value={reqForm.roles}
                             onChange={e => setReqForm({...reqForm, roles: e.target.value})}
                             className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm"
                          />
                       </div>
                       <div>
                          <label className="block text-sm font-medium text-slate-700 mb-1">Skills Required</label>
                          <input 
                             placeholder="e.g. Cooking, English, Excel"
                             value={reqForm.skills}
                             onChange={e => setReqForm({...reqForm, skills: e.target.value})}
                             className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm"
                          />
                       </div>
                       <div className="flex gap-3 pt-2">
                          <button type="button" onClick={() => setShowRequestForm(false)} className="flex-1 py-2 bg-slate-100 rounded-lg text-sm font-bold text-slate-600">Cancel</button>
                          <button type="submit" className="flex-1 py-2 bg-orange-600 rounded-lg text-sm font-bold text-white">Create Request</button>
                       </div>
                    </form>
                 </div>
              ) : (
                 <div className="grid gap-4">
                    {requests.map(req => (
                       <div key={req.id} className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col md:flex-row justify-between gap-4">
                          <div className="flex-1">
                             <div className="flex items-center gap-3 mb-1">
                                <h3 className="font-bold text-lg text-slate-800">{req.programName}</h3>
                                <span className={`px-2 py-0.5 rounded text-xs font-bold ${req.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-slate-200 text-slate-500'}`}>{req.status}</span>
                             </div>
                             <p className="text-slate-600 text-sm mb-3">{req.description}</p>
                             <div className="flex flex-wrap gap-4 text-xs font-medium text-slate-500">
                                <span className="flex items-center gap-1"><Calendar size={14}/> {req.dates.start}</span>
                                <span className="flex items-center gap-1"><Clock size={14}/> {req.expectedHours} Hours</span>
                                <span className="flex items-center gap-1"><UserPlus size={14}/> Need {req.countRequired}</span>
                             </div>
                          </div>
                          <div className="flex md:flex-col gap-2 justify-center">
                             <button className="px-4 py-2 border border-slate-200 rounded-lg text-sm font-bold text-slate-600 hover:bg-slate-50">Edit</button>
                             <button className="px-4 py-2 bg-slate-100 rounded-lg text-sm font-bold text-slate-600 hover:bg-slate-200">View Applicants</button>
                          </div>
                       </div>
                    ))}
                 </div>
              )}
            </div>
          )}

          {/* ENDORSEMENTS TAB */}
          {activeTab === 'endorse' && (
            <div className="grid lg:grid-cols-2 gap-8 animate-fade-in">
              
              {/* Form Side */}
              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm h-fit">
                <h3 className="font-bold text-lg text-slate-800 mb-4 flex items-center gap-2">
                   <Award className="text-amber-500" /> Give Endorsement
                </h3>
                
                {!selectedUser ? (
                  <div className="space-y-4">
                     <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Search Volunteer</label>
                        <div className="relative">
                           <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                           <input 
                              type="text" 
                              value={userSearch}
                              onChange={e => setUserSearch(e.target.value)}
                              placeholder="Type name..." 
                              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-orange-500/20"
                           />
                        </div>
                     </div>
                     {userSearch && (
                        <div className="border border-slate-100 rounded-lg divide-y divide-slate-50 max-h-48 overflow-y-auto">
                           {TEAM_MEMBERS_MOCK.filter(m => m.name.toLowerCase().includes(userSearch.toLowerCase())).map(m => (
                              <div 
                                 key={m.id} 
                                 onClick={() => { setSelectedUser(m); setUserSearch(''); }}
                                 className="p-3 flex items-center gap-3 hover:bg-slate-50 cursor-pointer"
                              >
                                 <img src={m.avatarUrl} className="w-8 h-8 rounded-full" />
                                 <div className="text-sm font-bold text-slate-800">{m.name}</div>
                              </div>
                           ))}
                        </div>
                     )}
                  </div>
                ) : (
                  <div className="space-y-4 animate-scale-in">
                     <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg border border-slate-100">
                        <img src={selectedUser.avatarUrl} className="w-12 h-12 rounded-full" />
                        <div>
                           <div className="font-bold text-slate-800">{selectedUser.name}</div>
                           <button onClick={() => setSelectedUser(null)} className="text-xs text-red-500 hover:underline">Change</button>
                        </div>
                     </div>

                     <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Rating</label>
                        <div className="flex gap-2">
                           {[1,2,3,4,5].map(star => (
                              <button 
                                 key={star} 
                                 onClick={() => setEndorseRating(star)}
                                 className={`p-1 transition-transform hover:scale-110 ${star <= endorseRating ? 'text-amber-400 fill-amber-400' : 'text-slate-200'}`}
                              >
                                 <Star size={32} />
                              </button>
                           ))}
                        </div>
                     </div>

                     <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Note</label>
                        <textarea 
                           rows={3}
                           value={endorseNote}
                           onChange={e => setEndorseNote(e.target.value)}
                           placeholder="What makes them stand out?"
                           className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-orange-500/20 resize-none text-sm"
                        />
                     </div>

                     <div className="flex items-center gap-2">
                        <button 
                           onClick={() => setEndorsePublic(!endorsePublic)}
                           className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold border ${endorsePublic ? 'bg-green-50 border-green-200 text-green-700' : 'bg-slate-100 border-slate-200 text-slate-600'}`}
                        >
                           {endorsePublic ? <Globe size={14}/> : <Lock size={14}/>}
                           {endorsePublic ? 'Public Visible' : 'Private Note'}
                        </button>
                     </div>

                     <button onClick={handleEndorse} className="w-full py-3 bg-slate-900 text-white rounded-xl font-bold">Submit Endorsement</button>
                  </div>
                )}
              </div>

              {/* History Side */}
              <div className="space-y-4">
                 <h3 className="font-bold text-slate-800">Recent Endorsements</h3>
                 {endorsements.map(end => (
                    <div key={end.id} className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                       <div className="flex items-center gap-3 mb-3">
                          <img src={end.volunteerAvatar} className="w-10 h-10 rounded-full" />
                          <div>
                             <div className="font-bold text-slate-800 text-sm">{end.volunteerName}</div>
                             <div className="flex text-amber-400">
                                {[...Array(5)].map((_, i) => (
                                   <Star key={i} size={12} className={i < end.rating ? 'fill-current' : 'text-slate-200'} />
                                ))}
                             </div>
                          </div>
                          <span className="ml-auto text-xs text-slate-400">{end.date}</span>
                       </div>
                       <p className="text-sm text-slate-600 bg-slate-50 p-3 rounded-lg italic">"{end.note}"</p>
                       {!end.isPublic && (
                          <div className="mt-2 flex items-center gap-1 text-xs text-slate-400">
                             <Lock size={12} /> Private Note
                          </div>
                       )}
                    </div>
                 ))}
              </div>
            </div>
          )}

          {/* BROADCAST TAB */}
          {activeTab === 'broadcast' && (
             <div className="max-w-2xl mx-auto animate-fade-in">
                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                   <h3 className="font-bold text-lg text-slate-800 mb-2">Broadcast Message</h3>
                   <p className="text-slate-500 text-sm mb-6">Send an announcement to all volunteers following your programs.</p>

                   <div className="space-y-4">
                      <div className="bg-slate-50 border border-slate-200 rounded-xl overflow-hidden focus-within:ring-2 focus-within:ring-orange-500/20 transition-all">
                         <textarea 
                            rows={6}
                            value={broadcastText}
                            onChange={e => setBroadcastText(e.target.value)}
                            placeholder="Type your message here..."
                            className="w-full p-4 bg-transparent outline-none resize-none"
                         />
                         <div className="bg-white border-t border-slate-200 p-2 flex items-center justify-between">
                            <div className="flex gap-2">
                               <button className="p-2 text-slate-400 hover:bg-slate-100 rounded-lg hover:text-slate-600"><Paperclip size={18} /></button>
                               <button className="p-2 text-slate-400 hover:bg-slate-100 rounded-lg hover:text-slate-600"><Globe size={18} /></button>
                            </div>
                            <label className="flex items-center gap-2 cursor-pointer px-2">
                               <input 
                                  type="checkbox" 
                                  checked={broadcastPin}
                                  onChange={e => setBroadcastPin(e.target.checked)}
                                  className="rounded text-orange-600 focus:ring-orange-500" 
                               />
                               <span className="text-xs font-bold text-slate-600">Pin to Top</span>
                            </label>
                         </div>
                      </div>

                      <div className="flex justify-end">
                         <button 
                            onClick={handleBroadcast}
                            disabled={!broadcastText.trim()}
                            className="px-8 py-3 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                         >
                            <Send size={18} /> Send Broadcast
                         </button>
                      </div>
                   </div>
                </div>

                <div className="mt-8 text-center text-xs text-slate-400">
                   <p>Note: All broadcasts are logged for audit purposes.</p>
                </div>
             </div>
          )}

        </div>
      </div>
    </div>
  );
};
