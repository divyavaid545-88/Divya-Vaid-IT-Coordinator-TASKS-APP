
import React, { useState } from 'react';
import { Plus, Trash2, Shield, Globe, Monitor, Video } from 'lucide-react';
import { InfrastructureReview, TaskStatus } from '../types';
import { PREDEFINED_TASKS } from '../constants';

interface InfrastructureTrackerProps {
  reviews: InfrastructureReview[];
  setReviews: React.Dispatch<React.SetStateAction<InfrastructureReview[]>>;
}

const InfrastructureTracker: React.FC<InfrastructureTrackerProps> = ({ reviews, setReviews }) => {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState<Partial<InfrastructureReview>>({
    taskTitle: 'Maintenance of Computer Labs and Recording Studio',
    area: 'Lab',
    issueNoted: '',
    status: 'Reported',
    reportedTo: '',
    remarks: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newReview: InfrastructureReview = {
      id: Date.now().toString(),
      taskTitle: formData.taskTitle || '',
      area: formData.area as any || 'Other',
      issueNoted: formData.issueNoted || '',
      status: formData.status || '',
      reportedTo: formData.reportedTo || '',
      remarks: formData.remarks || ''
    };
    setReviews([...reviews, newReview]);
    setShowForm(false);
  };

  const getAreaIcon = (area: string) => {
    switch (area) {
      case 'Website': return <Globe size={18} className="text-sky-500" />;
      case 'Lab': return <Monitor size={18} className="text-indigo-500" />;
      case 'Studio': return <Video size={18} className="text-rose-500" />;
      default: return <Shield size={18} className="text-slate-500" />;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Infrastructure Reviews</h2>
          <p className="text-slate-500">Log issues related to Labs, Studios, and School Website.</p>
        </div>
        <button 
          onClick={() => setShowForm(!showForm)}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-xl flex items-center gap-2 font-medium"
        >
          {showForm ? 'Cancel' : <><Plus size={20} /> New Review</>}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl border border-indigo-100 shadow-sm space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Area</label>
              <select 
                value={formData.area}
                onChange={e => setFormData({...formData, area: e.target.value as any})}
                className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none"
              >
                <option value="Lab">Computer Lab</option>
                <option value="Studio">Recording Studio</option>
                <option value="Website">School Website</option>
                <option value="Other">Other Infrastructure</option>
              </select>
            </div>
            <div className="lg:col-span-2">
              <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Task Category</label>
              <select 
                value={formData.taskTitle}
                onChange={e => setFormData({...formData, taskTitle: e.target.value})}
                className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none"
              >
                {PREDEFINED_TASKS.filter(t => t.includes('Maintenance') || t.includes('Review') || t.includes('Digital')).map(t => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Issue Description</label>
            <textarea 
              value={formData.issueNoted}
              onChange={e => setFormData({...formData, issueNoted: e.target.value})}
              className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none min-h-[80px]"
              placeholder="Describe the hardware/software issue noted..."
              required
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Reported To</label>
              <input 
                type="text" 
                value={formData.reportedTo}
                onChange={e => setFormData({...formData, reportedTo: e.target.value})}
                className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none"
                placeholder="e.g., Tech Vendor, Admin Head"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Status</label>
              <input 
                type="text" 
                value={formData.status}
                onChange={e => setFormData({...formData, status: e.target.value})}
                className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none"
                placeholder="e.g., Resolved, In Repair"
              />
            </div>
          </div>
          <div className="flex justify-end">
             <button type="submit" className="bg-indigo-600 text-white px-8 py-2 rounded-xl font-bold">
               Log Infrastructure Issue
             </button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {reviews.slice().reverse().map(item => (
          <div key={item.id} className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm relative group overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
              <button 
                onClick={() => setReviews(reviews.filter(r => r.id !== item.id))}
                className="p-2 text-slate-300 hover:text-rose-500 bg-white shadow-sm rounded-full border border-slate-100"
              >
                <Trash2 size={14} />
              </button>
            </div>
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-slate-50 rounded-xl">
                {getAreaIcon(item.area)}
              </div>
              <span className="text-xs font-extrabold text-slate-400 uppercase tracking-widest">{item.area}</span>
            </div>
            <h4 className="font-bold text-slate-900 mb-2 leading-tight">{item.issueNoted}</h4>
            <div className="space-y-3 mt-4">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-slate-400 uppercase">Status:</span>
                <span className="font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-md">{item.status}</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-slate-400 uppercase">Reported To:</span>
                <span className="font-medium text-slate-700">{item.reportedTo || 'N/A'}</span>
              </div>
            </div>
          </div>
        ))}
        {reviews.length === 0 && (
          <div className="col-span-full py-12 text-center text-slate-400 bg-white rounded-3xl border border-dashed border-slate-200">
            No infrastructure issues logged.
          </div>
        )}
      </div>
    </div>
  );
};

export default InfrastructureTracker;
