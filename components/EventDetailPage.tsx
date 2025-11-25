
import React, { useState, useEffect } from 'react';
import { 
  ArrowLeft, Calendar, MapPin, Users, Share2, Upload, 
  Megaphone, Plus, Clock, QrCode, Check, X, User, Edit2, Loader2,
  FileText
} from 'lucide-react';
import { EventDetail, UserRole, EventZone } from '../types';
import { EVENT_DETAIL_MOCK } from '../mocks/eventsPageData';

interface EventDetailPageProps {
  eventId: string;
  onBack: () => void;
  userRole: UserRole;
}

export const EventDetailPage: React.FC<EventDetailPageProps> = ({ eventId, onBack, userRole }) => {
  const [event, setEvent] = useState<EventDetail | null>(null);
  const [activeTab, setActiveTab] = useState<'overview' | 'schedule' | 'zones'>('overview');
  const [isOrganizer, setIsOrganizer] = useState(false);
  
  // Modals
  const [showAnnounceModal, setShowAnnounceModal] = useState(false);
  const [showImportModal, setShowImportModal] = useState(false);
  const [showQRModal, setShowQRModal] = useState(false);
  
  // Announcement Form
  const [announceText, setAnnounceText] = useState('');

  useEffect(() => {
    // Simulate API fetch: GET /api/events/:id
    setTimeout(() => {
      setEvent(EVENT_DETAIL_MOCK);
      // Check if current user is the organizer (mock logic)
      setIsOrganizer(userRole === UserRole.EVENT_ORGANIZER || userRole === UserRole.ADMIN);
    }, 600);
  }, [eventId, userRole]);

  const handleJoinZone = (zoneId: string) => {
    if (!event) return;
    // Optimistic Update
    const updatedZones = event.zones.map(z => 
      z.id === zoneId ? { ...z, assignedVolunteers: z.assignedVolunteers + 1, isRegistered: true } : z
    );
    setEvent({ ...event, zones: updatedZones });
    alert("Successfully registered for this zone!");
  };

  const handleSendAnnouncement = () => {
    // Mock POST /api/events/:id/announce
    alert(`Announcement Sent: ${announceText}`);
    setShowAnnounceModal(false);
    setAnnounceText('');
  };

  if (!event) return <div className="h-screen flex items-center justify-center"><Loader2 className="animate-spin text-orange-600" size={32} /></div>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in pb-24">
      
      {/* Navigation & Header */}
      <button onClick={onBack} className="flex items-center gap-2 text-slate-500 hover:text-orange-600 mb-6 transition-colors group">
        <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" /> Back to Events
      </button>

      {/* Hero Section */}
      <div className="relative rounded-3xl overflow-hidden shadow-xl mb-8 h-[300px] md:h-[400px]">
        <img src={event.imageUrl} alt={event.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent"></div>
        <div className="absolute bottom-0 left-0 p-6 md:p-10 w-full text-white">
          <div className="flex flex-col md:flex-row justify-between items-end gap-6">
            <div>
              <span className="bg-orange-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-3 inline-block">
                {event.category}
              </span>
              <h1 className="text-3xl md:text-5xl font-bold mb-4">{event.title}</h1>
              <div className="flex flex-wrap items-center gap-6 text-sm md:text-base font-medium text-slate-200">
                 <span className="flex items-center gap-2"><Calendar size={20} /> {new Date(event.startDate).toDateString()} - {new Date(event.endDate).toDateString()}</span>
                 <span className="flex items-center gap-2"><MapPin size={20} /> {event.location}</span>
              </div>
            </div>

            {/* Event Stats Card */}
            <div className="bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-xl flex gap-6 text-center">
              <div>
                 <div className="text-2xl font-bold">{event.volunteersNeeded}</div>
                 <div className="text-xs text-slate-300 uppercase">Needed</div>
              </div>
              <div className="w-px bg-white/20"></div>
              <div>
                 <div className="text-2xl font-bold">{event.volunteersRegistered}</div>
                 <div className="text-xs text-slate-300 uppercase">Joined</div>
              </div>
              <div className="w-px bg-white/20"></div>
              <div>
                 <div className="text-2xl font-bold">
                   {Math.ceil((new Date(event.startDate).getTime() - new Date().getTime()) / (1000 * 3600 * 24))}
                 </div>
                 <div className="text-xs text-slate-300 uppercase">Days Left</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Organizer Controls */}
      {isOrganizer && (
        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 mb-8 flex flex-wrap gap-4 items-center">
           <span className="font-bold text-slate-800 mr-2 flex items-center gap-2">
             <User size={18} className="text-orange-600" /> Organizer Controls:
           </span>
           <button 
             onClick={() => setActiveTab('zones')}
             className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-sm font-medium flex items-center gap-2 transition-colors"
           >
             <Edit2 size={16} /> Manage Zones
           </button>
           <button 
             onClick={() => setShowImportModal(true)}
             className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-sm font-medium flex items-center gap-2 transition-colors"
           >
             <Upload size={16} /> Bulk Import Volunteers
           </button>
           <button 
             onClick={() => setShowAnnounceModal(true)}
             className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-sm font-medium flex items-center gap-2 transition-colors"
           >
             <Megaphone size={16} /> Send Announcement
           </button>
           <button 
             onClick={() => setShowQRModal(true)}
             className="ml-auto px-4 py-2 bg-slate-900 text-white rounded-lg text-sm font-bold hover:bg-slate-800 flex items-center gap-2 shadow-sm"
           >
             <QrCode size={16} /> Check-In QR
           </button>
        </div>
      )}

      {/* Tabs */}
      <div className="border-b border-slate-200 mb-8">
        <nav className="flex space-x-8">
          {['overview', 'schedule', 'zones'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as any)}
              className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors capitalize ${
                activeTab === tab
                  ? 'border-orange-500 text-orange-600'
                  : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
              }`}
            >
              {tab}
            </button>
          ))}
        </nav>
      </div>

      {/* Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Main Left Column */}
        <div className="lg:col-span-2 space-y-8">
           
           {activeTab === 'overview' && (
             <div className="space-y-6 animate-fade-in">
               <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                 <h3 className="font-bold text-xl text-slate-900 mb-4">About the Event</h3>
                 <p className="text-slate-600 leading-relaxed text-lg">{event.description}</p>
               </div>

               <div className="bg-slate-100 rounded-2xl h-64 flex items-center justify-center border border-slate-200">
                  <div className="text-center text-slate-400">
                     <MapPin size={48} className="mx-auto mb-2 opacity-50" />
                     <p className="font-medium">Map View Placeholder</p>
                     <p className="text-sm">Location: {event.location}</p>
                  </div>
               </div>
             </div>
           )}

           {activeTab === 'schedule' && (
             <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden animate-fade-in">
               <div className="p-6 border-b border-slate-100">
                 <h3 className="font-bold text-xl text-slate-900">Event Schedule</h3>
               </div>
               <div className="divide-y divide-slate-100">
                 {event.schedule.map((session, index) => (
                   <div key={session.id} className="p-6 flex gap-6 hover:bg-slate-50 transition-colors">
                     <div className="flex flex-col items-center min-w-[80px]">
                       <span className="text-sm font-bold text-slate-900">{session.startTime}</span>
                       <div className="w-px h-full bg-slate-200 my-2"></div>
                       {index === event.schedule.length - 1 && <span className="text-xs text-slate-400">{session.endTime}</span>}
                     </div>
                     <div>
                       <h4 className="font-bold text-lg text-slate-800 mb-1">{session.title}</h4>
                       <div className="flex items-center gap-2 text-sm text-slate-500 mb-2">
                         <MapPin size={14} /> {session.location}
                       </div>
                       <p className="text-slate-600 text-sm">{session.description}</p>
                     </div>
                   </div>
                 ))}
               </div>
             </div>
           )}

           {activeTab === 'zones' && (
             <div className="space-y-6 animate-fade-in">
               <div className="flex justify-between items-center">
                 <h3 className="font-bold text-xl text-slate-900">Volunteer Zones</h3>
                 {isOrganizer && (
                   <button className="text-sm text-orange-600 font-bold hover:underline">+ Add Zone</button>
                 )}
               </div>
               
               <div className="grid gap-4">
                 {event.zones.map(zone => (
                   <div key={zone.id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all">
                     <div className="flex flex-col md:flex-row justify-between gap-4">
                       <div className="flex-1">
                         <div className="flex items-center justify-between mb-2">
                            <h4 className="font-bold text-lg text-slate-800">{zone.name}</h4>
                            {zone.isRegistered && (
                               <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-1 rounded-full flex items-center gap-1">
                                  <Check size={12} /> Joined
                               </span>
                            )}
                         </div>
                         <p className="text-slate-600 text-sm mb-4">{zone.description}</p>
                         <div className="flex items-center gap-4 text-xs font-medium text-slate-500">
                           <span className="flex items-center gap-1"><User size={14}/> Lead: {zone.leadName}</span>
                         </div>
                       </div>
                       
                       <div className="md:w-48 flex flex-col justify-center border-t md:border-t-0 md:border-l border-slate-100 md:pl-6 pt-4 md:pt-0">
                         <div className="flex justify-between text-xs font-bold text-slate-500 mb-1">
                           <span>Occupancy</span>
                           <span>{zone.assignedVolunteers}/{zone.requiredVolunteers}</span>
                         </div>
                         <div className="w-full bg-slate-100 rounded-full h-2 mb-4">
                           <div 
                             className={`h-2 rounded-full ${
                               zone.assignedVolunteers >= zone.requiredVolunteers ? 'bg-red-500' : 'bg-green-500'
                             }`} 
                             style={{ width: `${Math.min(100, (zone.assignedVolunteers / zone.requiredVolunteers) * 100)}%` }}
                           ></div>
                         </div>
                         
                         {isOrganizer ? (
                           <div className="flex gap-2">
                             <button className="flex-1 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-bold">Edit</button>
                             <button className="flex-1 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-bold">Assign</button>
                           </div>
                         ) : (
                           <button 
                             onClick={() => handleJoinZone(zone.id)}
                             disabled={zone.isRegistered || zone.assignedVolunteers >= zone.requiredVolunteers}
                             className={`w-full py-2 rounded-lg text-sm font-bold transition-colors ${
                               zone.isRegistered 
                                 ? 'bg-slate-100 text-slate-400 cursor-default'
                                 : zone.assignedVolunteers >= zone.requiredVolunteers
                                 ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                                 : 'bg-orange-600 hover:bg-orange-700 text-white shadow-sm'
                             }`}
                           >
                             {zone.isRegistered ? 'Registered' : zone.assignedVolunteers >= zone.requiredVolunteers ? 'Zone Full' : 'Sign Up'}
                           </button>
                         )}
                       </div>
                     </div>
                   </div>
                 ))}
               </div>
             </div>
           )}

        </div>

        {/* Sidebar Widgets */}
        <div className="space-y-6">
           {/* Organizers Card */}
           <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
             <h4 className="font-bold text-slate-800 mb-4">Organized By</h4>
             <div className="flex items-center gap-3 mb-4">
               <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center text-orange-600 font-bold text-xl">
                 P
               </div>
               <div>
                 <p className="font-bold text-slate-900">PSSM Global</p>
                 <p className="text-xs text-slate-500">Official Organizer</p>
               </div>
             </div>
             <button className="w-full py-2 border border-slate-200 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50">
               Contact Organizer
             </button>
           </div>

           {/* Share Card */}
           <div className="bg-indigo-50 p-6 rounded-2xl border border-indigo-100">
             <h4 className="font-bold text-indigo-900 mb-2">Invite Friends</h4>
             <p className="text-sm text-indigo-700 mb-4">The more hands, the greater the impact. Share this event with your circle.</p>
             <button className="w-full py-2 bg-white text-indigo-600 rounded-lg text-sm font-bold hover:bg-indigo-50 border border-indigo-200 flex items-center justify-center gap-2">
               <Share2 size={16} /> Share Event
             </button>
           </div>
        </div>
      </div>

      {/* Modals */}
      
      {/* Announcement Modal */}
      {showAnnounceModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-scale-in">
             <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
                <h3 className="font-bold text-slate-800">Send Announcement</h3>
                <button onClick={() => setShowAnnounceModal(false)}><X size={20} className="text-slate-400"/></button>
             </div>
             <div className="p-6 space-y-4">
                <p className="text-sm text-slate-500">This message will be sent to all {event.volunteersRegistered} registered volunteers via app notification and email.</p>
                <textarea 
                   rows={4}
                   value={announceText}
                   onChange={(e) => setAnnounceText(e.target.value)}
                   className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-orange-500/20 resize-none"
                   placeholder="Type your message here..."
                />
                <button onClick={handleSendAnnouncement} className="w-full py-3 bg-orange-600 text-white rounded-xl font-bold">Send Now</button>
             </div>
          </div>
        </div>
      )}

      {/* Import Modal */}
      {showImportModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-scale-in">
             <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
                <h3 className="font-bold text-slate-800">Import Volunteers</h3>
                <button onClick={() => setShowImportModal(false)}><X size={20} className="text-slate-400"/></button>
             </div>
             <div className="p-6 space-y-6 text-center">
                <div className="border-2 border-dashed border-slate-300 rounded-xl p-8 hover:bg-slate-50 transition-colors cursor-pointer">
                   <Upload size={32} className="mx-auto text-slate-400 mb-2" />
                   <p className="font-medium text-slate-700">Click to upload CSV</p>
                   <p className="text-xs text-slate-400 mt-1">Format: Name, Email, Phone, Zone (Optional)</p>
                </div>
                <div className="flex gap-2">
                   <button onClick={() => setShowImportModal(false)} className="flex-1 py-2 bg-slate-100 rounded-lg font-bold text-slate-600">Cancel</button>
                   <button onClick={() => { alert("Import started..."); setShowImportModal(false); }} className="flex-1 py-2 bg-slate-900 text-white rounded-lg font-bold">Import</button>
                </div>
             </div>
          </div>
        </div>
      )}

      {/* QR Modal */}
      {showQRModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm overflow-hidden animate-scale-in text-center p-8">
             <h3 className="font-bold text-xl text-slate-900 mb-2">Check-In QR Code</h3>
             <p className="text-sm text-slate-500 mb-6">Scan this code at the registration desk to verify volunteer attendance.</p>
             <div className="bg-white p-4 rounded-xl border-2 border-slate-900 inline-block mb-6">
                <QrCode size={180} className="text-slate-900" />
             </div>
             <button onClick={() => setShowQRModal(false)} className="w-full py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-bold">Close</button>
          </div>
        </div>
      )}

    </div>
  );
};
