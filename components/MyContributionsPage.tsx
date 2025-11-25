
import React, { useState, useEffect } from 'react';
import { 
  Clock, CheckCircle, AlertCircle, Play, Pause, FileText, 
  Upload, Download, Plus, Calendar, X, Loader2, Award 
} from 'lucide-react';
import { ActiveTask, Contribution, UserStats } from '../types';
import { CONTRIBUTIONS_STATS, ACTIVE_TASKS_MOCK, CONTRIBUTION_HISTORY_MOCK } from '../mocks/contributionsPageData';
import { DashboardStats } from './DashboardStats';

// Helper to simulate API submission
const submitContribution = async (data: Omit<Contribution, 'id' | 'status'>): Promise<Contribution> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        ...data,
        id: `c-${Date.now()}`,
        status: 'Pending'
      });
    }, 1000);
  });
};

export const MyContributionsPage: React.FC = () => {
  const [stats, setStats] = useState<UserStats>(CONTRIBUTIONS_STATS);
  const [activeTasks, setActiveTasks] = useState<ActiveTask[]>(ACTIVE_TASKS_MOCK);
  const [history, setHistory] = useState<Contribution[]>(CONTRIBUTION_HISTORY_MOCK);
  const [isLogModalOpen, setIsLogModalOpen] = useState(false);
  
  // Timer State
  const [activeTimerTask, setActiveTimerTask] = useState<string | null>(null);
  const [timerStart, setTimerStart] = useState<Date | null>(null);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  // Form State
  const [selectedTask, setSelectedTask] = useState('');
  const [logDate, setLogDate] = useState(new Date().toISOString().split('T')[0]);
  const [logHours, setLogHours] = useState('');
  const [logNotes, setLogNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Timer Effect
  useEffect(() => {
    // Fix: Use 'any' type for interval to avoid NodeJS.Timeout type error in browser environment
    let interval: any;
    if (activeTimerTask && timerStart) {
      interval = setInterval(() => {
        setElapsedSeconds(Math.floor((new Date().getTime() - timerStart.getTime()) / 1000));
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [activeTimerTask, timerStart]);

  const toggleTimer = (taskId: string) => {
    if (activeTimerTask === taskId) {
      // Stop Timer
      const hours = (elapsedSeconds / 3600).toFixed(2);
      setLogHours(hours);
      setSelectedTask(taskId);
      setActiveTimerTask(null);
      setTimerStart(null);
      setElapsedSeconds(0);
      setIsLogModalOpen(true); // Open modal to save
    } else {
      // Start Timer
      setActiveTimerTask(taskId);
      setTimerStart(new Date());
      setElapsedSeconds(0);
    }
  };

  const handleLogSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTask || !logHours) return;

    setIsSubmitting(true);
    try {
      const taskTitle = activeTasks.find(t => t.id === selectedTask)?.title || 'Unknown Task';
      const newEntry = await submitContribution({
        taskId: selectedTask,
        taskTitle,
        date: logDate,
        hours: parseFloat(logHours),
        notes: logNotes
      });
      
      setHistory([newEntry, ...history]);
      // Update local stats optimistically
      setStats(prev => ({ ...prev, totalHours: prev.totalHours + newEntry.hours }));
      
      setIsLogModalOpen(false);
      // Reset form
      setLogHours('');
      setLogNotes('');
      setLogDate(new Date().toISOString().split('T')[0]);
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const downloadCSV = () => {
    const headers = "Date,Task,Hours,Status,Notes\n";
    const rows = history.map(c => 
      `${c.date},"${c.taskTitle}",${c.hours},${c.status},"${c.notes || ''}"`
    ).join("\n");
    const csvContent = "data:text/csv;charset=utf-8," + headers + rows;
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "my_contributions.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-8 space-y-8">
      
      {/* KPI Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900 mb-6">My Workbench</h1>
        <DashboardStats stats={stats} />
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        
        {/* Left Column: Active Tasks */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Active Tasks Section */}
          <section>
             <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                   <Clock className="text-orange-600" size={20} /> Active Tasks
                </h2>
                <button 
                  onClick={() => { setSelectedTask(''); setIsLogModalOpen(true); }}
                  className="text-sm font-medium text-orange-600 hover:text-orange-700 flex items-center gap-1"
                >
                   <Plus size={16} /> Log Manually
                </button>
             </div>
             
             <div className="space-y-4">
                {activeTasks.map(task => (
                   <div key={task.id} className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm hover:shadow-md transition-all">
                      <div className="flex justify-between items-start mb-4">
                         <div>
                            <h3 className="font-bold text-slate-800">{task.title}</h3>
                            <div className="text-sm text-slate-500 mt-1 flex items-center gap-2">
                               <span className="bg-slate-100 px-2 py-0.5 rounded text-xs font-medium">{task.role}</span>
                               <span>• {task.location}</span>
                            </div>
                         </div>
                         {activeTimerTask === task.id ? (
                            <div className="text-right">
                               <div className="text-2xl font-mono font-bold text-orange-600 mb-1">{formatTime(elapsedSeconds)}</div>
                               <div className="text-xs text-orange-500 animate-pulse font-medium">Tracking time...</div>
                            </div>
                         ) : (
                            <div className="text-right text-sm">
                               <span className="block font-bold text-slate-700">{task.loggedHours} / {task.totalCommittedHours} hrs</span>
                               <span className="text-xs text-slate-400">Logged / Committed</span>
                            </div>
                         )}
                      </div>

                      {/* Progress Bar */}
                      <div className="w-full bg-slate-100 rounded-full h-2 mb-4">
                         <div 
                            className="bg-gradient-to-r from-orange-500 to-amber-500 h-2 rounded-full transition-all duration-500" 
                            style={{ width: `${task.progress}%` }}
                         ></div>
                      </div>

                      <div className="flex items-center gap-3">
                         <button 
                            onClick={() => toggleTimer(task.id)}
                            className={`flex-1 py-2 rounded-lg font-medium flex items-center justify-center gap-2 transition-colors ${
                               activeTimerTask === task.id 
                               ? 'bg-red-50 text-red-600 border border-red-200 hover:bg-red-100' 
                               : 'bg-slate-900 text-white hover:bg-slate-800'
                            }`}
                         >
                            {activeTimerTask === task.id ? <><Pause size={16} /> Stop Timer</> : <><Play size={16} /> Start Timer</>}
                         </button>
                         <button className="flex-1 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg font-medium hover:bg-slate-50 flex items-center justify-center gap-2">
                            <CheckCircle size={16} /> Check-in
                         </button>
                      </div>
                   </div>
                ))}
             </div>
          </section>

          {/* History Timeline */}
          <section>
             <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-bold text-slate-800">Contribution History</h2>
                <div className="flex gap-2">
                   <button onClick={downloadCSV} className="text-sm text-slate-500 hover:text-slate-800 flex items-center gap-1 px-3 py-1.5 border border-slate-200 rounded-lg bg-white">
                      <Download size={14} /> Export CSV
                   </button>
                </div>
             </div>

             <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="divide-y divide-slate-100">
                   {history.map(item => (
                      <div key={item.id} className="p-4 flex flex-col sm:flex-row gap-4 sm:items-center hover:bg-slate-50 transition-colors">
                         <div className="min-w-[80px] text-sm text-slate-500">
                            <div className="font-bold text-slate-700">{new Date(item.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</div>
                            <div className="text-xs">{new Date(item.date).getFullYear()}</div>
                         </div>
                         
                         <div className="flex-1">
                            <h4 className="font-medium text-slate-800">{item.taskTitle}</h4>
                            {item.notes && <p className="text-sm text-slate-500 mt-1 line-clamp-1">"{item.notes}"</p>}
                         </div>

                         <div className="flex items-center justify-between sm:justify-end gap-6 min-w-[140px]">
                            <div className="font-mono font-bold text-slate-700">{item.hours.toFixed(1)} hrs</div>
                            <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                               item.status === 'Approved' ? 'bg-green-100 text-green-700' :
                               item.status === 'Rejected' ? 'bg-red-100 text-red-700' :
                               'bg-amber-100 text-amber-700'
                            }`}>
                               {item.status}
                            </span>
                         </div>
                      </div>
                   ))}
                </div>
                {history.length === 0 && (
                   <div className="p-8 text-center text-slate-500">No contributions logged yet.</div>
                )}
             </div>
          </section>

        </div>

        {/* Right Column: Widgets */}
        <div className="space-y-6">
           {/* Quick Stats Widget */}
           <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-6 text-white shadow-lg">
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                 <Award className="text-amber-400" /> Achievements
              </h3>
              <div className="space-y-4">
                 <div>
                    <div className="flex justify-between text-sm mb-1">
                       <span className="text-slate-300">Next Badge: <strong>Master Seva</strong></span>
                       <span className="text-amber-400 font-bold">85%</span>
                    </div>
                    <div className="w-full bg-slate-700 rounded-full h-1.5">
                       <div className="bg-amber-400 h-1.5 rounded-full" style={{ width: '85%' }}></div>
                    </div>
                 </div>
                 <p className="text-xs text-slate-400">
                    Log 8 more hours to unlock the "Master Seva" badge and earn special recognition from the Global Council.
                 </p>
              </div>
           </div>

           {/* Guidelines */}
           <div className="bg-blue-50 rounded-xl p-5 border border-blue-100">
              <h4 className="font-bold text-blue-900 mb-2 flex items-center gap-2">
                 <AlertCircle size={16} /> Logging Policy
              </h4>
              <ul className="text-sm text-blue-800 space-y-2 list-disc pl-4">
                 <li>Log hours within 48 hours of service.</li>
                 <li>Travel time is excluded unless specified.</li>
                 <li>Upload photos for on-site tasks.</li>
              </ul>
           </div>
        </div>
      </div>

      {/* Log Hours Modal */}
      {isLogModalOpen && (
         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden">
               <div className="bg-slate-50 px-6 py-4 border-b border-slate-100 flex justify-between items-center">
                  <h3 className="font-bold text-lg text-slate-800">Log Contribution</h3>
                  <button onClick={() => setIsLogModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                     <X size={20} />
                  </button>
               </div>
               
               <form onSubmit={handleLogSubmit} className="p-6 space-y-4">
                  <div>
                     <label className="block text-sm font-medium text-slate-700 mb-1">Select Task</label>
                     <select 
                        required
                        value={selectedTask}
                        onChange={(e) => setSelectedTask(e.target.value)}
                        className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-orange-500/20 text-sm"
                     >
                        <option value="">-- Choose Task --</option>
                        {activeTasks.map(t => (
                           <option key={t.id} value={t.id}>{t.title}</option>
                        ))}
                     </select>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                     <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Date</label>
                        <div className="relative">
                           <Calendar size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                           <input 
                              type="date" 
                              required
                              value={logDate}
                              onChange={(e) => setLogDate(e.target.value)}
                              className="w-full pl-9 p-2.5 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-orange-500/20 text-sm"
                           />
                        </div>
                     </div>
                     <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Hours</label>
                        <div className="relative">
                           <Clock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                           <input 
                              type="number" 
                              step="0.1"
                              min="0.1"
                              required
                              value={logHours}
                              onChange={(e) => setLogHours(e.target.value)}
                              placeholder="0.0"
                              className="w-full pl-9 p-2.5 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-orange-500/20 text-sm"
                           />
                        </div>
                     </div>
                  </div>

                  <div>
                     <label className="block text-sm font-medium text-slate-700 mb-1">Notes / Summary</label>
                     <textarea 
                        rows={3}
                        value={logNotes}
                        onChange={(e) => setLogNotes(e.target.value)}
                        placeholder="Briefly describe what you did..."
                        className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-orange-500/20 text-sm resize-none"
                     />
                  </div>

                  <div>
                     <label className="block text-sm font-medium text-slate-700 mb-1">Proof (Optional)</label>
                     <div className="border-2 border-dashed border-slate-200 rounded-lg p-4 text-center hover:bg-slate-50 transition-colors cursor-pointer">
                        <Upload size={20} className="mx-auto text-slate-400 mb-2" />
                        <span className="text-xs text-slate-500">Click to upload image or doc</span>
                     </div>
                  </div>

                  <div className="pt-2">
                     <button 
                        type="submit" 
                        disabled={isSubmitting}
                        className="w-full py-3 bg-orange-600 text-white rounded-xl font-bold hover:bg-orange-700 transition-colors flex items-center justify-center gap-2"
                     >
                        {isSubmitting ? <Loader2 className="animate-spin" size={20} /> : <CheckCircle size={20} />}
                        Submit Contribution
                     </button>
                  </div>
               </form>
            </div>
         </div>
      )}
    </div>
  );
};
