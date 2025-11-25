
import React, { useState, useEffect } from 'react';
import { 
  User, Lock, Bell, Smartphone, LogOut, Save, Shield, CheckCircle, 
  AlertTriangle, Eye, EyeOff, Mail, Globe, Loader2, Monitor, Smartphone as PhoneIcon
} from 'lucide-react';
import { AccountSettings, UserSession } from '../types';
import { ACCOUNT_SETTINGS_MOCK } from '../mocks/accountSettingsData';

export const AccountSettingsPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'profile' | 'security' | 'notifications' | 'sessions'>('profile');
  const [settings, setSettings] = useState<AccountSettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Password Form State
  const [passwordForm, setPasswordForm] = useState({ current: '', new: '', confirm: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [passwordErrors, setPasswordErrors] = useState<string[]>([]);

  useEffect(() => {
    // Simulate API fetch: GET /api/users/:id/settings
    setTimeout(() => {
      setSettings(ACCOUNT_SETTINGS_MOCK);
      setLoading(false);
    }, 600);
  }, []);

  const handleSave = async () => {
    setSaving(true);
    // Simulate API update: PATCH /api/users/:id/settings
    setTimeout(() => {
      setSaving(false);
      alert('Settings updated successfully!');
    }, 1000);
  };

  const handleRevokeSession = (sessionId: string) => {
    if (!settings) return;
    setSettings({
      ...settings,
      sessions: settings.sessions.filter(s => s.id !== sessionId)
    });
  };

  const validatePassword = (pass: string) => {
    const errors = [];
    if (pass.length < 12) errors.push("At least 12 characters");
    if (!/\d/.test(pass)) errors.push("At least one number");
    if (!/[!@#$%^&*]/.test(pass)) errors.push("At least one symbol (!@#$%^&*)");
    return errors;
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setPasswordForm({ ...passwordForm, new: val });
    setPasswordErrors(validatePassword(val));
  };

  const getPasswordStrength = () => {
    if (!passwordForm.new) return 0;
    const errors = validatePassword(passwordForm.new);
    if (errors.length === 0) return 3; // Strong
    if (errors.length === 1) return 2; // Medium
    return 1; // Weak
  };

  const strength = getPasswordStrength();

  if (loading || !settings) return <div className="h-screen flex items-center justify-center"><Loader2 className="animate-spin text-orange-600" size={32} /></div>;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-24 animate-fade-in">
      <h1 className="text-2xl font-bold text-slate-900 mb-6">Account Settings</h1>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Sidebar Navigation */}
        <div className="lg:col-span-1">
          <nav className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            {[
              { id: 'profile', label: 'Profile Info', icon: User },
              { id: 'security', label: 'Security', icon: Shield },
              { id: 'notifications', label: 'Notifications', icon: Bell },
              { id: 'sessions', label: 'Devices', icon: Monitor },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium transition-colors border-l-4 ${
                  activeTab === tab.id 
                    ? 'bg-orange-50 text-orange-700 border-orange-500' 
                    : 'bg-white text-slate-600 border-transparent hover:bg-slate-50'
                }`}
              >
                <tab.icon size={18} />
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3 space-y-6">
          
          {/* PROFILE TAB */}
          {activeTab === 'profile' && (
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 animate-fade-in">
              <h2 className="text-lg font-bold text-slate-800 mb-4">Personal Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
                  <input 
                    type="text" 
                    value={settings.personalInfo.name}
                    onChange={e => setSettings({...settings, personalInfo: {...settings.personalInfo, name: e.target.value}})}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-orange-500/20 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
                  <input 
                    type="email" 
                    value={settings.personalInfo.email}
                    onChange={e => setSettings({...settings, personalInfo: {...settings.personalInfo, email: e.target.value}})}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-orange-500/20 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Phone Number</label>
                  <input 
                    type="tel" 
                    value={settings.personalInfo.phone}
                    onChange={e => setSettings({...settings, personalInfo: {...settings.personalInfo, phone: e.target.value}})}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-orange-500/20 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Language</label>
                  <select 
                    value={settings.personalInfo.language}
                    onChange={e => setSettings({...settings, personalInfo: {...settings.personalInfo, language: e.target.value}})}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm outline-none"
                  >
                    <option value="English">English</option>
                    <option value="Hindi">Hindi</option>
                    <option value="Telugu">Telugu</option>
                    <option value="Spanish">Spanish</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Timezone</label>
                  <select 
                    value={settings.personalInfo.timezone}
                    onChange={e => setSettings({...settings, personalInfo: {...settings.personalInfo, timezone: e.target.value}})}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm outline-none"
                  >
                    <option value="IST (UTC+05:30)">IST (UTC+05:30)</option>
                    <option value="PST (UTC-08:00)">PST (UTC-08:00)</option>
                    <option value="EST (UTC-05:00)">EST (UTC-05:00)</option>
                    <option value="GMT (UTC+00:00)">GMT (UTC+00:00)</option>
                  </select>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-100">
                <h3 className="text-sm font-bold text-slate-800 mb-4">Connected Accounts</h3>
                <div className="space-y-3">
                  {settings.connectedAccounts.map(acc => (
                    <div key={acc.provider} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-100">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm font-bold text-slate-600">
                          {acc.provider[0]}
                        </div>
                        <div>
                          <div className="font-medium text-slate-800 text-sm">{acc.provider}</div>
                          {acc.email && <div className="text-xs text-slate-500">{acc.email}</div>}
                        </div>
                      </div>
                      <button 
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                          acc.connected 
                            ? 'bg-red-50 text-red-600 hover:bg-red-100' 
                            : 'bg-slate-900 text-white hover:bg-slate-800'
                        }`}
                      >
                        {acc.connected ? 'Disconnect' : 'Connect'}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* SECURITY TAB */}
          {activeTab === 'security' && (
            <div className="space-y-6 animate-fade-in">
              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                <h2 className="text-lg font-bold text-slate-800 mb-4">Change Password</h2>
                <div className="space-y-4 max-w-md">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Current Password</label>
                    <input 
                      type="password" 
                      className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">New Password</label>
                    <div className="relative">
                      <input 
                        type={showPassword ? "text" : "password"}
                        value={passwordForm.new}
                        onChange={handlePasswordChange}
                        className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm outline-none"
                      />
                      <button 
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                      >
                        {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </div>
                    {/* Strength Meter */}
                    {passwordForm.new && (
                      <div className="mt-2">
                        <div className="flex gap-1 h-1 mb-1">
                          <div className={`flex-1 rounded-full ${strength >= 1 ? 'bg-red-500' : 'bg-slate-200'}`}></div>
                          <div className={`flex-1 rounded-full ${strength >= 2 ? 'bg-orange-500' : 'bg-slate-200'}`}></div>
                          <div className={`flex-1 rounded-full ${strength >= 3 ? 'bg-green-500' : 'bg-slate-200'}`}></div>
                        </div>
                        <p className="text-xs text-slate-500">
                          {strength === 3 ? 'Strong password' : 'Password too weak'}
                        </p>
                        {passwordErrors.length > 0 && (
                          <ul className="text-xs text-red-500 mt-1 list-disc pl-4">
                            {passwordErrors.map((err, i) => <li key={i}>{err}</li>)}
                          </ul>
                        )}
                      </div>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Confirm New Password</label>
                    <input 
                      type="password" 
                      value={passwordForm.confirm}
                      onChange={e => setPasswordForm({...passwordForm, confirm: e.target.value})}
                      className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm outline-none"
                    />
                  </div>
                  <button className="px-4 py-2 bg-slate-900 text-white rounded-lg text-sm font-bold hover:bg-slate-800">
                    Update Password
                  </button>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h2 className="text-lg font-bold text-slate-800">Two-Factor Authentication</h2>
                    <p className="text-sm text-slate-500">Add an extra layer of security to your account.</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input 
                      type="checkbox" 
                      checked={settings.security.twoFactorEnabled} 
                      onChange={e => setSettings({...settings, security: {...settings.security, twoFactorEnabled: e.target.checked}})}
                      className="sr-only peer" 
                    />
                    <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-orange-600"></div>
                  </label>
                </div>
                {settings.security.twoFactorEnabled && (
                  <div className="bg-blue-50 p-4 rounded-lg flex gap-3 items-start text-sm text-blue-800">
                    <Shield size={16} className="mt-0.5 shrink-0" />
                    <div>
                      <p className="font-bold">2FA is enabled.</p>
                      <p>You will receive a code via SMS/Email when logging in from a new device.</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* NOTIFICATIONS TAB */}
          {activeTab === 'notifications' && (
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 animate-fade-in">
              <h2 className="text-lg font-bold text-slate-800 mb-6">Notification Preferences</h2>
              
              <div className="space-y-6">
                {/* Email */}
                <div className="space-y-3">
                  <h3 className="text-sm font-bold text-slate-500 uppercase flex items-center gap-2">
                    <Mail size={16} /> Email Notifications
                  </h3>
                  {Object.entries(settings.notifications.email).map(([key, val]) => (
                    <div key={`email-${key}`} className="flex items-center justify-between py-2">
                      <span className="text-sm text-slate-700 capitalize">{key.replace(/([A-Z])/g, ' $1')}</span>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input 
                          type="checkbox" 
                          checked={val} 
                          onChange={() => {}} 
                          className="sr-only peer" 
                        />
                        <div className="w-9 h-5 bg-slate-200 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-orange-600"></div>
                      </label>
                    </div>
                  ))}
                </div>

                <div className="h-px bg-slate-100"></div>

                {/* Push */}
                <div className="space-y-3">
                  <h3 className="text-sm font-bold text-slate-500 uppercase flex items-center gap-2">
                    <Bell size={16} /> Push Notifications
                  </h3>
                  {Object.entries(settings.notifications.push).map(([key, val]) => (
                    <div key={`push-${key}`} className="flex items-center justify-between py-2">
                      <span className="text-sm text-slate-700 capitalize">{key.replace(/([A-Z])/g, ' $1')}</span>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input 
                          type="checkbox" 
                          checked={val} 
                          onChange={() => {}} 
                          className="sr-only peer" 
                        />
                        <div className="w-9 h-5 bg-slate-200 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-orange-600"></div>
                      </label>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* SESSIONS TAB */}
          {activeTab === 'sessions' && (
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 animate-fade-in">
              <h2 className="text-lg font-bold text-slate-800 mb-4">Active Sessions</h2>
              <p className="text-sm text-slate-500 mb-6">Manage the devices where you are currently logged in.</p>
              
              <div className="space-y-4">
                {settings.sessions.map(session => (
                  <div key={session.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-200">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-slate-500 shadow-sm">
                        {session.device.toLowerCase().includes('phone') ? <Smartphone size={20} /> : <Monitor size={20} />}
                      </div>
                      <div>
                        <div className="font-bold text-slate-800 text-sm flex items-center gap-2">
                          {session.device}
                          {session.isCurrent && <span className="text-[10px] bg-green-100 text-green-700 px-1.5 rounded border border-green-200">This Device</span>}
                        </div>
                        <div className="text-xs text-slate-500">
                          {session.browser} • {session.location}
                        </div>
                        <div className="text-xs text-slate-400 mt-0.5">Active: {session.lastActive}</div>
                      </div>
                    </div>
                    {!session.isCurrent && (
                      <button 
                        onClick={() => handleRevokeSession(session.id)}
                        className="text-red-500 hover:text-red-700 text-xs font-bold border border-red-200 bg-white px-3 py-1.5 rounded-lg hover:bg-red-50 transition-colors"
                      >
                        Revoke
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Footer Save Actions */}
          <div className="flex justify-end pt-4">
            <button 
              onClick={handleSave}
              disabled={saving}
              className="px-6 py-3 bg-slate-900 text-white rounded-xl font-bold shadow-lg hover:bg-slate-800 transition-colors flex items-center gap-2 disabled:opacity-70"
            >
              {saving ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />}
              Save Changes
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};
