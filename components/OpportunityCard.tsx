
import React from 'react';
import { Opportunity } from '../types';
import { Clock, MapPin, AlertCircle, Sparkles } from 'lucide-react';

interface OpportunityCardProps {
  opportunity: Opportunity;
  onApply: (id: string) => void;
  showMatchScore?: boolean;
}

export const OpportunityCard: React.FC<OpportunityCardProps> = ({ opportunity, onApply, showMatchScore = false }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-all duration-300 overflow-hidden flex flex-col h-full group">
      <div className="h-32 w-full overflow-hidden relative">
        <img 
          src={opportunity.imageUrl} 
          alt={opportunity.title} 
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
        />
        {opportunity.urgency === 'High' && (
          <div className="absolute top-2 right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full flex items-center gap-1 shadow-sm">
            <AlertCircle size={12} /> Urgent
          </div>
        )}
        
        {showMatchScore && opportunity.matchScore && (
          <div className="absolute top-2 left-2 bg-white/90 backdrop-blur-sm text-slate-800 text-xs font-bold px-2 py-1 rounded-full flex items-center gap-1 shadow-sm border border-slate-200">
            <Sparkles size={12} className="text-orange-500" /> 
            <span className={opportunity.matchScore > 80 ? 'text-green-600' : 'text-slate-600'}>
              {opportunity.matchScore}% Match
            </span>
          </div>
        )}
      </div>
      
      <div className="p-4 flex-1 flex flex-col">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-semibold text-lg text-slate-800 leading-tight group-hover:text-orange-600 transition-colors">
            {opportunity.title}
          </h3>
        </div>
        <p className="text-slate-500 text-sm mb-4 line-clamp-2">{opportunity.description}</p>
        
        <div className="flex flex-wrap gap-1 mb-4">
          {opportunity.skills.slice(0, 3).map((skill, idx) => (
            <span key={idx} className="bg-slate-100 text-slate-600 text-xs px-2 py-1 rounded-md">
              {skill}
            </span>
          ))}
          {opportunity.skills.length > 3 && (
             <span className="bg-slate-100 text-slate-400 text-xs px-2 py-1 rounded-md">+{opportunity.skills.length - 3}</span>
          )}
        </div>

        <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
          <div className="flex items-center gap-1">
            <MapPin size={14} />
            {opportunity.location === 'On-site' ? opportunity.city : opportunity.location}
          </div>
          <div className="flex items-center gap-1">
            <Clock size={14} />
            {opportunity.hoursEstimate}h
          </div>
        </div>
        
        <div className="mt-4 flex gap-2">
          <button 
            onClick={() => onApply(opportunity.id)}
            className="flex-1 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-sm font-medium transition-colors"
          >
            Details
          </button>
          <button 
            onClick={() => onApply(opportunity.id)}
            className="flex-1 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-lg text-sm font-medium transition-colors"
          >
            Quick Apply
          </button>
        </div>
      </div>
    </div>
  );
};
