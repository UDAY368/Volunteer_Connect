
import React, { useState, useEffect } from 'react';
import { 
  ArrowLeft, Clock, MapPin, Calendar, Share2, Flag, Heart, 
  CheckCircle, User, MessageCircle, AlertCircle, Send, X, Loader2 
} from 'lucide-react';
import { TaskDetail, TaskTeamMember, TaskComment, ApplicationPayload } from '../types';
import { TASK_DETAIL_MOCK, TASK_TEAM_MOCK, TASK_COMMENTS_MOCK } from '../mocks/taskDetailData';

interface TaskDetailPageProps {
  taskId: string;
  onBack: () => void;
}

// Helper to simulate API calls
const fetchTaskDetail = async (id: string): Promise<{ detail: TaskDetail, team: TaskTeamMember[], comments: TaskComment[] }> => {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve({
        detail: TASK_DETAIL_MOCK,
        team: TASK_TEAM_MOCK,
        comments: TASK_COMMENTS_MOCK
      });
    }, 600);
  });
};

const submitApplication = async (payload: ApplicationPayload): Promise<boolean> => {
  return new Promise(resolve => setTimeout(() => resolve(true), 1500));
};

export const TaskDetailPage: React.FC<TaskDetailPageProps> = ({ taskId, onBack }) => {
  const [data, setData] = useState<{ detail: TaskDetail, team: TaskTeamMember[], comments: TaskComment[] } | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'overview' | 'team' | 'discussion'>('overview');
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  
  // Application Form State
  const [appMessage, setAppMessage] = useState('');
  const [appHours, setAppHours] = useState<number>(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [applicationSuccess, setApplicationSuccess] = useState(false);

  useEffect(() => {
    fetchTaskDetail(taskId).then(res => {
      setData(res);
      setLoading(false);
    });
  }, [taskId]);

  const handleApply = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await submitApplication({
        taskId,
        userId: 'current-user',
        preferredTimes: [],
        expectedHours: appHours,
        message: appMessage
      });
      setApplicationSuccess(true);
      setTimeout(() => {
        setIsApplyModalOpen(false);
        setApplicationSuccess(false);
        setAppMessage('');
        setAppHours(0);
      }, 2000);
    } catch (error) {
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading || !data) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="animate-spin text-orange-600" size={32} />
      </div>
    );
  }

  const { detail, team, comments } = data;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
      {/* Navigation */}
      <button 
        onClick={onBack}
        className="flex items-center gap-2 text-slate-500 hover:text-orange-600 mb-6 transition-colors group"
      >
        <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
        Back to Opportunities
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Header Card */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="h-48 w-full bg-slate-200 relative">
              <img src={detail.imageUrl} alt={detail.title} className="w-full h-full object-cover" />
              <div className="absolute top-4 right-4 flex gap-2">
                {detail.urgency === 'High' && (
                  <span className="bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm flex items-center gap-1">
                    <AlertCircle size={12} /> Urgent
                  </span>
                )}
                <span className="bg-white/90 backdrop-blur text-slate-700 text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                  {detail.matchScore}% Match
                </span>
              </div>
            </div>
            
            <div className="p-6 md:p-8">
              <div className="flex justify-between items-start mb-4">
                <div>
                   <h1 className="text-2xl md:text-3xl font-bold text-slate-900 mb-2">{detail.title}</h1>
                   <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500">
                      <span className="flex items-center gap-1"><MapPin size={16} /> {detail.location}</span>
                      <span className="flex items-center gap-1"><Clock size={16} /> {detail.hoursEstimate} Hours Estimate</span>
                      <span className="flex items-center gap-1"><Calendar size={16} /> Due {detail.date}</span>
                   </div>
                </div>
                <button className="text-slate-400 hover:text-red-500 transition-colors p-2 bg-slate-50 rounded-full">
                   <Heart size={20} />
                </button>
              </div>

              <div className="flex items-center gap-3 py-4 border-t border-slate-100 mt-6">
                <img src={detail.host.avatarUrl} alt={detail.host.name} className="w-10 h-10 rounded-full" />
                <div>
                  <p className="text-sm font-bold text-slate-800">{detail.host.name}</p>
                  <p className="text-xs text-slate-500">{detail.host.organization}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Tabs Navigation */}
          <div className="border-b border-slate-200">
            <nav className="flex space-x-8">
              {['overview', 'team', 'discussion'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab as any)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === tab
                      ? 'border-orange-500 text-orange-600'
                      : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
                  }`}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </nav>
          </div>

          {/* Tab Content */}
          <div className="min-h-[300px]">
            {activeTab === 'overview' && (
              <div className="space-y-8 animate-fade-in">
                <section>
                  <h3 className="text-lg font-bold text-slate-900 mb-3">About the Task</h3>
                  <p className="text-slate-600 leading-relaxed whitespace-pre-line">{detail.fullDescription}</p>
                </section>

                <section>
                  <h3 className="text-lg font-bold text-slate-900 mb-3">Responsibilities</h3>
                  <ul className="space-y-2">
                    {detail.responsibilities.map((req, i) => (
                      <li key={i} className="flex items-start gap-2 text-slate-600">
                        <CheckCircle size={18} className="text-green-500 mt-0.5 shrink-0" />
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </section>

                <section>
                  <h3 className="text-lg font-bold text-slate-900 mb-3">Skills & Prerequisites</h3>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {detail.skills.map(skill => (
                      <span key={skill} className="bg-orange-50 text-orange-700 px-3 py-1 rounded-full text-sm font-medium">
                        {skill}
                      </span>
                    ))}
                  </div>
                  <ul className="list-disc list-inside text-slate-600 text-sm space-y-1 pl-2">
                    {detail.prerequisites.map((req, i) => (
                      <li key={i}>{req}</li>
                    ))}
                  </ul>
                </section>

                {detail.trainingResources.length > 0 && (
                  <section className="bg-blue-50 p-5 rounded-xl border border-blue-100">
                    <h3 className="text-sm font-bold text-blue-900 mb-2">Suggested Training</h3>
                    <div className="space-y-2">
                      {detail.trainingResources.map((res, i) => (
                        <a key={i} href={res.url} className="block text-blue-600 hover:underline text-sm flex items-center gap-2">
                          <div className="w-1.5 h-1.5 bg-blue-400 rounded-full"></div> {res.title}
                        </a>
                      ))}
                    </div>
                  </section>
                )}
              </div>
            )}

            {activeTab === 'team' && (
              <div className="space-y-6 animate-fade-in">
                <h3 className="text-lg font-bold text-slate-900">Meet the Team</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {team.map(member => (
                    <div key={member.id} className="flex items-center gap-4 p-4 bg-white border border-slate-200 rounded-xl hover:shadow-sm transition-shadow">
                      <img src={member.avatarUrl} alt={member.name} className="w-12 h-12 rounded-full" />
                      <div>
                        <h4 className="font-bold text-slate-800">{member.name}</h4>
                        <span className={`text-xs px-2 py-0.5 rounded-full ${member.isLeader ? 'bg-purple-100 text-purple-700' : 'bg-slate-100 text-slate-600'}`}>
                          {member.role}
                        </span>
                      </div>
                    </div>
                  ))}
                  
                  {/* Join placeholder */}
                  <div className="flex items-center justify-center gap-2 p-4 border-2 border-dashed border-slate-200 rounded-xl text-slate-400">
                    <User size={20} />
                    <span>3 spots remaining</span>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'discussion' && (
              <div className="space-y-6 animate-fade-in">
                 <h3 className="text-lg font-bold text-slate-900">Q & A</h3>
                 <div className="space-y-4">
                    {comments.map(comment => (
                       <div key={comment.id} className="flex gap-4">
                          <img src={comment.userAvatar} alt={comment.userName} className="w-10 h-10 rounded-full" />
                          <div className="bg-slate-50 p-4 rounded-xl rounded-tl-none flex-1">
                             <div className="flex justify-between items-center mb-1">
                                <span className="font-bold text-sm text-slate-800">{comment.userName}</span>
                                <span className="text-xs text-slate-400">{comment.timestamp}</span>
                             </div>
                             <p className="text-slate-600 text-sm">{comment.text}</p>
                          </div>
                       </div>
                    ))}
                 </div>
                 <div className="flex gap-2 mt-4">
                    <img src="https://picsum.photos/100/100" className="w-8 h-8 rounded-full" />
                    <div className="flex-1 relative">
                       <input 
                         type="text" 
                         placeholder="Ask a question..." 
                         className="w-full bg-slate-100 border-none rounded-full px-4 py-2 text-sm focus:ring-2 focus:ring-orange-500 outline-none"
                       />
                       <button className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-orange-600 hover:bg-orange-100 rounded-full">
                          <Send size={16} />
                       </button>
                    </div>
                 </div>
              </div>
            )}
          </div>
        </div>

        {/* Sidebar Actions */}
        <div className="lg:col-span-1">
          <div className="sticky top-24 space-y-4">
            <div className="bg-white p-6 rounded-2xl shadow-lg border border-orange-100">
              <h3 className="font-bold text-slate-900 mb-2">Interested in serving?</h3>
              <p className="text-sm text-slate-500 mb-6">Join the team and contribute your skills to this cause.</p>
              
              <button 
                onClick={() => setIsApplyModalOpen(true)}
                className="w-full py-3 bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 text-white rounded-xl font-bold shadow-md transform transition-all hover:-translate-y-1 mb-3"
              >
                Apply Now
              </button>
              
              <div className="flex gap-2">
                <button className="flex-1 py-2 border border-slate-200 rounded-lg text-slate-600 font-medium hover:bg-slate-50 flex items-center justify-center gap-2 text-sm">
                  <Share2 size={16} /> Share
                </button>
                <button className="flex-1 py-2 border border-slate-200 rounded-lg text-slate-600 font-medium hover:bg-slate-50 flex items-center justify-center gap-2 text-sm">
                  <Flag size={16} /> Report
                </button>
              </div>
            </div>

            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200">
              <h4 className="font-bold text-slate-800 text-sm mb-3">Volunteer Commitment</h4>
              <ul className="text-xs text-slate-500 space-y-2">
                <li className="flex gap-2">
                   <div className="w-1.5 h-1.5 bg-orange-400 rounded-full mt-1.5"></div>
                   <span>Respect the team guidelines and deadlines.</span>
                </li>
                <li className="flex gap-2">
                   <div className="w-1.5 h-1.5 bg-orange-400 rounded-full mt-1.5"></div>
                   <span>Communicate proactively if you cannot finish a task.</span>
                </li>
                <li className="flex gap-2">
                   <div className="w-1.5 h-1.5 bg-orange-400 rounded-full mt-1.5"></div>
                   <span>Maintain the sanctity of the spiritual content.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Apply Modal */}
      {isApplyModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden animate-scale-in">
            <div className="bg-slate-50 px-6 py-4 border-b border-slate-100 flex justify-between items-center">
              <h3 className="font-bold text-lg text-slate-800">Apply for Task</h3>
              <button onClick={() => setIsApplyModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X size={20} />
              </button>
            </div>
            
            {applicationSuccess ? (
              <div className="p-12 text-center">
                <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle size={32} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">Application Sent!</h3>
                <p className="text-slate-500">The coordinator will review your application and get back to you shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleApply} className="p-6 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Availability (Hours/Week)</label>
                  <input 
                    type="number" 
                    min="1" 
                    required
                    value={appHours}
                    onChange={(e) => setAppHours(parseInt(e.target.value))}
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-orange-500/20"
                    placeholder="e.g. 5" 
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Message to Coordinator</label>
                  <textarea 
                    rows={4}
                    required
                    value={appMessage}
                    onChange={(e) => setAppMessage(e.target.value)}
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-orange-500/20 resize-none"
                    placeholder="Briefly mention why you are a good fit for this task..."
                  />
                </div>
                <div className="bg-blue-50 p-3 rounded-lg flex gap-2 items-start text-xs text-blue-800">
                  <AlertCircle size={14} className="mt-0.5 shrink-0" />
                  <p>By applying, you agree to share your profile and contact details with the task coordinator.</p>
                </div>
                <div className="pt-2">
                  <button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="w-full py-3 bg-orange-600 text-white rounded-xl font-bold hover:bg-orange-700 transition-colors flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? <Loader2 className="animate-spin" size={20} /> : <Send size={20} />}
                    Submit Application
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
