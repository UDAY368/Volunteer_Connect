import React, { useState, useEffect } from 'react';
import { 
  Users, Search, Filter, Download, Printer, CheckSquare, 
  Square, Calendar, QrCode, Mail, Phone, MoreHorizontal,
  ChevronRight, GripVertical, Plus, UserPlus, X, Check, Loader2,
  Trash2, Copy, Clock
} from 'lucide-react';
import { Team, TeamMember, Shift, AttendanceRecord } from '../types';
import { TEAMS_LIST_MOCK, TEAM_MEMBERS_MOCK, SHIFTS_MOCK } from '../mocks/teamPageData';

export const TeamRosterPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'roster' | 'attendance' | 'schedule'>('roster');
  const [teams, setTeams] = useState<Team[]>([]);
  const [selectedTeamId, setSelectedTeamId] = useState<string>('t1');
  const [members, setMembers] = useState<TeamMember[]>([]);
  const [shifts, setShifts] = useState<Shift[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Selection State
  const [selectedMemberIds, setSelectedMemberIds] = useState<Set<string>>(new Set());
  
  // Attendance State
  const [attendanceDate, setAttendanceDate] = useState(new Date().toISOString().split('T')[0]);
  const [attendanceRecords, setAttendanceRecords] = useState<Record<string, 'Present'|'Absent'|'Excused'>>({});
  const [showQRModal, setShowQRModal] = useState(false);

  // Drag and Drop State
  const [draggedMemberId, setDraggedMemberId] = useState<string | null>(null);

  useEffect(() => {
    // Simulate API fetch
    setTimeout(() => {
      setTeams(TEAMS_LIST_MOCK);
      setMembers(TEAM_MEMBERS_MOCK);
      setShifts(SHIFTS_MOCK);
      
      // Initialize mock attendance
      const initialAttendance: Record<string, 'Present'|'Absent'|'Excused'> = {};
      TEAM_MEMBERS_MOCK.forEach(m => {
        initialAttendance[m.id] = 'Absent'; // Default
      });
      setAttendanceRecords(initialAttendance);
      
      setLoading(false);
    }, 600);
  }, []);

  const handleSelectAll = () => {
    if (selectedMemberIds.size === members.length) {
      setSelectedMemberIds(new Set());
    } else {
      setSelectedMemberIds(new Set(members.map(m => m.id)));
    }
  };

  const toggleSelection = (id: string) => {
    const newSet = new Set(selectedMemberIds);
    if (newSet.has(id)) newSet.delete(id);
    else newSet.add(id);
    setSelectedMemberIds(newSet);
  };

  const updateAttendance = (memberId: string, status: 'Present'|'Absent'|'Excused') => {
    setAttendanceRecords(prev => ({
      ...prev,
      [memberId]: status
    }));
  };

  const handleBulkAttendance = (status: 'Present'|'Absent') => {
    const updates = { ...attendanceRecords };
    selectedMemberIds.forEach(id => {
      updates[id] = status;
    });
    setAttendanceRecords(updates);
    setSelectedMemberIds(new Set()); // Clear selection
    // Mock API call: POST /api/teams/:id/attendance
  };

  // Drag and Drop Handlers
  const handleDragStart = (e: React.DragEvent, memberId: string) => {
    e.dataTransfer.setData('memberId', memberId);
    e.dataTransfer.effectAllowed = 'copy';
    setDraggedMemberId(memberId);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'copy';
  };

  const handleDrop = (e: React.DragEvent, shiftId: string) => {
    e.preventDefault();
    const memberId = e.dataTransfer.getData('memberId');
    if (memberId) {
       assignMemberToShift(memberId, shiftId);
    }
    setDraggedMemberId(null);
  };

  const assignMemberToShift = (memberId: string, shiftId: string) => {
    // Check if already assigned
    const shift = shifts.find(s => s.id === shiftId);
    if (shift?.assignedMemberIds.includes(memberId)) return;

    setShifts(prev => prev.map(s => {
      if (s.id === shiftId) {
        return { ...s, assignedMemberIds: [...s.assignedMemberIds, memberId] };
      }
      return s;
    }));
    // Mock API call: POST /api/teams/:id/assign
  };

  const removeMemberFromShift = (memberId: string, shiftId: string) => {
    setShifts(prev => prev.map(s => {
      if (s.id === shiftId) {
        return { ...s, assignedMemberIds: s.assignedMemberIds.filter(id => id !== memberId) };
      }
      return s;
    }));
  };

  const exportCSV = () => {
    const headers = "Name,Role,Email,Total Hours,Status\n";
    const rows = members.map(m => 
      `"${m.name}","${m.role}","${m.email}",${m.totalHours},${m.status}`
    ).join("\n");
    const csvContent = "data:text/csv;charset=utf-8," + headers + rows;
    const link = document.createElement("a");
    link.setAttribute("href", encodeURI(csvContent));
    link.setAttribute("download", "team_roster.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (loading) return <div className="h-screen flex items-center justify-center"><Loader2 className="animate-spin text-orange-600" size={32} /></div>;

  const activeTeam = teams.find(t => t.id === selectedTeamId) || teams[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 h-[calc(100vh-64px)] flex flex-col">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4 flex-shrink-0">
        <div className="flex items-center gap-4">
           <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center text-orange-600 font-bold text-xl">
              {activeTeam.name.substring(0, 2).toUpperCase()}
           </div>
           <div>
              <div className="flex items-center gap-2">
                 <h1 className="text-2xl font-bold text-slate-900">{activeTeam.name}</h1>
                 <ChevronRight className="text-slate-400" size={20} />
                 <select 
                   value={selectedTeamId}
                   onChange={(e) => setSelectedTeamId(e.target.value)}
                   className="text-sm bg-slate-100 border-none rounded-lg px-2 py-1 font-medium text-slate-700 outline-none cursor-pointer"
                 >
                    {teams.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                 </select>
              </div>
              <p className="text-slate-500 text-sm mt-1">{activeTeam.memberCount} Members • Led by {activeTeam.leadName}</p>
           </div>
        </div>
        
        <div className="flex gap-2">
           <button onClick={() => setShowQRModal(true)} className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-lg text-sm font-bold hover:bg-slate-800 transition-colors">
              <QrCode size={16} /> QR Code
           </button>
           <button className="flex items-center gap-2 px-4 py-2 bg-orange-600 text-white rounded-lg text-sm font-bold hover:bg-orange-700 transition-colors">
              <UserPlus size={16} /> Add Member
           </button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="border-b border-slate-200 mb-6 flex-shrink-0">
         <nav className="flex space-x-8">
            {['roster', 'attendance', 'schedule'].map(tab => (
               <button
                  key={tab}
                  onClick={() => setActiveTab(tab as any)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors capitalize ${
                     activeTab === tab 
                     ? 'border-orange-500 text-orange-600' 
                     : 'border-transparent text-slate-500 hover:text-slate-700'
                  }`}
               >
                  {tab}
               </button>
            ))}
         </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 min-h-0 flex flex-col">
         
         {/* --- ROSTER TAB --- */}
         {activeTab === 'roster' && (
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col h-full overflow-hidden animate-fade-in">
               
               {/* Toolbar */}
               <div className="p-4 border-b border-slate-100 flex flex-wrap gap-4 justify-between items-center bg-slate-50">
                  <div className="flex items-center gap-2 flex-1 min-w-[240px]">
                     <Search className="text-slate-400" size={18} />
                     <input 
                        type="text" 
                        placeholder="Search members..." 
                        className="bg-transparent outline-none text-sm w-full"
                     />
                  </div>
                  <div className="flex gap-2">
                     <button onClick={exportCSV} className="p-2 text-slate-500 hover:bg-slate-200 rounded-lg" title="Export CSV">
                        <Download size={18} />
                     </button>
                     <button className="p-2 text-slate-500 hover:bg-slate-200 rounded-lg" title="Print">
                        <Printer size={18} />
                     </button>
                     <button className="p-2 text-slate-500 hover:bg-slate-200 rounded-lg" title="Filters">
                        <Filter size={18} />
                     </button>
                  </div>
               </div>

               {/* Table */}
               <div className="overflow-auto flex-1">
                  <table className="w-full text-left border-collapse">
                     <thead className="bg-slate-50 text-slate-500 text-xs uppercase font-semibold sticky top-0 z-10">
                        <tr>
                           <th className="px-6 py-4 w-12">
                              <button onClick={handleSelectAll} className="flex items-center">
                                 {selectedMemberIds.size === members.length ? <CheckSquare size={18} className="text-orange-600" /> : <Square size={18} />}
                              </button>
                           </th>
                           <th className="px-6 py-4">Member</th>
                           <th className="px-6 py-4">Role</th>
                           <th className="px-6 py-4">Status</th>
                           <th className="px-6 py-4">Hours</th>
                           <th className="px-6 py-4">Contact</th>
                           <th className="px-6 py-4 text-right">Actions</th>
                        </tr>
                     </thead>
                     <tbody className="divide-y divide-slate-100">
                        {members.map(member => (
                           <tr key={member.id} className="hover:bg-slate-50 transition-colors group">
                              <td className="px-6 py-4">
                                 <button onClick={() => toggleSelection(member.id)} className="flex items-center text-slate-400 hover:text-orange-600">
                                    {selectedMemberIds.has(member.id) ? <CheckSquare size={18} className="text-orange-600" /> : <Square size={18} />}
                                 </button>
                              </td>
                              <td className="px-6 py-4">
                                 <div className="flex items-center gap-3">
                                    <img src={member.avatarUrl} alt={member.name} className="w-10 h-10 rounded-full border border-slate-200" />
                                    <div>
                                       <div className="font-bold text-slate-800">{member.name}</div>
                                       <div className="text-xs text-slate-400">Last active: {member.lastActive}</div>
                                    </div>
                                 </div>
                              </td>
                              <td className="px-6 py-4 text-sm text-slate-600">{member.role}</td>
                              <td className="px-6 py-4">
                                 <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                                    member.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-500'
                                 }`}>
                                    {member.status}
                                 </span>
                              </td>
                              <td className="px-6 py-4 text-sm font-medium text-slate-700">{member.totalHours} h</td>
                              <td className="px-6 py-4">
                                 <div className="flex gap-2">
                                    <a href={`mailto:${member.email}`} className="p-1 text-slate-400 hover:text-orange-600 bg-slate-100 rounded hover:bg-orange-50 transition-colors"><Mail size={14} /></a>
                                    <a href={`tel:${member.phone}`} className="p-1 text-slate-400 hover:text-orange-600 bg-slate-100 rounded hover:bg-orange-50 transition-colors"><Phone size={14} /></a>
                                 </div>
                              </td>
                              <td className="px-6 py-4 text-right">
                                 <button className="text-slate-400 hover:text-slate-600"><MoreHorizontal size={18} /></button>
                              </td>
                           </tr>
                        ))}
                     </tbody>
                  </table>
               </div>
            </div>
         )}

         {/* --- ATTENDANCE TAB --- */}
         {activeTab === 'attendance' && (
            <div className="space-y-4 h-full flex flex-col animate-fade-in">
               <div className="flex justify-between items-center bg-white p-4 rounded-xl shadow-sm border border-slate-200 flex-shrink-0">
                  <div className="flex items-center gap-4">
                     <div className="relative">
                        <Calendar size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input 
                           type="date" 
                           value={attendanceDate}
                           onChange={(e) => setAttendanceDate(e.target.value)}
                           className="pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm font-medium outline-none focus:ring-2 focus:ring-orange-500/20"
                        />
                     </div>
                     <span className="text-sm text-slate-500">
                        {Object.values(attendanceRecords).filter(s => s === 'Present').length} Present
                     </span>
                  </div>
                  
                  {selectedMemberIds.size > 0 && (
                     <div className="flex gap-2 animate-fade-in">
                        <span className="text-sm text-slate-500 py-2">{selectedMemberIds.size} Selected:</span>
                        <button onClick={() => handleBulkAttendance('Present')} className="px-3 py-2 bg-green-100 text-green-700 rounded-lg text-xs font-bold hover:bg-green-200">Mark Present</button>
                        <button onClick={() => handleBulkAttendance('Absent')} className="px-3 py-2 bg-red-100 text-red-700 rounded-lg text-xs font-bold hover:bg-red-200">Mark Absent</button>
                     </div>
                  )}
               </div>

               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 overflow-auto pb-4">
                  {members.map(member => (
                     <div key={member.id} className={`bg-white p-4 rounded-xl border transition-all ${
                        attendanceRecords[member.id] === 'Present' ? 'border-green-200 shadow-sm' : 
                        attendanceRecords[member.id] === 'Absent' ? 'border-slate-200 opacity-75' : 
                        'border-amber-200 bg-amber-50'
                     }`}>
                        <div className="flex justify-between items-start mb-3">
                           <div className="flex items-center gap-3">
                              <div className="relative">
                                 <img src={member.avatarUrl} alt={member.name} className="w-10 h-10 rounded-full" />
                                 <button 
                                    onClick={() => toggleSelection(member.id)}
                                    className="absolute -top-1 -left-1 bg-white rounded-full text-slate-400 hover:text-orange-600"
                                 >
                                    {selectedMemberIds.has(member.id) ? <CheckSquare size={16} className="text-orange-600 fill-white" /> : <Square size={16} className="fill-white" />}
                                 </button>
                              </div>
                              <div>
                                 <div className="font-bold text-slate-800 text-sm">{member.name}</div>
                                 <div className="text-xs text-slate-500">{member.role}</div>
                              </div>
                           </div>
                           <span className={`text-xs font-bold px-2 py-0.5 rounded ${
                              attendanceRecords[member.id] === 'Present' ? 'bg-green-100 text-green-700' :
                              attendanceRecords[member.id] === 'Absent' ? 'bg-slate-100 text-slate-500' :
                              'bg-amber-100 text-amber-700'
                           }`}>
                              {attendanceRecords[member.id]}
                           </span>
                        </div>
                        
                        <div className="grid grid-cols-3 gap-2">
                           <button 
                              onClick={() => updateAttendance(member.id, 'Present')}
                              className={`py-1.5 rounded text-xs font-bold transition-colors ${attendanceRecords[member.id] === 'Present' ? 'bg-green-600 text-white' : 'bg-slate-50 text-slate-600 hover:bg-green-100'}`}
                           >
                              Present
                           </button>
                           <button 
                              onClick={() => updateAttendance(member.id, 'Absent')}
                              className={`py-1.5 rounded text-xs font-bold transition-colors ${attendanceRecords[member.id] === 'Absent' ? 'bg-slate-800 text-white' : 'bg-slate-50 text-slate-600 hover:bg-slate-200'}`}
                           >
                              Absent
                           </button>
                           <button 
                              onClick={() => updateAttendance(member.id, 'Excused')}
                              className={`py-1.5 rounded text-xs font-bold transition-colors ${attendanceRecords[member.id] === 'Excused' ? 'bg-amber-500 text-white' : 'bg-slate-50 text-slate-600 hover:bg-amber-100'}`}
                           >
                              Excused
                           </button>
                        </div>
                     </div>
                  ))}
               </div>
            </div>
         )}

         {/* --- SCHEDULE TAB (Drag & Drop) --- */}
         {activeTab === 'schedule' && (
            <div className="flex flex-col lg:flex-row h-full gap-6 overflow-hidden animate-fade-in">
               
               {/* Member List (Source) */}
               <div className="w-full lg:w-72 bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col overflow-hidden">
                  <div className="p-4 bg-slate-50 border-b border-slate-100">
                     <h3 className="font-bold text-slate-800 text-sm">Team Members</h3>
                     <p className="text-xs text-slate-500 mt-1">Drag to assign to a shift</p>
                  </div>
                  <div className="flex-1 overflow-y-auto p-3 space-y-2">
                     {members.map(member => (
                        <div 
                           key={member.id}
                           draggable
                           onDragStart={(e) => handleDragStart(e, member.id)}
                           className={`p-3 bg-white border border-slate-200 rounded-xl flex items-center gap-3 cursor-grab active:cursor-grabbing hover:shadow-md hover:border-orange-200 transition-all ${
                              draggedMemberId === member.id ? 'opacity-50' : ''
                           }`}
                        >
                           <GripVertical size={16} className="text-slate-300" />
                           <img src={member.avatarUrl} alt={member.name} className="w-8 h-8 rounded-full pointer-events-none" />
                           <div className="min-w-0">
                              <div className="font-bold text-sm text-slate-800 truncate">{member.name}</div>
                              <div className="text-xs text-slate-500">{member.role}</div>
                           </div>
                        </div>
                     ))}
                  </div>
               </div>

               {/* Shifts Grid (Target) */}
               <div className="flex-1 overflow-x-auto pb-4">
                  <div className="flex gap-4 h-full min-w-max">
                     {shifts.map(shift => (
                        <div 
                           key={shift.id}
                           onDragOver={handleDragOver}
                           onDrop={(e) => handleDrop(e, shift.id)}
                           className="w-80 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-300 flex flex-col transition-colors hover:bg-orange-50/30 hover:border-orange-300"
                        >
                           <div className="p-4 bg-white rounded-t-2xl border-b border-slate-100 shadow-sm">
                              <div className="flex justify-between items-start">
                                 <div>
                                    <h3 className="font-bold text-slate-800">{shift.name}</h3>
                                    <p className="text-xs text-slate-500 flex items-center gap-1 mt-1">
                                       <Clock size={12} /> {shift.time}
                                    </p>
                                 </div>
                                 <button className="text-slate-400 hover:text-slate-600"><MoreHorizontal size={16} /></button>
                              </div>
                              <div className="mt-3 flex items-center justify-between text-xs font-medium">
                                 <span className={shift.assignedMemberIds.length < shift.requiredCount ? 'text-orange-600' : 'text-green-600'}>
                                    {shift.assignedMemberIds.length} / {shift.requiredCount} Filled
                                 </span>
                              </div>
                              {/* Progress bar */}
                              <div className="w-full bg-slate-100 rounded-full h-1 mt-1">
                                 <div 
                                    className={`h-1 rounded-full ${shift.assignedMemberIds.length >= shift.requiredCount ? 'bg-green-500' : 'bg-orange-500'}`} 
                                    style={{ width: `${Math.min(100, (shift.assignedMemberIds.length / shift.requiredCount) * 100)}%` }}
                                 ></div>
                              </div>
                           </div>

                           <div className="flex-1 p-3 space-y-2 overflow-y-auto">
                              {shift.assignedMemberIds.length === 0 && (
                                 <div className="h-full flex items-center justify-center text-slate-400 text-sm italic">
                                    Drop volunteers here
                                 </div>
                              )}
                              {shift.assignedMemberIds.map(id => {
                                 const member = members.find(m => m.id === id);
                                 if (!member) return null;
                                 return (
                                    <div key={id} className="p-2 bg-white rounded-lg shadow-sm border border-slate-100 flex items-center justify-between animate-fade-in">
                                       <div className="flex items-center gap-2">
                                          <img src={member.avatarUrl} alt={member.name} className="w-6 h-6 rounded-full" />
                                          <span className="text-sm font-medium text-slate-700">{member.name}</span>
                                       </div>
                                       <button 
                                          onClick={() => removeMemberFromShift(id, shift.id)}
                                          className="text-slate-300 hover:text-red-500 transition-colors"
                                       >
                                          <X size={14} />
                                       </button>
                                    </div>
                                 );
                              })}
                           </div>
                           
                           {/* Quick Add Button (Fallback for accessibility) */}
                           <button className="m-3 py-2 border border-slate-200 rounded-lg text-xs font-bold text-slate-500 hover:bg-white hover:text-orange-600 transition-colors flex items-center justify-center gap-1">
                              <Plus size={14} /> Assign Member
                           </button>
                        </div>
                     ))}
                     
                     {/* Add Shift Column */}
                     <button className="w-16 bg-slate-100 rounded-2xl border-2 border-dashed border-slate-300 flex items-center justify-center text-slate-400 hover:text-orange-600 hover:border-orange-300 transition-colors">
                        <Plus size={24} />
                     </button>
                  </div>
               </div>
            </div>
         )}

      </div>

      {/* QR Modal */}
      {showQRModal && (
         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm overflow-hidden animate-scale-in text-center p-8 relative">
               <button onClick={() => setShowQRModal(false)} className="absolute top-4 right-4 text-slate-400 hover:text-slate-600"><X size={20}/></button>
               <h3 className="font-bold text-xl text-slate-900 mb-2">Team Check-In</h3>
               <p className="text-sm text-slate-500 mb-6">Ask volunteers to scan this code to mark themselves present.</p>
               <div className="bg-white p-4 rounded-xl border-2 border-slate-900 inline-block mb-6 shadow-inner">
                  <QrCode size={180} className="text-slate-900" />
               </div>
               <div className="bg-orange-50 text-orange-800 text-xs font-bold py-2 px-4 rounded-lg inline-block mb-4">
                  Code refreshes in 04:59
               </div>
               <div className="flex gap-2">
                  <button onClick={() => setShowQRModal(false)} className="flex-1 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-bold">Print</button>
                  <button onClick={() => setShowQRModal(false)} className="flex-1 py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-bold">Download</button>
               </div>
            </div>
         </div>
      )}

    </div>
  );
};