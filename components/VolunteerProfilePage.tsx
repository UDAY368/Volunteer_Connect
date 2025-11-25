
import React, { useState, useEffect } from 'react';
import { 
  User, MapPin, Star, Globe, Clock, Shield, Award, Edit2, 
  Save, X, Upload, CheckCircle, Eye, EyeOff, Loader2 
} from 'lucide-react';
import { UserProfile, Skill, AvailabilityGrid, Certification } from '../types';
import { MOCK_USER_PROFILE } from '../mocks/profilePageData';

// Helper for simulating API calls
const fetchProfile = async (id: string): Promise<UserProfile> => {
  return new Promise(resolve => setTimeout(() => resolve(MOCK_USER_PROFILE), 500));
};

const updateProfile = async (id: string, data: Partial<UserProfile>): Promise<UserProfile> => {
  return new Promise(resolve => setTimeout(() => resolve({ ...MOCK_USER_PROFILE, ...data }), 800));
};

export const VolunteerProfilePage: React.FC = () => {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [isPreview, setIsPreview] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [activeTab, setActiveTab] = useState<'about' | 'skills' | 'certs' | 'activity' | 'privacy'>('about');

  // Form State
  const [formData, setFormData] = useState<UserProfile | null>(null);
  const [newSkill, setNewSkill] = useState('');
  const [newSkillLevel, setNewSkillLevel] = useState<number>(1);

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    setIsLoading(true);
    const data = await fetchProfile('u1');
    setProfile(data);
    setFormData(data);
    setIsLoading(false);
  };

  const handleSave = async () => {
    if (!formData) return;
    setIsSaving(true);
    try {
      const updated = await updateProfile('u1', formData);
      setProfile(updated);
      setIsEditing(false);
    } catch (e) {
      console.error(e);
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancel = () => {
    setFormData(profile);
    setIsEditing(false);
  };

  const toggleAvailability = (day: string, slot: string) => {
    if (!formData) return;
    const key = `${day}-${slot}`;
    const newAvailability = { ...formData.availability };
    if (newAvailability[key]) {
      delete newAvailability[key];
    } else {
      newAvailability[key] = true;
    }
    setFormData({ ...formData, availability: newAvailability });
  };

  const addSkill = () => {
    if (newSkill && formData) {
      setFormData({
        ...formData,
        skills: [...formData.skills, { name: newSkill, level: newSkillLevel as 1|2|3|4|5 }]
      });
      setNewSkill('');
      setNewSkillLevel(1);
    }
  };

  const removeSkill = (index: number) => {
    if (formData) {
      const newSkills = [...formData.skills];
      newSkills.splice(index, 1);
      setFormData({ ...formData, skills: newSkills });
    }
  };

  if (isLoading || !profile || !formData) return <div className="h-96 flex items-center justify-center"><Loader2 className="animate-spin text-orange-600" size={32}/></div>;

  const DAYS = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];
  const SLOTS = ['morning', 'afternoon', 'evening'];

  return (
    <div className="max-w-5xl mx-auto p-4 md:p-8 space-y-6 pb-24">
      {/* Header */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 relative overflow-hidden">
        {isPreview && (
          <div className="absolute top-0 left-0 w-full bg-slate-900 text-white text-center py-1 text-xs font-bold z-10">
            PREVIEW MODE: This is how your public profile looks
          </div>
        )}
        
        <div className="flex flex-col md:flex-row gap-6 items-start md:items-center relative z-0 mt-2">
          <div className="relative group">
            <img 
              src={formData.avatarUrl} 
              alt={formData.fullName} 
              className="w-24 h-24 md:w-32 md:h-32 rounded-full border-4 border-slate-100 object-cover"
            />
            {isEditing && (
              <button className="absolute bottom-0 right-0 p-2 bg-slate-900 text-white rounded-full hover:bg-slate-700 transition-colors">
                <Upload size={14} />
              </button>
            )}
          </div>
          
          <div className="flex-1">
            <div className="flex flex-col md:flex-row md:items-center gap-2 mb-2">
              {isEditing ? (
                <input 
                  type="text" 
                  value={formData.fullName}
                  onChange={e => setFormData({...formData, fullName: e.target.value})}
                  className="text-2xl font-bold text-slate-900 border-b border-slate-300 focus:border-orange-500 outline-none bg-transparent"
                />
              ) : (
                <h1 className="text-2xl md:text-3xl font-bold text-slate-900">{profile.fullName}</h1>
              )}
              {profile.role === 'VOLUNTEER' && <span className="bg-orange-100 text-orange-700 text-xs px-2 py-1 rounded-full font-bold self-start">Sevak</span>}
            </div>
            
            <div className="flex flex-wrap gap-4 text-sm text-slate-500 mb-4">
              <div className="flex items-center gap-1">
                <MapPin size={16} />
                {isEditing ? (
                  <input 
                    value={formData.location}
                    onChange={e => setFormData({...formData, location: e.target.value})}
                    className="border-b border-slate-300 outline-none bg-transparent"
                  />
                ) : profile.location}
              </div>
              <div className="flex items-center gap-1">
                <Star size={16} className="text-amber-400 fill-current" />
                <span className="font-bold text-slate-700">{profile.reputation}</span> Reputation
              </div>
              <div className="flex items-center gap-1">
                <Globe size={16} />
                {profile.timezone}
              </div>
            </div>
          </div>

          <div className="flex gap-2 self-start md:self-center">
            {!isEditing ? (
              <>
                <button 
                  onClick={() => setIsPreview(!isPreview)}
                  className="px-4 py-2 border border-slate-200 rounded-lg text-slate-600 font-medium hover:bg-slate-50 flex items-center gap-2"
                >
                  {isPreview ? <EyeOff size={16} /> : <Eye size={16} />} 
                  {isPreview ? 'Exit Preview' : 'Preview Public'}
                </button>
                <button 
                  onClick={() => setIsEditing(true)}
                  className="px-4 py-2 bg-slate-900 text-white rounded-lg font-medium hover:bg-slate-800 transition-colors flex items-center gap-2"
                >
                  <Edit2 size={16} /> Edit Profile
                </button>
              </>
            ) : (
              <>
                <button 
                  onClick={handleCancel}
                  className="px-4 py-2 border border-slate-200 rounded-lg text-slate-600 font-medium hover:bg-slate-50 flex items-center gap-2"
                >
                  <X size={16} /> Cancel
                </button>
                <button 
                  onClick={handleSave}
                  disabled={isSaving}
                  className="px-4 py-2 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition-colors flex items-center gap-2"
                >
                  {isSaving ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />} Save Changes
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Main Content Tabs */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Navigation Sidebar */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden h-fit">
          <div className="flex flex-row md:flex-col overflow-x-auto md:overflow-visible">
            {[
              { id: 'about', label: 'About Me', icon: <User size={18} /> },
              { id: 'skills', label: 'Skills & Availability', icon: <Clock size={18} /> },
              { id: 'certs', label: 'Certifications', icon: <Award size={18} /> },
              { id: 'activity', label: 'Activity Log', icon: <CheckCircle size={18} /> },
              { id: 'privacy', label: 'Privacy', icon: <Shield size={18} /> },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-3 px-4 py-3 md:py-4 text-sm font-medium transition-colors whitespace-nowrap ${
                  activeTab === tab.id 
                    ? 'bg-orange-50 text-orange-700 border-b-2 md:border-b-0 md:border-l-4 border-orange-500' 
                    : 'text-slate-600 hover:bg-slate-50 border-b-2 md:border-b-0 md:border-l-4 border-transparent'
                }`}
              >
                {tab.icon} {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Content Area */}
        <div className="md:col-span-3 space-y-6">
          
          {/* About Tab */}
          {activeTab === 'about' && (
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
              <h3 className="text-lg font-bold text-slate-900 mb-4">About Me</h3>
              {isEditing ? (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Bio</label>
                    <textarea 
                      value={formData.about}
                      onChange={e => setFormData({...formData, about: e.target.value})}
                      rows={4}
                      className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-orange-500/20 outline-none resize-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Languages Spoken</label>
                    <input 
                      value={formData.languages.join(', ')}
                      onChange={e => setFormData({...formData, languages: e.target.value.split(',').map(s => s.trim())})}
                      className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg outline-none"
                      placeholder="English, Hindi, Telugu..."
                    />
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <p className="text-slate-600 leading-relaxed">{profile.about}</p>
                  <div className="flex flex-wrap gap-2">
                    {profile.languages.map(lang => (
                      <span key={lang} className="bg-slate-100 text-slate-600 px-3 py-1 rounded-full text-xs font-medium">
                        {lang}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Skills & Availability Tab */}
          {activeTab === 'skills' && (
            <div className="space-y-6">
              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                <h3 className="text-lg font-bold text-slate-900 mb-4">Skills</h3>
                
                <div className="flex flex-wrap gap-3 mb-4">
                  {formData.skills.map((skill, idx) => (
                    <div key={idx} className="bg-orange-50 border border-orange-100 text-orange-800 px-3 py-1.5 rounded-lg flex items-center gap-2">
                      <div>
                        <span className="font-semibold text-sm">{skill.name}</span>
                        <div className="flex gap-0.5 mt-0.5">
                          {[1,2,3,4,5].map(l => (
                             <div key={l} className={`w-1.5 h-1.5 rounded-full ${l <= skill.level ? 'bg-orange-500' : 'bg-orange-200'}`}></div>
                          ))}
                        </div>
                      </div>
                      {isEditing && (
                        <button onClick={() => removeSkill(idx)} className="hover:text-red-600"><X size={14}/></button>
                      )}
                    </div>
                  ))}
                </div>

                {isEditing && (
                  <div className="flex gap-2">
                    <input 
                      value={newSkill}
                      onChange={e => setNewSkill(e.target.value)}
                      placeholder="Add new skill..."
                      className="flex-1 p-2 bg-slate-50 border border-slate-200 rounded-lg outline-none text-sm"
                    />
                    <select 
                      value={newSkillLevel}
                      onChange={e => setNewSkillLevel(parseInt(e.target.value))}
                      className="p-2 bg-slate-50 border border-slate-200 rounded-lg outline-none text-sm"
                    >
                      <option value={1}>Beginner</option>
                      <option value={3}>Intermediate</option>
                      <option value={5}>Expert</option>
                    </select>
                    <button onClick={addSkill} className="px-4 py-2 bg-slate-900 text-white rounded-lg text-sm font-medium">Add</button>
                  </div>
                )}
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                <h3 className="text-lg font-bold text-slate-900 mb-4">Weekly Availability</h3>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[500px]">
                    <thead>
                      <tr>
                        <th className="text-left text-xs font-semibold text-slate-500 uppercase pb-3">Day</th>
                        {SLOTS.map(slot => (
                          <th key={slot} className="text-center text-xs font-semibold text-slate-500 uppercase pb-3">{slot}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {DAYS.map(day => (
                        <tr key={day} className="border-t border-slate-50">
                          <td className="py-3 text-sm font-medium text-slate-700 capitalize">{day}</td>
                          {SLOTS.map(slot => {
                            const isAvailable = formData.availability[`${day}-${slot}`];
                            return (
                              <td key={slot} className="py-2 px-2 text-center">
                                <button
                                  disabled={!isEditing}
                                  onClick={() => toggleAvailability(day, slot)}
                                  className={`w-full py-2 rounded-md text-xs font-bold transition-all ${
                                    isAvailable 
                                      ? 'bg-green-100 text-green-700 border border-green-200' 
                                      : 'bg-slate-50 text-slate-400 border border-slate-100 hover:bg-slate-100'
                                  } ${!isEditing && !isAvailable ? 'opacity-50' : ''}`}
                                >
                                  {isAvailable ? 'Available' : '-'}
                                </button>
                              </td>
                            );
                          })}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Activity Tab */}
          {activeTab === 'activity' && (
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
               <div className="grid grid-cols-3 gap-4 mb-8">
                 <div className="bg-indigo-50 p-4 rounded-xl text-center">
                    <div className="text-2xl font-bold text-indigo-600">42</div>
                    <div className="text-xs text-indigo-400 uppercase font-bold tracking-wider">Hours</div>
                 </div>
                 <div className="bg-green-50 p-4 rounded-xl text-center">
                    <div className="text-2xl font-bold text-green-600">12</div>
                    <div className="text-xs text-green-400 uppercase font-bold tracking-wider">Tasks</div>
                 </div>
                 <div className="bg-orange-50 p-4 rounded-xl text-center">
                    <div className="text-2xl font-bold text-orange-600">5</div>
                    <div className="text-xs text-orange-400 uppercase font-bold tracking-wider">Badges</div>
                 </div>
               </div>

               <h3 className="text-lg font-bold text-slate-900 mb-4">Recent History</h3>
               <div className="space-y-4">
                 {profile.recentActivity.map(log => (
                   <div key={log.id} className="flex items-center justify-between p-4 border border-slate-100 rounded-xl hover:bg-slate-50 transition-colors">
                     <div className="flex items-center gap-3">
                       <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                         <CheckCircle size={18} />
                       </div>
                       <div>
                         <h4 className="font-semibold text-slate-800 text-sm">{log.title}</h4>
                         <p className="text-xs text-slate-500">{log.date}</p>
                       </div>
                     </div>
                     <div className="text-right">
                       <span className="block text-sm font-bold text-slate-700">{log.hours} hrs</span>
                       <span className="text-xs text-green-600 font-medium">{log.status}</span>
                     </div>
                   </div>
                 ))}
               </div>
            </div>
          )}

          {/* Privacy Tab */}
          {activeTab === 'privacy' && (
             <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                <h3 className="text-lg font-bold text-slate-900 mb-6">Privacy Settings</h3>
                <div className="space-y-6">
                   <div className="flex items-center justify-between">
                      <div>
                         <h4 className="font-medium text-slate-800">Public Profile</h4>
                         <p className="text-sm text-slate-500">Allow others to find your profile in search.</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input 
                           type="checkbox" 
                           disabled={!isEditing}
                           checked={formData.privacy.showProfile}
                           onChange={e => setFormData({...formData, privacy: {...formData.privacy, showProfile: e.target.checked}})}
                           className="sr-only peer" 
                        />
                        <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-orange-600"></div>
                      </label>
                   </div>
                   <div className="flex items-center justify-between">
                      <div>
                         <h4 className="font-medium text-slate-800">Show Contact Info</h4>
                         <p className="text-sm text-slate-500">Display your email to Team Leaders.</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input 
                           type="checkbox" 
                           disabled={!isEditing}
                           checked={formData.privacy.showContact}
                           onChange={e => setFormData({...formData, privacy: {...formData.privacy, showContact: e.target.checked}})}
                           className="sr-only peer" 
                        />
                        <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-orange-600"></div>
                      </label>
                   </div>
                </div>
             </div>
          )}
          
          {/* Placeholder for Certs */}
          {activeTab === 'certs' && (
             <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 text-center py-12">
                <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-300">
                   <Award size={32} />
                </div>
                <h3 className="font-bold text-slate-700">No Certifications Uploaded</h3>
                <p className="text-slate-500 text-sm mt-2 mb-6">Upload your meditation or skill certificates here.</p>
                {isEditing && (
                   <button className="px-4 py-2 bg-slate-900 text-white rounded-lg text-sm font-medium hover:bg-slate-800">
                      Upload Certificate
                   </button>
                )}
             </div>
          )}

        </div>
      </div>
    </div>
  );
};
