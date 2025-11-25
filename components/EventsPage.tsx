
import React, { useState, useEffect } from 'react';
import { 
  Calendar, MapPin, Users, Filter, Search, Plus, 
  ChevronRight, Clock, ArrowUpRight 
} from 'lucide-react';
import { Event, UserRole, EventCategory } from '../types';
import { EVENTS_LIST_MOCK } from '../mocks/eventsPageData';

interface EventsPageProps {
  onEventClick: (id: string) => void;
  userRole: UserRole;
}

export const EventsPage: React.FC<EventsPageProps> = ({ onEventClick, userRole }) => {
  const [events, setEvents] = useState<Event[]>([]);
  const [activeTab, setActiveTab] = useState<'upcoming' | 'past'>('upcoming');
  const [searchQuery, setSearchQuery] = useState('');
  const [locationFilter, setLocationFilter] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('All');

  useEffect(() => {
    // Simulate API fetch
    setEvents(EVENTS_LIST_MOCK);
  }, []);

  const filteredEvents = events.filter(event => {
    const matchesTab = activeTab === 'upcoming' 
      ? event.status !== 'Completed' && event.status !== 'Cancelled'
      : event.status === 'Completed' || event.status === 'Cancelled';
    
    const matchesSearch = event.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          event.city?.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesLocation = !locationFilter || event.city?.toLowerCase().includes(locationFilter.toLowerCase());
    const matchesCategory = categoryFilter === 'All' || event.category === categoryFilter;

    return matchesTab && matchesSearch && matchesLocation && matchesCategory;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Upcoming': return 'bg-blue-100 text-blue-700';
      case 'Ongoing': return 'bg-green-100 text-green-700 animate-pulse';
      case 'Completed': return 'bg-slate-100 text-slate-600';
      case 'Cancelled': return 'bg-red-100 text-red-700';
      default: return 'bg-slate-100 text-slate-600';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 min-h-screen">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Global Events</h1>
          <p className="text-slate-500 mt-1">Join major spiritual gatherings and contribute to the collective energy.</p>
        </div>
        
        {(userRole === UserRole.EVENT_ORGANIZER || userRole === UserRole.ADMIN) && (
          <button className="bg-slate-900 text-white px-5 py-2.5 rounded-xl font-bold hover:bg-slate-800 transition-colors flex items-center gap-2 shadow-lg">
            <Plus size={20} /> Create Event
          </button>
        )}
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-4 mb-8">
        <div className="flex flex-col md:flex-row justify-between gap-4">
          
          {/* Tabs */}
          <div className="flex bg-slate-100 p-1 rounded-xl self-start">
            <button
              onClick={() => setActiveTab('upcoming')}
              className={`px-6 py-2 rounded-lg text-sm font-bold transition-all ${
                activeTab === 'upcoming' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              Upcoming
            </button>
            <button
              onClick={() => setActiveTab('past')}
              className={`px-6 py-2 rounded-lg text-sm font-bold transition-all ${
                activeTab === 'past' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              Past Events
            </button>
          </div>

          {/* Search & Dropdowns */}
          <div className="flex flex-col md:flex-row gap-3 flex-1 justify-end">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="text" 
                placeholder="Search events..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full md:w-64 pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-orange-500/20 outline-none"
              />
            </div>
            
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                 type="text"
                 placeholder="City..."
                 value={locationFilter}
                 onChange={(e) => setLocationFilter(e.target.value)}
                 className="w-full md:w-40 pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-orange-500/20 outline-none"
              />
            </div>

            <select 
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-orange-500/20 outline-none cursor-pointer"
            >
              <option value="All">All Categories</option>
              <option value="Retreat">Retreat</option>
              <option value="Rally">Rally</option>
              <option value="Yagyam">Yagyam</option>
              <option value="Workshop">Workshop</option>
            </select>
          </div>
        </div>
      </div>

      {/* Event Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredEvents.length > 0 ? (
          filteredEvents.map(event => (
            <div 
              key={event.id} 
              className="bg-white rounded-2xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow overflow-hidden group flex flex-col"
            >
              {/* Image */}
              <div className="h-48 overflow-hidden relative">
                <img 
                  src={event.imageUrl} 
                  alt={event.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-lg text-xs font-bold text-slate-800 shadow-sm flex flex-col items-center leading-tight">
                  <span className="text-orange-600 text-lg">
                    {new Date(event.startDate).getDate()}
                  </span>
                  <span>
                    {new Date(event.startDate).toLocaleString('default', { month: 'short' }).toUpperCase()}
                  </span>
                </div>
                <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-bold shadow-sm ${getStatusColor(event.status)}`}>
                  {event.status}
                </div>
              </div>

              {/* Content */}
              <div className="p-5 flex-1 flex flex-col">
                <div className="text-xs font-bold text-orange-600 mb-2 uppercase tracking-wide">{event.category}</div>
                <h3 className="text-xl font-bold text-slate-900 mb-2 leading-tight group-hover:text-orange-600 transition-colors">
                  {event.title}
                </h3>
                <div className="flex items-center gap-2 text-slate-500 text-sm mb-4">
                  <MapPin size={16} className="text-slate-400" />
                  {event.location}
                </div>
                
                <div className="mt-auto pt-4 border-t border-slate-100">
                  <div className="flex justify-between items-center text-sm mb-2">
                    <span className="text-slate-600 font-medium">Volunteers</span>
                    <span className="text-slate-900 font-bold">{event.volunteersRegistered} / {event.volunteersNeeded}</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2 mb-4">
                    <div 
                      className={`h-2 rounded-full transition-all duration-500 ${
                        event.volunteersRegistered >= event.volunteersNeeded ? 'bg-green-500' : 'bg-orange-500'
                      }`}
                      style={{ width: `${Math.min(100, (event.volunteersRegistered / event.volunteersNeeded) * 100)}%` }}
                    ></div>
                  </div>

                  <button 
                    onClick={() => onEventClick(event.id)}
                    className="w-full py-2.5 border border-slate-200 rounded-xl text-slate-700 font-bold hover:bg-slate-50 transition-colors flex items-center justify-center gap-2"
                  >
                    View Details <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full py-20 text-center bg-white rounded-2xl border border-dashed border-slate-300">
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-400">
              <Calendar size={32} />
            </div>
            <h3 className="text-lg font-bold text-slate-700">No events found</h3>
            <p className="text-slate-500 mt-2">Try adjusting your filters.</p>
          </div>
        )}
      </div>
    </div>
  );
};
