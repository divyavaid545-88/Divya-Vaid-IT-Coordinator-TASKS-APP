
import React, { useState } from 'react';
import { Plus, Trash2, Share2, Instagram, Facebook, Youtube, Send } from 'lucide-react';
import { SocialMediaCoordination, TaskStatus } from '../types';
import { PREDEFINED_TASKS, PLATFORMS } from '../constants';

interface SocialMediaTrackerProps {
  records: SocialMediaCoordination[];
  setRecords: React.Dispatch<React.SetStateAction<SocialMediaCoordination[]>>;
}

const SocialMediaTracker: React.FC<SocialMediaTrackerProps> = ({ records, setRecords }) => {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState<Partial<SocialMediaCoordination>>({
    taskTitle: 'Social Media Content Coordination',
    contentName: '',
    platform: PLATFORMS[0],
    scheduledDate: new Date().toISOString().split('T')[0],
    status: TaskStatus.PENDING,
    followUpCount: 0,
    remarks: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newRecord: SocialMediaCoordination = {
      id: Date.now().toString(),
      taskTitle: formData.taskTitle || '',
      contentName: formData.contentName || '',
      platform: formData.platform || '',
      scheduledDate: formData.scheduledDate || '',
      status: formData.status as TaskStatus,
      followUpCount: formData.followUpCount || 0,
      remarks: formData.remarks || ''
    };
    setRecords([...records, newRecord]);
    setShowForm(false);
  };

  const getPlatformIcon = (platform: string) => {
    switch (platform.toLowerCase()) {
      case 'instagram': return <Instagram size={18} className="text-pink-500" />;
      case 'facebook': return <Facebook size={18} className="text-blue-600" />;
      case 'youtube': return <Youtube size={18} className="text-red-600" />;
      default: return <Share2 size={18} className="text-indigo-500" />;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Social Media Tracker</h2>
          <p className="text-slate-500">Coordinate and track digital content across school handles.</p>
        </div>
        <button 
          onClick={() => setShowForm(!showForm)}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-xl flex items-center gap-2 font-medium"
        >
          {showForm ? 'Cancel' : <><Plus size={20} /> New Content Post</>}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl border border-indigo-100 shadow-sm space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="lg:col-span-2">
              <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Content / Event Name</label>
              <input 
                type="text" 
                value={formData.contentName}
                onChange={e => setFormData({...formData, contentName: e.target.value})}
                className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none"
                placeholder="e.g., Founders Day 2024 Reel"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Platform</label>
              <select 
                value={formData.platform}
                onChange={e => setFormData({...formData, platform: e.target.value})}
                className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none"
              >
                {PLATFORMS.map(p => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Schedule Date</label>
              <input 
                type="date" 
                value={formData.scheduledDate}
                onChange={e => setFormData({...formData, scheduledDate: e.target.value})}
                className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none"
                required
              />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
             <div className="md:col-span-2">
               <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Related Task</label>
                <select 
                  value={formData.taskTitle}
                  onChange={e => setFormData({...formData, taskTitle: e.target.value})}
                  className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none"
                >
                  {PREDEFINED_TASKS.filter(t => t.includes('Social') || t.includes('Reels') || t.includes('Posts')).map(t => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
             </div>
             <div>
               <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Status</label>
               <select 
                  value={formData.status}
                  onChange={e => setFormData({...formData, status: e.target.value as TaskStatus})}
                  className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none font-bold"
                >
                  <option value={TaskStatus.PENDING}>Pending</option>
                  <option value={TaskStatus.UPLOADED}>Uploaded</option>
                  <option value={TaskStatus.DELAYED}>Delayed</option>
                </select>
             </div>
          </div>
          <div className="flex justify-end pt-2">
             <button type="submit" className="bg-indigo-600 text-white px-8 py-2 rounded-xl font-bold">
               Save Social Record
             </button>
          </div>
        </form>
      )}

      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 text-slate-500 text-[10px] font-extrabold uppercase tracking-widest">
            <tr>
              <th className="px-6 py-4">Content Details</th>
              <th className="px-6 py-4">Platform</th>
              <th className="px-6 py-4">Schedule</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {records.slice().reverse().map(item => (
              <tr key={item.id} className="hover:bg-slate-50/50 transition-colors">
                <td className="px-6 py-4">
                  <p className="font-bold text-slate-900">{item.contentName}</p>
                  <p className="text-[10px] text-slate-400 font-bold uppercase">{item.taskTitle}</p>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    {getPlatformIcon(item.platform)}
                    <span className="text-sm font-medium text-slate-700">{item.platform}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm font-medium text-slate-500">
                  {item.scheduledDate}
                </td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-[10px] font-extrabold uppercase
                    ${item.status === TaskStatus.UPLOADED ? 'bg-emerald-100 text-emerald-700' : 
                      item.status === TaskStatus.DELAYED ? 'bg-rose-100 text-rose-700' : 'bg-slate-100 text-slate-700'}
                  `}>
                    {item.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <button 
                    onClick={() => setRecords(records.filter(r => r.id !== item.id))}
                    className="p-2 text-slate-300 hover:text-rose-500 transition-colors"
                  >
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))}
            {records.length === 0 && (
              <tr>
                <td colSpan={5} className="py-16 text-center text-slate-400 font-medium">
                  No social media content records found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default SocialMediaTracker;
