
import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, Map, ClipboardList, DollarSign, Users, FileText, 
  Plus, Upload, Trash2, Edit2, CheckCircle, Circle, AlertCircle,
  MoreVertical, Download, ArrowRight, ArrowLeft, Calendar, BarChart3
} from 'lucide-react';
import { Event, EventDetail, LogisticsTask, BudgetItem, Vendor } from '../types';
import { EVENTS_LIST_MOCK, EVENT_DETAIL_MOCK } from '../mocks/eventsPageData';
import { LOGISTICS_TASKS_MOCK, BUDGET_MOCK, VENDORS_MOCK } from '../mocks/organizerData';

export const OrganizerDashboardPage: React.FC = () => {
  const [view, setView] = useState<'dashboard' | 'event-manager'>('dashboard');
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'zones' | 'logistics' | 'budget' | 'vendors' | 'files'>('logistics');
  
  // Data State
  const [events, setEvents] = useState<Event[]>([]);
  const [eventDetail, setEventDetail] = useState<EventDetail | null>(null);
  const [logistics, setLogistics] = useState<LogisticsTask[]>([]);
  const [budget, setBudget] = useState<BudgetItem[]>([]);
  const [vendors, setVendors] = useState<Vendor[]>([]);

  useEffect(() => {
    // Simulate fetching organizer's events
    setEvents(EVENTS_LIST_MOCK);
  }, []);

  const handleManageEvent = (id: string) => {
    setSelectedEventId(id);
    // Simulate fetching details for specific event
    setEventDetail(EVENT_DETAIL_MOCK);
    setLogistics(LOGISTICS_TASKS_MOCK);
    setBudget(BUDGET_MOCK);
    setVendors(VENDORS_MOCK);
    setView('event-manager');
  };

  const toggleTaskStatus = (id: string) => {
    setLogistics(prev => prev.map(t => 
      t.id === id 
        ? { ...t, status: t.status === 'Completed' ? 'Pending' : 'Completed' } 
        : t
    ));
  };

  const calculateTotalBudget = () => {
    const planned = budget.reduce((acc, curr) => acc + curr.planned, 0);
    const actual = budget.reduce((acc, curr) => acc + curr.actual, 0);
    return { planned, actual, variance: planned - actual };
  };

  if (view === 'dashboard') {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in pb-24">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 mb-2">Organizer Dashboard</h1>
            <p className="text-slate-500">Manage your events, track budgets, and coordinate logistics.</p>
          </div>
          <button className="bg-slate-900 text-white px-5 py-2.5 rounded-xl font-bold hover:bg-slate-800 transition-colors flex items-center gap-2 shadow-lg">
            <Plus size={20} /> Create Event
          </button>
        </div>

        {/* Global KPI Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
             <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
                <Calendar size={24} />
             </div>
             <div>
                <div className="text-2xl font-bold text-slate-900">{events.length}</div>
                <div className="text-sm text-slate-500 font-medium">Active Events</div>
             </div>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
             <div className="w-12 h-12 rounded-full bg-orange-50 flex items-center justify-center text-orange-600">
                <Users size={24} />
             </div>
             <div>
                <div className="text-2xl font-bold text-slate-900">
                   {events.reduce((acc, curr) => acc + curr.volunteersRegistered, 0)}
                </div>
                <div className="text-sm text-slate-500 font-medium">Total Volunteers</div>
             </div>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
             <div className="w-12 h-12 rounded-full bg-green-50 flex items-center justify-center text-green-600">
                <BarChart3 size={24} />
             </div>
             <div>
                <div className="text-2xl font-bold text-slate-900">92%</div>
                <div className="text-sm text-slate-500 font-medium">Avg. Completion Rate</div>
             </div>
          </div>
        </div>

        <h2 className="text-xl font-bold text-slate-800 mb-6">Your Events</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map(event => (
            <div key={event.id} className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-lg transition-all duration-300 group flex flex-col h-full">
              <div className="h-40 bg-slate-100 relative overflow-hidden">
                <img src={event.imageUrl} alt={event.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent"></div>
                <div className={`absolute top-3 right-3 px-2 py-1 rounded text-xs font-bold bg-white/95 shadow-sm ${event.status === 'Upcoming' ? 'text-blue-600' : 'text-slate-600'}`}>
                  {event.status}
                </div>
                <div className="absolute bottom-3 left-3 text-white">
                   <div className="text-xs font-bold opacity-90 uppercase tracking-wider">{event.category}</div>
                </div>
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <h3 className="font-bold text-lg text-slate-900 mb-1 leading-tight group-hover:text-orange-600 transition-colors line-clamp-1">{event.title}</h3>
                <p className="text-sm text-slate-500 mb-4 flex items-center gap-1">
                   <Map size={14} /> {event.city}
                </p>
                
                <div className="grid grid-cols-2 gap-3 mb-6 mt-auto">
                  <div className="bg-slate-50 p-2.5 rounded-xl text-center border border-slate-100">
                    <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider mb-1">Volunteers</div>
                    <div className="font-bold text-slate-800 text-sm">
                       <span className="text-orange-600">{event.volunteersRegistered}</span>
                       <span className="text-slate-300">/</span>
                       <span>{event.volunteersNeeded}</span>
                    </div>
                  </div>
                  <div className="bg-slate-50 p-2.5 rounded-xl text-center border border-slate-100">
                    <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider mb-1">Countdown</div>
                    <div className="font-bold text-slate-800 text-sm">
                      {Math.max(0, Math.ceil((new Date(event.startDate).getTime() - new Date().getTime()) / (1000 * 3600 * 24)))} Days
                    </div>
                  </div>
                </div>

                <button 
                  onClick={() => handleManageEvent(event.id)}
                  className="w-full py-3 bg-slate-900 text-white rounded-xl font-bold text-sm hover:bg-slate-800 flex items-center justify-center gap-2 transition-colors"
                >
                   Manage Event <ArrowRight size={16} />
                </button>
              </div>
            </div>
          ))}
          
          {/* Create New Card */}
          <button className="border-2 border-dashed border-slate-300 rounded-2xl flex flex-col items-center justify-center text-slate-400 hover:text-orange-600 hover:border-orange-300 hover:bg-orange-50/10 transition-all min-h-[350px] group">
             <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4 group-hover:bg-orange-100 transition-colors">
                <Plus size={32} />
             </div>
             <span className="font-bold text-lg">Create New Event</span>
             <span className="text-sm text-slate-400 mt-2">Set up details, zones & teams</span>
          </button>
        </div>
      </div>
    );
  }

  // EVENT MANAGER VIEW
  if (!eventDetail) return null;

  const totals = calculateTotalBudget();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in pb-24">
      {/* Header */}
      <button 
        onClick={() => setView('dashboard')}
        className="flex items-center gap-2 text-slate-500 hover:text-slate-800 mb-6 font-medium transition-colors"
      >
        <ArrowLeft size={18} /> Back to Dashboard
      </button>

      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm mb-8">
         <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
            <div>
               <div className="flex items-center gap-3 mb-2">
                  <h1 className="text-3xl font-bold text-slate-900">{eventDetail.title}</h1>
                  <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">{eventDetail.status}</span>
               </div>
               <div className="flex flex-wrap items-center gap-4 text-slate-500 text-sm">
                  <span className="flex items-center gap-1"><Map size={16} /> {eventDetail.location}</span>
                  <span className="flex items-center gap-1"><Calendar size={16} /> {new Date(eventDetail.startDate).toDateString()}</span>
               </div>
            </div>
            <div className="flex gap-3 w-full lg:w-auto">
               <button className="flex-1 lg:flex-none px-5 py-2.5 bg-white border border-slate-200 rounded-xl text-slate-700 font-bold text-sm shadow-sm hover:bg-slate-50 transition-colors">View Public Page</button>
               <button className="flex-1 lg:flex-none px-5 py-2.5 bg-orange-600 text-white rounded-xl font-bold text-sm shadow-sm hover:bg-orange-700 transition-colors">Publish Changes</button>
            </div>
         </div>
      </div>

      {/* Tabs */}
      <div className="flex overflow-x-auto border-b border-slate-200 mb-8 bg-white rounded-xl shadow-sm px-2">
        {[
          { id: 'logistics', label: 'Logistics', icon: ClipboardList },
          { id: 'budget', label: 'Budget', icon: DollarSign },
          { id: 'zones', label: 'Zones & Tasks', icon: Map },
          { id: 'vendors', label: 'Vendors', icon: Users },
          { id: 'files', label: 'Files', icon: FileText },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex items-center gap-2 px-6 py-4 font-bold text-sm transition-all whitespace-nowrap border-b-2 ${
              activeTab === tab.id 
                ? 'border-orange-500 text-orange-600 bg-orange-50/50' 
                : 'border-transparent text-slate-500 hover:text-slate-800 hover:bg-slate-50'
            }`}
          >
            <tab.icon size={18} />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="min-h-[500px]">
        
        {/* LOGISTICS */}
        {activeTab === 'logistics' && (
          <div className="grid lg:grid-cols-3 gap-8 animate-fade-in">
            <div className="lg:col-span-2 space-y-4">
              <div className="flex justify-between items-center mb-2">
                 <h3 className="font-bold text-lg text-slate-800">Checklist</h3>
                 <button className="text-sm text-orange-600 font-bold hover:underline bg-orange-50 px-3 py-1.5 rounded-lg transition-colors hover:bg-orange-100">+ Add Item</button>
              </div>
              
              {logistics.map(task => (
                <div key={task.id} className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4 hover:shadow-md transition-all group">
                   <button 
                     onClick={() => toggleTaskStatus(task.id)}
                     className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
                       task.status === 'Completed' ? 'bg-green-500 border-green-500 text-white' : 'border-slate-300 text-transparent hover:border-orange-500'
                     }`}
                   >
                     <CheckCircle size={14} fill="currentColor" />
                   </button>
                   <div className="flex-1">
                      <div className={`font-medium ${task.status === 'Completed' ? 'text-slate-400 line-through' : 'text-slate-800'}`}>{task.title}</div>
                      <div className="text-xs text-slate-500 flex items-center gap-2 mt-1">
                         <span className="bg-slate-100 px-2 py-0.5 rounded">Owner: {task.assignee}</span>
                         <span className={`${new Date(task.deadline) < new Date() && task.status !== 'Completed' ? 'text-red-500 font-bold' : ''}`}>Due: {task.deadline}</span>
                      </div>
                   </div>
                   <button className="text-slate-300 hover:text-slate-600 opacity-0 group-hover:opacity-100 transition-opacity p-2 hover:bg-slate-50 rounded-lg">
                      <MoreVertical size={18} />
                   </button>
                </div>
              ))}
            </div>

            <div className="space-y-6">
               <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                  <h3 className="font-bold text-slate-800 mb-6">Progress</h3>
                  <div className="flex items-center justify-center relative w-40 h-40 mx-auto mb-6">
                     <svg className="w-full h-full transform -rotate-90">
                        <circle cx="80" cy="80" r="70" stroke="currentColor" strokeWidth="12" fill="transparent" className="text-slate-100" />
                        <circle cx="80" cy="80" r="70" stroke="currentColor" strokeWidth="12" fill="transparent" strokeDasharray={440} strokeDashoffset={440 - (440 * (logistics.filter(l => l.status === 'Completed').length / logistics.length))} className="text-green-500 transition-all duration-1000 ease-out" />
                     </svg>
                     <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-3xl font-bold text-slate-800">
                           {Math.round((logistics.filter(l => l.status === 'Completed').length / logistics.length) * 100)}%
                        </span>
                     </div>
                  </div>
                  <div className="flex justify-between items-center text-sm border-t border-slate-100 pt-4">
                     <span className="text-slate-500">Completed</span>
                     <span className="font-bold text-slate-800">{logistics.filter(l => l.status === 'Completed').length}/{logistics.length} Tasks</span>
                  </div>
               </div>
            </div>
          </div>
        )}

        {/* BUDGET */}
        {activeTab === 'budget' && (
           <div className="animate-fade-in space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                 <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                    <div className="flex items-center gap-3 mb-2">
                       <div className="p-2 bg-blue-50 text-blue-600 rounded-lg"><DollarSign size={20}/></div>
                       <div className="text-sm font-medium text-slate-500">Total Planned</div>
                    </div>
                    <div className="text-2xl font-bold text-slate-800">₹{totals.planned.toLocaleString()}</div>
                 </div>
                 <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                    <div className="flex items-center gap-3 mb-2">
                       <div className="p-2 bg-purple-50 text-purple-600 rounded-lg"><DollarSign size={20}/></div>
                       <div className="text-sm font-medium text-slate-500">Total Actual</div>
                    </div>
                    <div className="text-2xl font-bold text-slate-800">₹{totals.actual.toLocaleString()}</div>
                 </div>
                 <div className={`bg-white p-6 rounded-2xl border shadow-sm ${totals.variance < 0 ? 'border-red-200 bg-red-50/50' : 'border-green-200 bg-green-50/50'}`}>
                    <div className="flex items-center gap-3 mb-2">
                       <div className={`p-2 rounded-lg ${totals.variance < 0 ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'}`}>
                          <BarChart3 size={20}/>
                       </div>
                       <div className="text-sm font-medium text-slate-500">Variance</div>
                    </div>
                    <div className={`text-2xl font-bold ${totals.variance < 0 ? 'text-red-700' : 'text-green-700'}`}>
                       {totals.variance > 0 ? '+' : ''}₹{totals.variance.toLocaleString()}
                    </div>
                 </div>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                 <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50">
                    <h3 className="font-bold text-lg text-slate-800">Budget Breakdown</h3>
                    <button className="text-sm text-white font-bold bg-slate-900 px-4 py-2 rounded-lg hover:bg-slate-800 transition-colors shadow-sm">+ Add Expense</button>
                 </div>
                 <div className="overflow-x-auto">
                    <table className="w-full text-left">
                       <thead className="bg-white text-slate-500 text-xs uppercase font-semibold border-b border-slate-100">
                          <tr>
                             <th className="px-6 py-4">Category</th>
                             <th className="px-6 py-4 text-right">Planned (₹)</th>
                             <th className="px-6 py-4 text-right">Actual (₹)</th>
                             <th className="px-6 py-4 w-48">Usage</th>
                             <th className="px-6 py-4 text-right">Action</th>
                          </tr>
                       </thead>
                       <tbody className="divide-y divide-slate-100">
                          {budget.map(item => (
                             <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                                <td className="px-6 py-4 font-bold text-slate-800">{item.category}</td>
                                <td className="px-6 py-4 text-right text-slate-600 font-medium">{item.planned.toLocaleString()}</td>
                                <td className="px-6 py-4 text-right text-slate-600 font-medium">{item.actual.toLocaleString()}</td>
                                <td className="px-6 py-4">
                                   <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                                      <div 
                                         className={`h-full ${item.actual > item.planned ? 'bg-red-500' : 'bg-green-500'}`} 
                                         style={{ width: `${Math.min(100, (item.actual / item.planned) * 100)}%` }}
                                      ></div>
                                   </div>
                                   <div className="text-[10px] text-slate-400 mt-1 text-right">{Math.round((item.actual / item.planned) * 100)}%</div>
                                </td>
                                <td className="px-6 py-4 text-right">
                                   <button className="p-2 text-slate-400 hover:text-orange-600 hover:bg-orange-50 rounded-lg transition-colors"><Edit2 size={16} /></button>
                                </td>
                             </tr>
                          ))}
                       </tbody>
                    </table>
                 </div>
              </div>
           </div>
        )}

        {/* ZONES */}
        {activeTab === 'zones' && (
           <div className="grid md:grid-cols-2 gap-6 animate-fade-in">
              {eventDetail.zones.map(zone => (
                 <div key={zone.id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all">
                    <div className="flex justify-between items-start mb-4">
                       <div>
                          <h3 className="font-bold text-lg text-slate-800">{zone.name}</h3>
                          <div className="flex items-center gap-2 mt-1">
                             <span className="w-2 h-2 rounded-full bg-green-500"></span>
                             <p className="text-xs text-slate-500 font-medium">Lead: {zone.leadName}</p>
                          </div>
                       </div>
                       <button className="text-slate-400 hover:text-slate-600 p-1 hover:bg-slate-50 rounded"><MoreVertical size={18} /></button>
                    </div>
                    <p className="text-sm text-slate-600 mb-6 line-clamp-2">{zone.description}</p>
                    
                    <div className="space-y-3">
                       <div className="flex justify-between text-xs font-bold text-slate-500">
                          <span>Volunteers Assigned</span>
                          <span>{zone.assignedVolunteers} / {zone.requiredVolunteers}</span>
                       </div>
                       <div className="w-full bg-slate-100 rounded-full h-2.5">
                          <div 
                             className={`h-2.5 rounded-full ${zone.assignedVolunteers >= zone.requiredVolunteers ? 'bg-green-500' : 'bg-orange-500'}`}
                             style={{ width: `${(zone.assignedVolunteers / zone.requiredVolunteers) * 100}%` }}
                          ></div>
                       </div>
                       <div className="flex gap-2 pt-3">
                          <button className="flex-1 py-2.5 bg-slate-50 hover:bg-slate-100 rounded-xl text-xs font-bold text-slate-700 transition-colors border border-slate-200">Assign Volunteers</button>
                          <button className="flex-1 py-2.5 bg-slate-50 hover:bg-slate-100 rounded-xl text-xs font-bold text-slate-700 transition-colors border border-slate-200">Edit Zone</button>
                       </div>
                    </div>
                 </div>
              ))}
              <button className="border-2 border-dashed border-slate-300 rounded-2xl flex flex-col items-center justify-center p-8 text-slate-400 hover:text-orange-600 hover:border-orange-300 hover:bg-orange-50/10 transition-all min-h-[250px] group">
                 <div className="w-14 h-14 bg-slate-100 rounded-full flex items-center justify-center mb-4 group-hover:bg-orange-100 transition-colors">
                    <Plus size={28} />
                 </div>
                 <span className="font-bold text-lg">Add New Zone</span>
                 <span className="text-sm text-slate-400">Create a new operational area</span>
              </button>
           </div>
        )}

        {/* VENDORS */}
        {activeTab === 'vendors' && (
           <div className="grid md:grid-cols-3 gap-6 animate-fade-in">
              {vendors.map(vendor => (
                 <div key={vendor.id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg transition-all flex flex-col">
                    <div className="flex justify-between items-start mb-4">
                       <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600 font-bold text-xl">
                          {vendor.name.charAt(0)}
                       </div>
                       <span className={`px-2.5 py-1 rounded-lg text-xs font-bold border ${
                          vendor.status === 'Paid' ? 'bg-green-50 border-green-100 text-green-700' :
                          vendor.status === 'Contracted' ? 'bg-blue-50 border-blue-100 text-blue-700' :
                          'bg-amber-50 border-amber-100 text-amber-700'
                       }`}>
                          {vendor.status}
                       </span>
                    </div>
                    <h3 className="font-bold text-lg text-slate-800 mb-1">{vendor.name}</h3>
                    <p className="text-xs text-slate-500 uppercase font-bold tracking-wider mb-6">{vendor.serviceType}</p>
                    
                    <div className="space-y-3 text-sm text-slate-600 mt-auto bg-slate-50 p-4 rounded-xl border border-slate-100">
                       <div className="flex items-center gap-2"><Users size={16} className="text-slate-400" /> <span className="font-medium">{vendor.contactName}</span></div>
                       <div className="flex items-center gap-2"><AlertCircle size={16} className="text-slate-400" /> <span className="font-medium">{vendor.phone}</span></div>
                    </div>
                    
                    <div className="mt-4 flex gap-2">
                       <button className="flex-1 py-2.5 border border-slate-200 rounded-xl text-xs font-bold hover:bg-slate-50 transition-colors text-slate-700">Call</button>
                       <button className="flex-1 py-2.5 bg-slate-900 text-white rounded-xl text-xs font-bold hover:bg-slate-800 transition-colors shadow-sm">Details</button>
                    </div>
                 </div>
              ))}
              <button className="border-2 border-dashed border-slate-300 rounded-2xl flex flex-col items-center justify-center p-8 text-slate-400 hover:text-orange-600 hover:border-orange-300 hover:bg-orange-50/10 transition-all min-h-[300px] group">
                 <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4 group-hover:bg-orange-100 transition-colors">
                    <Plus size={32} />
                 </div>
                 <span className="font-bold text-lg">Add Vendor</span>
                 <span className="text-sm text-slate-400 mt-1">Register new service provider</span>
              </button>
           </div>
        )}

        {/* FILES */}
        {activeTab === 'files' && (
           <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-12 text-center animate-fade-in max-w-4xl mx-auto">
              <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6 text-slate-400">
                 <Upload size={40} />
              </div>
              <h3 className="text-2xl font-bold text-slate-800 mb-2">Upload Event Documents</h3>
              <p className="text-slate-500 mb-8 max-w-md mx-auto">Drag and drop contracts, permits, floor plans, or invoices here to keep everything organized.</p>
              <button className="px-8 py-3 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition-colors shadow-lg shadow-slate-900/10">
                 Select Files
              </button>
              
              <div className="mt-12 text-left">
                 <h4 className="font-bold text-slate-800 text-sm mb-4 uppercase tracking-wider">Recent Uploads</h4>
                 <div className="grid md:grid-cols-2 gap-4">
                    <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-200 hover:border-orange-200 transition-colors group">
                       <div className="flex items-center gap-4">
                          <div className="w-10 h-10 bg-white rounded-lg border border-slate-200 flex items-center justify-center">
                             <FileText size={20} className="text-orange-500" />
                          </div>
                          <div>
                             <div className="text-sm font-bold text-slate-800">Venue_Contract_Signed.pdf</div>
                             <div className="text-xs text-slate-400">2.4 MB • Uploaded 2 days ago</div>
                          </div>
                       </div>
                       <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-white rounded-lg transition-colors"><Download size={18} /></button>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-200 hover:border-blue-200 transition-colors group">
                       <div className="flex items-center gap-4">
                          <div className="w-10 h-10 bg-white rounded-lg border border-slate-200 flex items-center justify-center">
                             <FileText size={20} className="text-blue-500" />
                          </div>
                          <div>
                             <div className="text-sm font-bold text-slate-800">Floor_Plan_v2.png</div>
                             <div className="text-xs text-slate-400">4.1 MB • Uploaded yesterday</div>
                          </div>
                       </div>
                       <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-white rounded-lg transition-colors"><Download size={18} /></button>
                    </div>
                 </div>
              </div>
           </div>
        )}

      </div>
    </div>
  );
};
