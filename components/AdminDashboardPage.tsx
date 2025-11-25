
import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, Users, Shield, Settings, AlertTriangle, 
  Search, CheckCircle, XCircle, BarChart3, TrendingUp, Save,
  Lock, Activity, MoreHorizontal, UserCheck
} from 'lucide-react';
import { AdminStats, UserManagementItem, RoleRequest, AbuseReport, SystemConfig, UserRole } from '../types';
import { ADMIN_STATS_MOCK, USER_MANAGEMENT_MOCK, ROLE_REQUESTS_MOCK, ABUSE_REPORTS_MOCK, SYSTEM_CONFIG_MOCK } from '../mocks/adminDashboardData';
import { ROLE_LABELS } from '../constants';

export const AdminDashboardPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'users' | 'approvals' | 'moderation' | 'settings'>('overview');
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [users, setUsers] = useState<UserManagementItem[]>([]);
  const [requests, setRequests] = useState<RoleRequest[]>([]);
  const [reports, setReports] = useState<AbuseReport[]>([]);
  const [config, setConfig] = useState<SystemConfig | null>(null);
  
  // User Search
  const [userSearch, setUserSearch] = useState('');

  useEffect(() => {
    // Simulate API fetch
    setTimeout(() => {
      setStats(ADMIN_STATS_MOCK);
      setUsers(USER_MANAGEMENT_MOCK);
      setRequests(ROLE_REQUESTS_MOCK);
      setReports(ABUSE_REPORTS_MOCK);
      setConfig(SYSTEM_CONFIG_MOCK);
    }, 600);
  }, []);

  const handleRoleAction = (id: string, action: 'Approved' | 'Rejected') => {
    setRequests(prev => prev.filter(r => r.id !== id));
    alert(`Request ${action}`);
  };

  const handleUserStatus = (id: string) => {
    setUsers(prev => prev.map(u => u.id === id ? { ...u, status: u.status === 'Active' ? 'Suspended' : 'Active' } : u));
  };

  if (!stats || !config) return <div className="p-8 text-center text-slate-500">Loading Admin Dashboard...</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in pb-24">
      
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Global Admin</h1>
          <p className="text-slate-500">System overview, user management, and security controls.</p>
        </div>
        <div className="flex items-center gap-2 text-xs font-bold text-slate-500 bg-slate-100 px-3 py-1.5 rounded-lg border border-slate-200">
           <Lock size={12} /> Secure Admin Area
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 mb-8 overflow-hidden">
        <div className="border-b border-slate-100 flex overflow-x-auto">
           {[
              { id: 'overview', label: 'Overview', icon: LayoutDashboard },
              { id: 'users', label: 'User Management', icon: Users },
              { id: 'approvals', label: 'Role Approvals', icon: UserCheck },
              { id: 'moderation', label: 'Moderation', icon: Shield },
              { id: 'settings', label: 'System Settings', icon: Settings },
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
                 {tab.id === 'approvals' && requests.length > 0 && (
                    <span className="bg-red-500 text-white text-[10px] px-1.5 py-0.5 rounded-full">{requests.length}</span>
                 )}
                 {tab.id === 'moderation' && reports.length > 0 && (
                    <span className="bg-red-500 text-white text-[10px] px-1.5 py-0.5 rounded-full">{reports.length}</span>
                 )}
              </button>
           ))}
        </div>

        <div className="p-6 bg-slate-50 min-h-[500px]">
           
           {/* OVERVIEW */}
           {activeTab === 'overview' && (
              <div className="space-y-8 animate-fade-in">
                 <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                       <div className="flex items-center justify-between mb-2">
                          <div className="p-2 bg-blue-50 text-blue-600 rounded-lg"><Users size={20}/></div>
                          <span className="text-xs font-bold text-green-600 flex items-center gap-1"><TrendingUp size={12}/> +12%</span>
                       </div>
                       <div className="text-2xl font-bold text-slate-800">{stats.totalVolunteers.toLocaleString()}</div>
                       <div className="text-xs text-slate-500 font-bold uppercase tracking-wider">Total Volunteers</div>
                    </div>
                    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                       <div className="flex items-center justify-between mb-2">
                          <div className="p-2 bg-green-50 text-green-600 rounded-lg"><Activity size={20}/></div>
                          <span className="text-xs font-bold text-green-600 flex items-center gap-1"><TrendingUp size={12}/> +5%</span>
                       </div>
                       <div className="text-2xl font-bold text-slate-800">{stats.totalHoursLogged.toLocaleString()}</div>
                       <div className="text-xs text-slate-500 font-bold uppercase tracking-wider">Hours Logged</div>
                    </div>
                    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                       <div className="flex items-center justify-between mb-2">
                          <div className="p-2 bg-purple-50 text-purple-600 rounded-lg"><BarChart3 size={20}/></div>
                       </div>
                       <div className="text-2xl font-bold text-slate-800">{stats.activeEvents}</div>
                       <div className="text-xs text-slate-500 font-bold uppercase tracking-wider">Active Events</div>
                    </div>
                    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                       <div className="flex items-center justify-between mb-2">
                          <div className="p-2 bg-orange-50 text-orange-600 rounded-lg"><Shield size={20}/></div>
                       </div>
                       <div className="text-2xl font-bold text-slate-800">₹{(stats.donationsReceived/100000).toFixed(1)}L</div>
                       <div className="text-xs text-slate-500 font-bold uppercase tracking-wider">Donations</div>
                    </div>
                 </div>

                 {/* Charts Area */}
                 <div className="grid lg:grid-cols-2 gap-8">
                    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                       <h3 className="font-bold text-slate-800 mb-6">Volunteer Growth (30 Days)</h3>
                       <div className="h-48 flex items-end justify-between gap-2 px-2">
                          {stats.volunteersTrend.map((v, i) => (
                             <div key={i} className="w-full bg-blue-100 rounded-t-sm hover:bg-blue-200 transition-colors relative group" style={{ height: `${(v/400)*100}%` }}>
                                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-slate-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">{v}</div>
                             </div>
                          ))}
                       </div>
                       <div className="flex justify-between mt-4 text-xs text-slate-400">
                          <span>Day 1</span>
                          <span>Day 15</span>
                          <span>Day 30</span>
                       </div>
                    </div>

                    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                       <h3 className="font-bold text-slate-800 mb-6">Hours Logged (Trend)</h3>
                       <div className="h-48 flex items-end justify-between gap-2 px-2">
                          {stats.hoursTrend.map((h, i) => (
                             <div key={i} className="w-full bg-orange-100 rounded-t-sm hover:bg-orange-200 transition-colors relative group" style={{ height: `${(h/500)*100}%` }}>
                                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-slate-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">{h}</div>
                             </div>
                          ))}
                       </div>
                       <div className="flex justify-between mt-4 text-xs text-slate-400">
                          <span>Week 1</span>
                          <span>Week 4</span>
                          <span>Week 8</span>
                       </div>
                    </div>
                 </div>
              </div>
           )}

           {/* USERS */}
           {activeTab === 'users' && (
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm flex flex-col h-full overflow-hidden animate-fade-in">
                 <div className="p-4 border-b border-slate-100 flex gap-4 bg-white">
                    <div className="relative flex-1">
                       <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                       <input 
                          type="text" 
                          placeholder="Search users by name or email..." 
                          value={userSearch}
                          onChange={e => setUserSearch(e.target.value)}
                          className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-orange-500/20"
                       />
                    </div>
                    <button className="px-4 py-2 bg-slate-100 text-slate-600 rounded-lg text-sm font-bold hover:bg-slate-200">Export CSV</button>
                 </div>
                 <div className="overflow-x-auto">
                    <table className="w-full text-left">
                       <thead className="bg-slate-50 text-slate-500 text-xs uppercase font-semibold">
                          <tr>
                             <th className="px-6 py-4">User</th>
                             <th className="px-6 py-4">Role</th>
                             <th className="px-6 py-4">Status</th>
                             <th className="px-6 py-4">Joined</th>
                             <th className="px-6 py-4 text-right">Actions</th>
                          </tr>
                       </thead>
                       <tbody className="divide-y divide-slate-100">
                          {users
                             .filter(u => u.name.toLowerCase().includes(userSearch.toLowerCase()) || u.email.toLowerCase().includes(userSearch.toLowerCase()))
                             .map(user => (
                             <tr key={user.id} className="hover:bg-slate-50 transition-colors">
                                <td className="px-6 py-4">
                                   <div className="font-bold text-slate-800 text-sm">{user.name}</div>
                                   <div className="text-xs text-slate-500">{user.email}</div>
                                </td>
                                <td className="px-6 py-4">
                                   <select 
                                      value={user.role}
                                      onChange={() => {}} // In real app, would call API
                                      className="text-xs bg-slate-100 border border-slate-200 rounded px-2 py-1 outline-none focus:border-orange-500"
                                   >
                                      {Object.entries(ROLE_LABELS).map(([role, label]) => (
                                         <option key={role} value={role}>{label}</option>
                                      ))}
                                   </select>
                                </td>
                                <td className="px-6 py-4">
                                   <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                                      user.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                                   }`}>
                                      {user.status}
                                   </span>
                                </td>
                                <td className="px-6 py-4 text-sm text-slate-600">{user.joinedDate}</td>
                                <td className="px-6 py-4 text-right">
                                   <div className="flex justify-end gap-2">
                                      <button 
                                         onClick={() => handleUserStatus(user.id)}
                                         className={`p-1.5 rounded-lg transition-colors ${user.status === 'Active' ? 'bg-red-50 text-red-600 hover:bg-red-100' : 'bg-green-50 text-green-600 hover:bg-green-100'}`}
                                         title={user.status === 'Active' ? 'Suspend User' : 'Activate User'}
                                      >
                                         {user.status === 'Active' ? <XCircle size={16} /> : <CheckCircle size={16} />}
                                      </button>
                                      <button className="p-1.5 bg-slate-100 text-slate-600 rounded-lg hover:bg-slate-200"><MoreHorizontal size={16} /></button>
                                   </div>
                                </td>
                             </tr>
                          ))}
                       </tbody>
                    </table>
                 </div>
              </div>
           )}

           {/* APPROVALS */}
           {activeTab === 'approvals' && (
              <div className="space-y-4 animate-fade-in">
                 {requests.length === 0 ? (
                    <div className="bg-white p-12 rounded-xl border border-slate-200 text-center">
                       <CheckCircle size={48} className="mx-auto text-green-500 mb-4" />
                       <h3 className="font-bold text-slate-800 text-lg">All Caught Up!</h3>
                       <p className="text-slate-500">No pending role requests.</p>
                    </div>
                 ) : (
                    requests.map(req => (
                       <div key={req.id} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col md:flex-row gap-6">
                          <div className="flex-1">
                             <div className="flex items-center gap-3 mb-2">
                                <h3 className="font-bold text-lg text-slate-900">{req.userName}</h3>
                                <div className="flex items-center gap-2 text-xs font-medium bg-slate-100 px-2 py-1 rounded">
                                   <span>{ROLE_LABELS[req.currentRole]}</span>
                                   <span>→</span>
                                   <span className="text-orange-600 font-bold">{ROLE_LABELS[req.requestedRole]}</span>
                                </div>
                             </div>
                             <p className="text-slate-600 bg-slate-50 p-3 rounded-lg text-sm italic border border-slate-100">"{req.reason}"</p>
                             <div className="text-xs text-slate-400 mt-2">Requested on {req.date}</div>
                          </div>
                          <div className="flex items-center gap-3">
                             <button 
                                onClick={() => handleRoleAction(req.id, 'Rejected')}
                                className="px-4 py-2 border border-red-200 text-red-600 rounded-lg text-sm font-bold hover:bg-red-50 transition-colors"
                             >
                                Reject
                             </button>
                             <button 
                                onClick={() => handleRoleAction(req.id, 'Approved')}
                                className="px-4 py-2 bg-green-600 text-white rounded-lg text-sm font-bold hover:bg-green-700 transition-colors shadow-sm"
                             >
                                Approve
                             </button>
                          </div>
                       </div>
                    ))
                 )}
              </div>
           )}

           {/* MODERATION */}
           {activeTab === 'moderation' && (
              <div className="space-y-4 animate-fade-in">
                 {reports.map(report => (
                    <div key={report.id} className="bg-white p-6 rounded-xl border border-red-100 shadow-sm">
                       <div className="flex items-start justify-between mb-4">
                          <div>
                             <h3 className="font-bold text-red-600 flex items-center gap-2">
                                <AlertTriangle size={18} /> Abuse Report
                             </h3>
                             <p className="text-sm text-slate-600 mt-1">
                                Reported User: <span className="font-bold">{report.reportedUserName}</span>
                             </p>
                          </div>
                          <span className="bg-red-100 text-red-700 text-xs font-bold px-2 py-1 rounded">Pending</span>
                       </div>
                       <div className="bg-slate-50 p-4 rounded-lg text-sm text-slate-700 mb-4 border border-slate-100">
                          <span className="font-bold text-slate-500 text-xs uppercase block mb-1">Reason</span>
                          {report.reason}
                       </div>
                       <div className="flex gap-3 justify-end">
                          <button className="px-4 py-2 text-slate-600 text-sm font-bold hover:bg-slate-100 rounded-lg">Dismiss</button>
                          <button className="px-4 py-2 bg-red-600 text-white text-sm font-bold hover:bg-red-700 rounded-lg">Suspend User</button>
                       </div>
                    </div>
                 ))}
                 {reports.length === 0 && (
                    <div className="text-center p-12 text-slate-500">No active reports.</div>
                 )}
              </div>
           )}

           {/* SETTINGS */}
           {activeTab === 'settings' && (
              <div className="max-w-2xl mx-auto space-y-6 animate-fade-in">
                 <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                    <h3 className="font-bold text-lg text-slate-800 mb-4 flex items-center gap-2">
                       <Activity size={20} className="text-slate-400" /> System Status
                    </h3>
                    <div className="flex items-center justify-between py-4 border-b border-slate-100">
                       <div>
                          <div className="font-medium text-slate-800">Maintenance Mode</div>
                          <div className="text-xs text-slate-500">Disable access for all non-admin users</div>
                       </div>
                       <label className="relative inline-flex items-center cursor-pointer">
                          <input type="checkbox" checked={config.maintenanceMode} onChange={() => {}} className="sr-only peer" />
                          <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-orange-600"></div>
                       </label>
                    </div>
                    <div className="flex items-center justify-between py-4">
                       <div>
                          <div className="font-medium text-slate-800">Beta Features</div>
                          <div className="text-xs text-slate-500">Enable experimental AI matching</div>
                       </div>
                       <label className="relative inline-flex items-center cursor-pointer">
                          <input type="checkbox" checked={config.betaFeatures} onChange={() => {}} className="sr-only peer" />
                          <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-orange-600"></div>
                       </label>
                    </div>
                 </div>

                 <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                    <h3 className="font-bold text-lg text-slate-800 mb-4">AI Configuration</h3>
                    <div className="space-y-3">
                       <label className="block text-sm font-medium text-slate-700">Seva Guide System Prompt</label>
                       <textarea 
                          rows={4}
                          className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-orange-500/20 outline-none"
                          defaultValue={config.aiPromptTemplate}
                       />
                       <div className="flex justify-end">
                          <button className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-lg text-sm font-bold hover:bg-slate-800">
                             <Save size={16} /> Save Config
                          </button>
                       </div>
                    </div>
                 </div>
              </div>
           )}

        </div>
      </div>
    </div>
  );
};
