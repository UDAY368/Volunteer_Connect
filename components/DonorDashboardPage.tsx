
import React, { useState, useEffect } from 'react';
import { 
  Heart, CreditCard, TrendingUp, Users, Download, FileText, 
  ChevronRight, CheckCircle, Shield, X, Loader2, ArrowRight
} from 'lucide-react';
import { DonorImpactStats, FundedProject, Donation } from '../types';
import { DONOR_STATS_MOCK, FUNDED_PROJECTS_MOCK, DONATION_HISTORY_MOCK } from '../mocks/donorData';

export const DonorDashboardPage: React.FC = () => {
  const [stats, setStats] = useState<DonorImpactStats | null>(null);
  const [projects, setProjects] = useState<FundedProject[]>([]);
  const [history, setHistory] = useState<Donation[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Donation Flow State
  const [showDonateModal, setShowDonateModal] = useState(false);
  const [donationAmount, setDonationAmount] = useState<number | ''>('');
  const [isRecurring, setIsRecurring] = useState(false);
  const [selectedProject, setSelectedProject] = useState('General Fund');
  const [isProcessing, setIsProcessing] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [taxReceipt, setTaxReceipt] = useState(true);

  useEffect(() => {
    // Simulate API Fetch
    setTimeout(() => {
      setStats(DONOR_STATS_MOCK);
      setProjects(FUNDED_PROJECTS_MOCK);
      setHistory(DONATION_HISTORY_MOCK);
      setIsLoading(false);
    }, 800);
  }, []);

  const handleDonate = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    
    // Simulate Stripe Payment Gateway / API Call
    // POST /api/donations { amount, currency: 'INR', projectId, type: isRecurring ? 'Recurring' : 'One-Time' }
    setTimeout(() => {
      setIsProcessing(false);
      setShowSuccess(true);
      
      // Reset after success
      setTimeout(() => {
        setShowDonateModal(false);
        setShowSuccess(false);
        setDonationAmount('');
      }, 3000);
    }, 2000);
  };

  if (isLoading) return <div className="h-screen flex items-center justify-center"><Loader2 className="animate-spin text-orange-600" size={32} /></div>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 min-h-screen pb-24 animate-fade-in">
      
      {/* Hero Section */}
      <div className="flex flex-col md:flex-row justify-between items-center bg-gradient-to-r from-slate-900 to-slate-800 rounded-3xl p-8 md:p-12 text-white shadow-xl mb-12 relative overflow-hidden">
         <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500 opacity-10 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
         
         <div className="relative z-10 max-w-xl">
            <h1 className="text-3xl md:text-5xl font-bold mb-4">Your Generosity Fuels the Movement</h1>
            <p className="text-slate-300 text-lg mb-8 leading-relaxed">
               Thank you for being a pillar of Dhyana Dharma. Your contributions empower thousands of volunteers to serve selflessly.
            </p>
            <div className="flex gap-4">
               <button 
                 onClick={() => setShowDonateModal(true)}
                 className="px-8 py-4 bg-orange-600 hover:bg-orange-700 text-white rounded-xl font-bold transition-all shadow-lg shadow-orange-900/20 transform hover:-translate-y-1 flex items-center gap-2"
               >
                 <Heart fill="currentColor" size={20} /> Donate Now
               </button>
               <button className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-xl font-bold transition-all backdrop-blur-sm">
                 View Impact Report
               </button>
            </div>
         </div>
         
         <div className="hidden md:block relative z-10">
            <div className="bg-white/10 backdrop-blur-md border border-white/10 p-6 rounded-2xl max-w-xs transform rotate-3 hover:rotate-0 transition-transform duration-500">
               <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center font-bold">₹</div>
                  <div>
                     <p className="text-xs text-slate-300 uppercase font-bold">Total Contribution</p>
                     <p className="text-2xl font-bold">₹{stats?.totalDonated.toLocaleString()}</p>
                  </div>
               </div>
               <div className="w-full bg-white/20 rounded-full h-1.5 mb-2">
                  <div className="bg-green-500 h-1.5 rounded-full w-3/4"></div>
               </div>
               <p className="text-xs text-slate-300">You are in the top 5% of donors!</p>
            </div>
         </div>
      </div>

      {/* Impact Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
         <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-4">
               <TrendingUp size={24} />
            </div>
            <h3 className="text-3xl font-bold text-slate-900 mb-1">{stats?.projectsSupported}</h3>
            <p className="text-sm text-slate-500 font-medium">Projects Supported</p>
         </div>
         <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center mb-4">
               <Users size={24} />
            </div>
            <h3 className="text-3xl font-bold text-slate-900 mb-1">{stats?.livesTouchedEstimate}+</h3>
            <p className="text-sm text-slate-500 font-medium">Lives Touched</p>
         </div>
         <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <div className="w-12 h-12 bg-orange-50 text-orange-600 rounded-xl flex items-center justify-center mb-4">
               <Heart size={24} />
            </div>
            <h3 className="text-3xl font-bold text-slate-900 mb-1">{stats?.totalHoursFunded}h</h3>
            <p className="text-sm text-slate-500 font-medium">Volunteer Hours Enabled</p>
         </div>
         <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex flex-col justify-center items-center text-center cursor-pointer hover:border-orange-200 hover:bg-orange-50/50 transition-colors group">
            <div className="w-12 h-12 bg-slate-100 text-slate-400 rounded-full flex items-center justify-center mb-3 group-hover:bg-white group-hover:text-orange-500 transition-colors">
               <FileText size={24} />
            </div>
            <p className="font-bold text-slate-700 text-sm">Request Custom Report</p>
            <p className="text-xs text-slate-400 mt-1">Get detailed analytics</p>
         </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
         
         {/* Funded Projects */}
         <div className="lg:col-span-2 space-y-8">
            <h2 className="text-xl font-bold text-slate-900">Your Funded Projects</h2>
            {projects.map(project => (
               <div key={project.id} className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden hover:shadow-md transition-shadow">
                  <div className="p-6 md:p-8">
                     <div className="flex justify-between items-start mb-4">
                        <div>
                           <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-2 inline-block">Active Funding</span>
                           <h3 className="text-2xl font-bold text-slate-900">{project.title}</h3>
                        </div>
                        <div className="text-right">
                           <div className="text-2xl font-bold text-orange-600">₹{project.totalFunded.toLocaleString()}</div>
                           <div className="text-xs text-slate-500">of ₹{project.goalAmount.toLocaleString()} Goal</div>
                        </div>
                     </div>
                     
                     <p className="text-slate-600 mb-6">{project.description}</p>
                     
                     <div className="w-full bg-slate-100 rounded-full h-3 mb-6">
                        <div 
                           className="bg-orange-500 h-3 rounded-full" 
                           style={{ width: `${(project.totalFunded / project.goalAmount) * 100}%` }}
                        ></div>
                     </div>

                     <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6 pt-6 border-t border-slate-100">
                        <div>
                           <div className="text-2xl font-bold text-slate-800">{project.impactHoursEnabled}</div>
                           <div className="text-xs text-slate-500 uppercase font-bold">Hours Funded</div>
                        </div>
                        <div>
                           <div className="text-2xl font-bold text-slate-800">{project.beneficiariesCount}</div>
                           <div className="text-xs text-slate-500 uppercase font-bold">Beneficiaries</div>
                        </div>
                        <div className="col-span-2">
                           <div className="text-xs text-slate-500 uppercase font-bold mb-2">Top Volunteers</div>
                           <div className="flex items-center gap-2">
                              {project.topVolunteers.map((vol, i) => (
                                 <img key={i} src={vol.avatarUrl} title={vol.name} className="w-8 h-8 rounded-full border-2 border-white shadow-sm" />
                              ))}
                           </div>
                        </div>
                     </div>

                     {project.lastUpdate && (
                        <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
                           <h4 className="font-bold text-sm text-slate-800 mb-2 flex items-center gap-2">
                              <span className="w-2 h-2 rounded-full bg-blue-500"></span> Latest Update
                           </h4>
                           <div className="flex gap-4">
                              {project.lastUpdate.imageUrl && (
                                 <img src={project.lastUpdate.imageUrl} className="w-20 h-20 rounded-lg object-cover hidden md:block" />
                              )}
                              <div>
                                 <p className="font-bold text-slate-800 text-sm mb-1">{project.lastUpdate.title}</p>
                                 <p className="text-xs text-slate-500 mb-1">{project.lastUpdate.date}</p>
                                 <p className="text-sm text-slate-600 line-clamp-2">{project.lastUpdate.description}</p>
                              </div>
                           </div>
                        </div>
                     )}
                  </div>
               </div>
            ))}
         </div>

         {/* Right Sidebar: History & Quick Actions */}
         <div className="space-y-8">
            
            {/* Recent Donations */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
               <div className="flex justify-between items-center mb-6">
                  <h3 className="font-bold text-lg text-slate-900">Recent Donations</h3>
                  <button className="text-xs text-orange-600 font-bold hover:underline">View All</button>
               </div>
               <div className="space-y-4">
                  {history.map(donation => (
                     <div key={donation.id} className="flex items-center justify-between p-3 hover:bg-slate-50 rounded-xl transition-colors">
                        <div className="flex items-center gap-3">
                           <div className="w-10 h-10 bg-green-50 text-green-600 rounded-full flex items-center justify-center">
                              <CheckCircle size={16} />
                           </div>
                           <div>
                              <div className="font-bold text-sm text-slate-800">₹{donation.amount.toLocaleString()}</div>
                              <div className="text-xs text-slate-500">{donation.projectName}</div>
                           </div>
                        </div>
                        <button className="text-slate-400 hover:text-slate-600 p-2" title="Download Receipt">
                           <Download size={16} />
                        </button>
                     </div>
                  ))}
               </div>
               <button className="w-full mt-6 py-3 border border-slate-200 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-50 flex items-center justify-center gap-2">
                  <FileText size={16} /> Download Tax Statement
               </button>
            </div>

            {/* Quick Actions */}
            <div className="bg-slate-900 text-white rounded-2xl p-6 shadow-lg">
               <h3 className="font-bold text-lg mb-2">Corporate Matching</h3>
               <p className="text-slate-300 text-sm mb-4">Did you know many companies match employee donations? Double your impact today.</p>
               <button className="w-full py-2 bg-white text-slate-900 rounded-lg font-bold text-sm hover:bg-slate-100">Check Eligibility</button>
            </div>
         </div>
      </div>

      {/* Donation Modal */}
      {showDonateModal && (
         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fade-in">
            <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden relative">
               
               {showSuccess ? (
                  <div className="p-12 text-center animate-scale-in">
                     <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                        <CheckCircle size={40} />
                     </div>
                     <h3 className="text-2xl font-bold text-slate-900 mb-2">Thank You!</h3>
                     <p className="text-slate-500">Your donation of ₹{donationAmount} was successful.</p>
                     <p className="text-sm text-slate-400 mt-2">A receipt has been sent to your email.</p>
                  </div>
               ) : (
                  <>
                     <div className="px-8 py-6 border-b border-slate-100 flex justify-between items-center bg-slate-50">
                        <h3 className="font-bold text-xl text-slate-900 flex items-center gap-2">
                           <Heart className="text-orange-500 fill-orange-500" /> Make a Donation
                        </h3>
                        <button onClick={() => setShowDonateModal(false)}><X className="text-slate-400 hover:text-slate-600" /></button>
                     </div>
                     
                     <form onSubmit={handleDonate} className="p-8 space-y-6">
                        
                        {/* Amount Selection */}
                        <div>
                           <label className="block text-sm font-bold text-slate-700 mb-3">Select Amount</label>
                           <div className="grid grid-cols-3 gap-3 mb-3">
                              {[1000, 2500, 5000].map(amt => (
                                 <button
                                    type="button"
                                    key={amt}
                                    onClick={() => setDonationAmount(amt)}
                                    className={`py-3 rounded-xl font-bold transition-all border ${
                                       donationAmount === amt 
                                       ? 'bg-orange-600 text-white border-orange-600 shadow-md' 
                                       : 'bg-white text-slate-600 border-slate-200 hover:border-orange-300 hover:bg-orange-50'
                                    }`}
                                 >
                                    ₹{amt}
                                 </button>
                              ))}
                           </div>
                           <div className="relative">
                              <span className="absolute left-4 top-1/2 -translate-y-1/2 font-bold text-slate-400">₹</span>
                              <input 
                                 type="number" 
                                 placeholder="Enter custom amount"
                                 value={donationAmount}
                                 onChange={e => setDonationAmount(parseInt(e.target.value))}
                                 className="w-full pl-8 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800 outline-none focus:ring-2 focus:ring-orange-500/20"
                              />
                           </div>
                        </div>

                        {/* Project Selection */}
                        <div>
                           <label className="block text-sm font-bold text-slate-700 mb-2">Fund Project</label>
                           <select 
                              value={selectedProject}
                              onChange={e => setSelectedProject(e.target.value)}
                              className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-orange-500/20 font-medium text-slate-700 cursor-pointer"
                           >
                              <option value="General Fund">General Fund (Where needed most)</option>
                              {projects.map(p => (
                                 <option key={p.id} value={p.id}>{p.title}</option>
                              ))}
                           </select>
                        </div>

                        {/* Recurring Toggle */}
                        <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-200 cursor-pointer" onClick={() => setIsRecurring(!isRecurring)}>
                           <div>
                              <div className="font-bold text-slate-800">Monthly Donation</div>
                              <div className="text-xs text-slate-500">Become a sustaining member</div>
                           </div>
                           <div className={`w-12 h-6 rounded-full p-1 transition-colors duration-300 ${isRecurring ? 'bg-orange-600' : 'bg-slate-300'}`}>
                              <div className={`w-4 h-4 rounded-full bg-white shadow-sm transform transition-transform duration-300 ${isRecurring ? 'translate-x-6' : ''}`}></div>
                           </div>
                        </div>

                        {/* Tax Receipt */}
                        <label className="flex items-center gap-3 cursor-pointer">
                           <input 
                              type="checkbox" 
                              checked={taxReceipt} 
                              onChange={e => setTaxReceipt(e.target.checked)}
                              className="w-5 h-5 accent-orange-600 rounded focus:ring-orange-500" 
                           />
                           <span className="text-sm text-slate-600">Email me a tax-deductible receipt</span>
                        </label>

                        {/* Submit */}
                        <button 
                           type="submit" 
                           disabled={isProcessing || !donationAmount}
                           className="w-full py-4 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition-colors shadow-lg flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                           {isProcessing ? <Loader2 className="animate-spin" /> : <CreditCard size={20} />}
                           {isProcessing ? 'Processing...' : `Donate ₹${donationAmount || '0'}`}
                        </button>
                        
                        <div className="flex items-center justify-center gap-2 text-xs text-slate-400">
                           <Shield size={12} /> Secure 256-bit SSL Encrypted Payment
                        </div>
                     </form>
                  </>
               )}
            </div>
         </div>
      )}

    </div>
  );
};