
import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Search, 
  Users, 
  Settings, 
  Bell, 
  Menu, 
  LogOut,
  Map,
  BarChart3,
  Globe2,
  Trophy,
  Crown,
  Briefcase,
  Heart
} from 'lucide-react';
import { UserRole } from './types';
import { ROLE_LABELS, MOCK_OPPORTUNITIES, MOCK_USER_STATS } from './constants';
import { OpportunityCard } from './components/OpportunityCard';
import { DashboardStats } from './components/DashboardStats';
import { AISevaGuide } from './components/AISevaGuide';
import { HomePage } from './components/HomePage';
import { VolunteerProfilePage } from './components/VolunteerProfilePage';
import { DiscoverPage } from './components/DiscoverPage';
import { TaskDetailPage } from './components/TaskDetailPage';
import { MyContributionsPage } from './components/MyContributionsPage';
import { LeaderboardPage } from './components/LeaderboardPage';
import { EventsPage } from './components/EventsPage';
import { EventDetailPage } from './components/EventDetailPage';
import { TeamRosterPage } from './components/TeamRosterPage';
import { MasterPanelPage } from './components/MasterPanelPage';
import { OrganizerDashboardPage } from './components/OrganizerDashboardPage';
import { AdminDashboardPage } from './components/AdminDashboardPage';
import { DonorDashboardPage } from './components/DonorDashboardPage';
import { NotificationsPage } from './components/NotificationsPage';
import { OnboardingModal } from './components/OnboardingModal';
import { SignInModal } from './components/SignInModal';
import { AccountSettingsPage } from './components/AccountSettingsPage';

function App() {
  // Navigation State
  const [currentPage, setCurrentPage] = useState<'home' | 'app'>('home');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  
  // Auth & Modals
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [showSignIn, setShowSignIn] = useState(false);

  // App Dashboard State
  const [currentRole, setCurrentRole] = useState<UserRole>(UserRole.VOLUNTEER);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null);

  // Filter opportunities for demo purposes
  const opportunities = MOCK_OPPORTUNITIES;

  const handleSignInSuccess = () => {
    setIsLoggedIn(true);
    setShowSignIn(false);
    setCurrentPage('app'); // Go to dashboard after login
  };

  const handleOnboardingComplete = () => {
    setIsLoggedIn(true);
    setShowOnboarding(false);
    setCurrentPage('app'); // Go to dashboard after signup
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentPage('home');
    setActiveTab('dashboard');
  };

  const handleNavigate = (page: string) => {
    if (page === 'dashboard' || page === 'admin' || page === 'create-task') {
      if (!isLoggedIn) {
        setShowSignIn(true);
        return;
      }
      setCurrentPage('app');
      // If role is Donor, default to donor-dashboard
      if (currentRole === UserRole.DONOR) {
        setActiveTab('donor-dashboard');
      } else {
        setActiveTab('dashboard'); 
      }
      // If specific admin page requested
      if (page === 'admin') setActiveTab('analytics');

    } else if (page === 'home') {
      setCurrentPage('home');
    } else if (page === 'opportunities') {
      setCurrentPage('app');
      setActiveTab('opportunities');
    } else if (page === 'teams') {
      setCurrentPage('app');
      setActiveTab('teams');
    } else if (page === 'events') {
      setCurrentPage('app');
      setActiveTab('events');
    } else if (page === 'profile') {
      setCurrentPage('app');
      setActiveTab('profile');
    } else if (page === 'settings') {
      if (!isLoggedIn) { setShowSignIn(true); return; }
      setCurrentPage('app');
      setActiveTab('settings');
    } else if (page === 'log-hours' || page === 'my-impact') {
      if (!isLoggedIn) { setShowSignIn(true); return; }
      setCurrentPage('app');
      setActiveTab('my-impact');
    } else if (page === 'leaderboard') {
      setCurrentPage('app');
      setActiveTab('leaderboard');
    } else if (page === 'master-panel') {
      setCurrentPage('app');
      setActiveTab('master-panel');
    } else if (page === 'organizer-dashboard') {
      setCurrentPage('app');
      setActiveTab('organizer-dashboard');
    } else if (page === 'donate') {
      setCurrentPage('app');
      setActiveTab('donor-dashboard');
    } else if (page === 'notices') {
      if (!isLoggedIn) { setShowSignIn(true); return; }
      setCurrentPage('app');
      setActiveTab('notifications');
    } else {
      console.log("Navigating to:", page);
    }
  };

  const handleTaskClick = (id: string) => {
    setSelectedTaskId(id);
    setActiveTab('task-detail');
    window.scrollTo(0, 0);
  };

  const handleEventClick = (id: string) => {
    setSelectedEventId(id);
    setActiveTab('event-detail');
    window.scrollTo(0, 0);
  }

  // --- RENDER HOME PAGE ---
  if (currentPage === 'home') {
    return (
      <>
        <HomePage 
          userRole={isLoggedIn ? currentRole : undefined}
          onNavigate={handleNavigate}
          isLoggedIn={isLoggedIn}
          onSignInClick={() => setShowSignIn(true)}
          onSignUpClick={() => setShowOnboarding(true)}
          onLogout={handleLogout}
        />
        
        {/* Auth Modals */}
        <SignInModal 
          isOpen={showSignIn} 
          onClose={() => setShowSignIn(false)} 
          onSignIn={handleSignInSuccess}
          onSwitchToSignUp={() => { setShowSignIn(false); setShowOnboarding(true); }}
        />
        <OnboardingModal 
          isOpen={showOnboarding} 
          onClose={() => setShowOnboarding(false)} 
          onComplete={handleOnboardingComplete}
        />
        
        <AISevaGuide />
      </>
    );
  }

  // --- RENDER APP DASHBOARD ---
  
  const NavItem = ({ id, label, icon }: { id: string, label: string, icon: React.ReactNode }) => (
    <button
      onClick={() => {
        setActiveTab(id);
        setSidebarOpen(false);
        if (id !== 'task-detail') setSelectedTaskId(null);
        if (id !== 'event-detail') setSelectedEventId(null);
      }}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
        activeTab === id || (id === 'events' && activeTab === 'event-detail')
          ? 'bg-orange-50 text-orange-700' 
          : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
      }`}
    >
      {icon}
      {label}
    </button>
  );

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row">
      
      {/* Global Modals (Needed if triggered from sidebar logout -> home -> login) */}
      <SignInModal 
        isOpen={showSignIn} 
        onClose={() => setShowSignIn(false)} 
        onSignIn={handleSignInSuccess}
        onSwitchToSignUp={() => { setShowSignIn(false); setShowOnboarding(true); }}
      />
      <OnboardingModal 
        isOpen={showOnboarding} 
        onClose={() => setShowOnboarding(false)} 
        onComplete={handleOnboardingComplete}
      />

      {/* Mobile Header */}
      <header className="md:hidden bg-white border-b border-slate-200 p-4 flex items-center justify-between sticky top-0 z-40">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => setCurrentPage('home')}>
          <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-amber-500 rounded-lg flex items-center justify-center text-white font-bold">V</div>
          <span className="font-bold text-slate-800">Volunteer Connect</span>
        </div>
        <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2 text-slate-600">
          <Menu size={24} />
        </button>
      </header>

      {/* Sidebar Navigation */}
      <aside 
        className={`fixed md:sticky top-0 left-0 h-screen w-64 bg-white border-r border-slate-200 transform transition-transform duration-300 ease-in-out z-50 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        <div className="p-6">
          <div className="flex items-center gap-3 mb-8 cursor-pointer" onClick={() => setCurrentPage('home')}>
            <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-amber-500 rounded-xl flex items-center justify-center text-white text-xl font-bold shadow-sm">
              VC
            </div>
            <div>
              <h1 className="font-bold text-slate-800 leading-tight">Volunteer<br/>Connect</h1>
            </div>
          </div>

          <div className="mb-6">
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 block">
              View As
            </label>
            <select 
              value={currentRole}
              onChange={(e) => setCurrentRole(e.target.value as UserRole)}
              className="w-full text-sm p-2 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-orange-500/20 text-slate-700"
            >
              {Object.entries(ROLE_LABELS).map(([role, label]) => (
                <option key={role} value={role}>{label}</option>
              ))}
            </select>
          </div>

          <nav className="space-y-1">
            <NavItem id="dashboard" label="Dashboard" icon={<LayoutDashboard size={20} />} />
            
            {currentRole === UserRole.MASTER && (
               <NavItem id="master-panel" label="Master's Panel" icon={<Crown size={20} />} />
            )}

            {(currentRole === UserRole.EVENT_ORGANIZER || currentRole === UserRole.ADMIN) && (
               <NavItem id="organizer-dashboard" label="Organizer Dashboard" icon={<Briefcase size={20} />} />
            )}

            {currentRole === UserRole.DONOR && (
               <NavItem id="donor-dashboard" label="Donor Impact" icon={<Heart size={20} />} />
            )}

            <NavItem id="opportunities" label="Find Seva" icon={<Search size={20} />} />
            <NavItem id="events" label="Global Events" icon={<Globe2 size={20} />} />
            <NavItem id="my-impact" label="My Workbench" icon={<BarChart3 size={20} />} />
            <NavItem id="leaderboard" label="Leaderboard" icon={<Trophy size={20} />} />
            <NavItem id="teams" label="Teams & Roster" icon={<Users size={20} />} />
            
            {currentRole === UserRole.ADMIN && (
               <NavItem id="analytics" label="Global Analytics" icon={<Map size={20} />} />
            )}
            
            <div className="pt-4 border-t border-slate-100 mt-4">
               <button onClick={() => setCurrentPage('home')} className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900">
                  <Globe2 size={20} /> Back to Home
               </button>
            </div>
          </nav>
        </div>

        <div className="absolute bottom-0 w-full p-4 border-t border-slate-200">
          {isLoggedIn ? (
            <div className="flex items-center gap-3 p-2 rounded-lg bg-slate-50">
              <img 
                src="https://picsum.photos/100/100" 
                alt="Profile" 
                className="w-10 h-10 rounded-full border-2 border-white shadow-sm cursor-pointer"
                onClick={() => setActiveTab('profile')}
              />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-slate-800 truncate">Rahul Sharma</p>
                <button onClick={() => setActiveTab('settings')} className="text-xs text-slate-500 hover:text-orange-600 flex items-center gap-1 mt-0.5">
                   <Settings size={10} /> Settings
                </button>
              </div>
              <button onClick={handleLogout} className="text-slate-400 hover:text-red-500">
                 <LogOut size={16} />
              </button>
            </div>
          ) : (
            <button 
              onClick={() => setShowSignIn(true)}
              className="w-full py-2 bg-slate-900 text-white rounded-lg text-sm font-bold"
            >
              Sign In
            </button>
          )}
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 md:h-screen md:overflow-y-auto">
        {/* If Discover Page, we render it full width without top bar padding, it has its own header */}
        {activeTab === 'opportunities' ? (
          <DiscoverPage />
        ) : activeTab === 'profile' ? (
          <VolunteerProfilePage />
        ) : activeTab === 'task-detail' && selectedTaskId ? (
          <TaskDetailPage 
            taskId={selectedTaskId} 
            onBack={() => setActiveTab('opportunities')} 
          />
        ) : activeTab === 'events' ? (
          <EventsPage 
             onEventClick={handleEventClick} 
             userRole={currentRole}
          />
        ) : activeTab === 'event-detail' && selectedEventId ? (
          <EventDetailPage 
             eventId={selectedEventId}
             onBack={() => setActiveTab('events')}
             userRole={currentRole}
          />
        ) : activeTab === 'my-impact' ? (
          <MyContributionsPage />
        ) : activeTab === 'leaderboard' ? (
          <LeaderboardPage />
        ) : activeTab === 'teams' ? (
          <TeamRosterPage />
        ) : activeTab === 'master-panel' ? (
          <MasterPanelPage />
        ) : activeTab === 'organizer-dashboard' ? (
          <OrganizerDashboardPage />
        ) : activeTab === 'analytics' ? (
          <AdminDashboardPage />
        ) : activeTab === 'donor-dashboard' ? (
          <DonorDashboardPage />
        ) : activeTab === 'notifications' ? (
          <NotificationsPage />
        ) : activeTab === 'settings' ? (
          <AccountSettingsPage />
        ) : (
          <div className="max-w-7xl mx-auto p-4 md:p-8 pb-24">
            
            {/* Top Bar for Dashboard */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
              <div>
                <h2 className="text-2xl font-bold text-slate-800">
                  {activeTab === 'dashboard' ? 'Welcome back, Rahul! 🙏' : 
                  activeTab.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                </h2>
                <p className="text-slate-500 text-sm mt-1">
                  Let's make a difference today.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <button 
                  onClick={() => setActiveTab('notifications')}
                  className="p-2 text-slate-500 hover:bg-slate-100 rounded-full transition-colors relative"
                >
                  <Bell size={20} />
                  <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
                </button>
                <button 
                  onClick={() => handleNavigate('donate')}
                  className="px-4 py-2 bg-slate-900 text-white text-sm font-medium rounded-lg hover:bg-slate-800 transition-colors shadow-sm flex items-center gap-2"
                >
                  <Heart size={16} fill="currentColor" className="text-orange-500" /> Donate
                </button>
              </div>
            </div>

            {/* Dynamic Content */}
            {activeTab === 'dashboard' && (
              <div className="space-y-8 animate-fade-in">
                <DashboardStats stats={MOCK_USER_STATS} />

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {/* Recommended Opportunities */}
                  <div className="lg:col-span-2 space-y-6">
                    <div className="flex items-center justify-between">
                      <h3 className="font-bold text-slate-800 text-lg">Recommended for you</h3>
                      <button 
                        onClick={() => setActiveTab('opportunities')}
                        className="text-orange-600 text-sm font-medium hover:underline"
                      >
                        View All
                      </button>
                    </div>
                    <div className="grid md:grid-cols-2 gap-6">
                      {opportunities.slice(0, 4).map(opp => (
                        <OpportunityCard 
                          key={opp.id} 
                          opportunity={opp} 
                          onApply={() => handleTaskClick(opp.id)} 
                        />
                      ))}
                    </div>
                  </div>

                  {/* Right Sidebar Widget */}
                  <div className="space-y-6">
                    <div className="bg-gradient-to-br from-indigo-900 to-slate-900 rounded-2xl p-6 text-white shadow-lg">
                      <h3 className="font-bold text-lg mb-2">Daily Dhyana Quote</h3>
                      <blockquote className="italic text-indigo-100 text-sm mb-4">
                        "Service is the rent we pay for the privilege of living on this earth."
                      </blockquote>
                      <p className="text-xs text-indigo-300 font-medium">- Brahmarshi Patriji</p>
                    </div>

                    <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
                      <h3 className="font-bold text-slate-800 mb-4">My Schedule</h3>
                      <div className="space-y-4">
                        <div className="flex gap-4">
                          <div className="flex flex-col items-center justify-center w-12 bg-slate-100 rounded-lg py-2">
                            <span className="text-xs font-bold text-slate-500">NOV</span>
                            <span className="text-lg font-bold text-slate-800">18</span>
                          </div>
                          <div>
                            <h4 className="font-medium text-slate-800 text-sm">Meditation for Kids</h4>
                            <p className="text-xs text-slate-500 mt-1">10:00 AM • Bangalore</p>
                          </div>
                        </div>
                        <div className="flex gap-4">
                          <div className="flex flex-col items-center justify-center w-12 bg-slate-100 rounded-lg py-2">
                            <span className="text-xs font-bold text-slate-500">NOV</span>
                            <span className="text-lg font-bold text-slate-800">20</span>
                          </div>
                          <div>
                            <h4 className="font-medium text-slate-800 text-sm">Team Weekly Sync</h4>
                            <p className="text-xs text-slate-500 mt-1">06:00 PM • Google Meet</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Placeholder for other tabs */}
            {activeTab !== 'dashboard' && activeTab !== 'opportunities' && activeTab !== 'profile' && activeTab !== 'task-detail' && activeTab !== 'my-impact' && activeTab !== 'leaderboard' && activeTab !== 'notifications' && activeTab !== 'settings' && (
              <div className="flex flex-col items-center justify-center h-64 text-center">
                <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4 text-slate-400">
                  <Settings size={32} />
                </div>
                <h3 className="text-xl font-bold text-slate-700 mb-2">Work in Progress</h3>
                <p className="text-slate-500 max-w-md">
                  The {activeTab.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())} view is currently being meditated upon by our developers. 
                  Stay tuned for updates!
                </p>
              </div>
            )}
          </div>
        )}
      </main>

      {/* AI Assistant Integration */}
      <AISevaGuide />
    </div>
  );
}

export default App;
