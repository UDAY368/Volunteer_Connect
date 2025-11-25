import React from 'react';
import { UserStats } from '../types';
import { Trophy, Clock, Target, Flame } from 'lucide-react';

interface DashboardStatsProps {
  stats: UserStats;
}

export const DashboardStats: React.FC<DashboardStatsProps> = ({ stats }) => {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm flex items-center gap-4">
        <div className="p-3 bg-blue-50 text-blue-600 rounded-lg">
          <Clock size={24} />
        </div>
        <div>
          <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">Seva Hours</p>
          <h4 className="text-2xl font-bold text-slate-800">{stats.totalHours}</h4>
        </div>
      </div>

      <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm flex items-center gap-4">
        <div className="p-3 bg-green-50 text-green-600 rounded-lg">
          <Target size={24} />
        </div>
        <div>
          <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">Tasks Done</p>
          <h4 className="text-2xl font-bold text-slate-800">{stats.tasksCompleted}</h4>
        </div>
      </div>

      <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm flex items-center gap-4">
        <div className="p-3 bg-purple-50 text-purple-600 rounded-lg">
          <Trophy size={24} />
        </div>
        <div>
          <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">Impact Score</p>
          <h4 className="text-2xl font-bold text-slate-800">{stats.impactScore}</h4>
        </div>
      </div>

      <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm flex items-center gap-4">
        <div className="p-3 bg-orange-50 text-orange-600 rounded-lg">
          <Flame size={24} />
        </div>
        <div>
          <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">Streak</p>
          <h4 className="text-2xl font-bold text-slate-800">{stats.currentStreak} Days</h4>
        </div>
      </div>
    </div>
  );
};