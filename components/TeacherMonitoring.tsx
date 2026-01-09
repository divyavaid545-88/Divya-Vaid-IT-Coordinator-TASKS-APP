
import React, { useState } from 'react';
import { Plus, Users, ShieldCheck, ShieldAlert, MessageSquare } from 'lucide-react';
import { TeacherObservation } from '../types';
import { PREDEFINED_TASKS } from '../constants';

interface TeacherMonitoringProps {
  obs: TeacherObservation[];
  setObs: React.Dispatch<React.SetStateAction<TeacherObservation[]>>;
}

const TeacherMonitoring: React.FC<TeacherMonitoringProps> = ({ obs, setObs }) => {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState<Partial<TeacherObservation>>({
    observationDate: new Date().toISOString().split('T')[0],
    teacherName: '',
    classSection: '',
    linkedTask: 'Evaluation & Observation of Computer Teachers (Regular + Demo Classes)',
    observationNotes: '',
    strengths: '',
    areasForImprovement: '',
    feedbackShared: false,
    followUpRequired: false
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newObs: TeacherObservation = {
      id: Date.now().toString(),
      observationDate: formData.observationDate || '',
      teacherName: formData.teacherName || '',
      classSection: formData.classSection || '',
      linkedTask: formData.linkedTask || '',
      observationNotes: formData.observationNotes || '',
      strengths: formData.strengths || '',
      areasForImprovement: formData.areasForImprovement || '',
      feedbackShared: !!formData.feedbackShared,
      followUpRequired: !!formData.followUpRequired
    };
    setObs([...obs, newObs]);
    setShowForm(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Teacher Observations</h2>
          <p className="text-slate-500">Monitor performance and provide guidance to IT faculty.</p>
        </div>
        <button 
          onClick={() => setShowForm(!showForm)}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-xl flex items-center gap-2 font-medium"
        >
          {showForm ? 'Cancel' : <><Plus size={20} /> New Observation</>}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl border border-indigo-100 shadow-md space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Teacher Name</label>
              <input 
                type="text" 
                value={formData.teacherName}
                onChange={e => setFormData({...formData, teacherName: e.target.value})}
                className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="Name of faculty"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Class / Section</label>
              <input 
                type="text" 
                value={formData.classSection}
                onChange={e => setFormData({...formData, classSection: e.target.value})}
                className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="e.g., Grade 10-A"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Observation Date</label>
              <input 
                type="date" 
                value={formData.observationDate}
                onChange={e => setFormData({...formData, observationDate: e.target.value})}
                className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500"
                required
              />
            </div>
          </div>

          <div className="space-y-4">
            <label className="block text-xs font-bold text-slate-500 uppercase">Linked Responsibility</label>
            <select 
              value={formData.linkedTask}
              onChange={e => setFormData({...formData, linkedTask: e.target.value})}
              className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none"
            >
              {PREDEFINED_TASKS.filter(t => t.includes('Monitoring') || t.includes('Observation') || t.includes('Evaluation')).map(t => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Strengths</label>
              <textarea 
                value={formData.strengths}
                onChange={e => setFormData({...formData, strengths: e.target.value})}
                className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none min-h-[100px]"
                placeholder="What went well?"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Areas for Improvement</label>
              <textarea 
                value={formData.areasForImprovement}
                onChange={e => setFormData({...formData, areasForImprovement: e.target.value})}
                className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none min-h-[100px]"
                placeholder="Specific gaps or needs..."
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-6 items-center border-t pt-6">
            <label className="flex items-center gap-2 cursor-pointer">
              <input 
                type="checkbox" 
                checked={formData.feedbackShared}
                onChange={e => setFormData({...formData, feedbackShared: e.target.checked})}
                className="w-4 h-4 text-indigo-600 rounded"
              />
              <span className="text-sm font-medium text-slate-700">Feedback shared with teacher?</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input 
                type="checkbox" 
                checked={formData.followUpRequired}
                onChange={e => setFormData({...formData, followUpRequired: e.target.checked})}
                className="w-4 h-4 text-rose-600 rounded"
              />
              <span className="text-sm font-medium text-slate-700">Follow-up observation needed?</span>
            </label>
            <div className="ml-auto">
              <button type="submit" className="bg-indigo-600 text-white px-10 py-3 rounded-xl font-bold shadow-lg shadow-indigo-600/20">
                Submit Observation
              </button>
            </div>
          </div>
        </form>
      )}

      {/* Observation Cards */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {obs.slice().reverse().map(item => (
          <div key={item.id} className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 hover:shadow-md transition-all">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h4 className="text-lg font-bold text-slate-900">{item.teacherName}</h4>
                <p className="text-sm text-slate-500 font-medium">{item.classSection} • {item.observationDate}</p>
              </div>
              <div className="flex gap-2">
                {item.feedbackShared && <span className="p-1.5 bg-emerald-100 text-emerald-700 rounded-lg" title="Feedback Shared"><MessageSquare size={16} /></span>}
                {item.followUpRequired && <span className="p-1.5 bg-rose-100 text-rose-700 rounded-lg" title="Follow-up Required"><ShieldAlert size={16} /></span>}
              </div>
            </div>

            <div className="space-y-4">
              <div className="bg-slate-50 p-3 rounded-xl">
                <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Observation Notes</p>
                <p className="text-sm text-slate-700">{item.observationNotes || 'No specific notes recorded.'}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="border-l-4 border-emerald-400 pl-3">
                  <p className="text-[10px] font-bold text-emerald-600 uppercase mb-0.5">Strengths</p>
                  <p className="text-xs text-slate-600 line-clamp-3">{item.strengths || 'N/A'}</p>
                </div>
                <div className="border-l-4 border-amber-400 pl-3">
                  <p className="text-[10px] font-bold text-amber-600 uppercase mb-0.5">Improvements</p>
                  <p className="text-xs text-slate-600 line-clamp-3">{item.areasForImprovement || 'N/A'}</p>
                </div>
              </div>
            </div>
          </div>
        ))}

        {obs.length === 0 && (
          <div className="col-span-full py-16 text-center border-2 border-dashed border-slate-200 rounded-3xl">
            <Users size={48} className="mx-auto text-slate-300 mb-4" />
            <h3 className="text-lg font-bold text-slate-800">No Teacher Observations</h3>
            <p className="text-slate-500">Regular monitoring of IT faculty helps maintain high academic standards.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TeacherMonitoring;
