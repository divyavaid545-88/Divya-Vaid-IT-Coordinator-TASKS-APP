
import React, { useState } from 'react';
import { Plus, Trash2, Search, Filter } from 'lucide-react';
import { DailyLogEntry, TaskStatus } from '../types';
import { PREDEFINED_TASKS } from '../constants';

interface DailyLogProps {
  logs: DailyLogEntry[];
  setLogs: React.Dispatch<React.SetStateAction<DailyLogEntry[]>>;
}

const DailyLog: React.FC<DailyLogProps> = ({ logs, setLogs }) => {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState<Partial<DailyLogEntry>>({
    date: new Date().toISOString().split('T')[0],
    timeBlock: '',
    taskTitle: PREDEFINED_TASKS[0],
    workDone: '',
    status: TaskStatus.DONE,
    remarks: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newEntry: DailyLogEntry = {
      id: Date.now().toString(),
      date: formData.date || '',
      timeBlock: formData.timeBlock || '',
      taskTitle: formData.taskTitle || '',
      workDone: formData.workDone || '',
      status: formData.status as TaskStatus,
      remarks: formData.remarks || ''
    };
    setLogs([...logs, newEntry]);
    setShowForm(false);
    setFormData({
      date: new Date().toISOString().split('T')[0],
      timeBlock: '',
      taskTitle: PREDEFINED_TASKS[0],
      workDone: '',
      status: TaskStatus.DONE,
      remarks: ''
    });
  };

  const deleteEntry = (id: string) => {
    if (confirm('Are you sure you want to delete this log?')) {
      setLogs(logs.filter(l => l.id !== id));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Daily Task Log</h2>
          <p className="text-slate-500">Record and track your day-to-day IT coordination work.</p>
        </div>
        <button 
          onClick={() => setShowForm(!showForm)}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-xl flex items-center gap-2 font-medium transition-all shadow-lg shadow-indigo-600/20"
        >
          {showForm ? 'Cancel' : <><Plus size={20} /> Add Entry</>}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl border border-indigo-100 shadow-sm space-y-4 animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Date</label>
              <input 
                type="date" 
                value={formData.date}
                onChange={e => setFormData({...formData, date: e.target.value})}
                className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none" 
                required
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Time Block</label>
              <input 
                type="text" 
                placeholder="e.g., 09:00 AM - 10:30 AM"
                value={formData.timeBlock}
                onChange={e => setFormData({...formData, timeBlock: e.target.value})}
                className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Task Category</label>
              <select 
                value={formData.taskTitle}
                onChange={e => setFormData({...formData, taskTitle: e.target.value})}
                className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
              >
                {PREDEFINED_TASKS.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Work Done</label>
              <textarea 
                value={formData.workDone}
                onChange={e => setFormData({...formData, workDone: e.target.value})}
                className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none min-h-[100px]"
                placeholder="Describe specific actions taken..."
                required
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Remarks</label>
              <textarea 
                value={formData.remarks}
                onChange={e => setFormData({...formData, remarks: e.target.value})}
                className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none min-h-[100px]"
                placeholder="Any special notes or hurdles..."
              />
            </div>
          </div>
          <div className="flex justify-between items-center pt-2">
            <div>
              <label className="inline-flex items-center mr-6">
                <input 
                  type="radio" 
                  name="status" 
                  className="form-radio text-indigo-600" 
                  checked={formData.status === TaskStatus.DONE}
                  onChange={() => setFormData({...formData, status: TaskStatus.DONE})}
                />
                <span className="ml-2 text-sm text-slate-600">Done</span>
              </label>
              <label className="inline-flex items-center mr-6">
                <input 
                  type="radio" 
                  name="status" 
                  className="form-radio text-amber-600" 
                  checked={formData.status === TaskStatus.PENDING}
                  onChange={() => setFormData({...formData, status: TaskStatus.PENDING})}
                />
                <span className="ml-2 text-sm text-slate-600">Pending</span>
              </label>
              <label className="inline-flex items-center">
                <input 
                  type="radio" 
                  name="status" 
                  className="form-radio text-indigo-400" 
                  checked={formData.status === TaskStatus.FOLLOW_UP}
                  onChange={() => setFormData({...formData, status: TaskStatus.FOLLOW_UP})}
                />
                <span className="ml-2 text-sm text-slate-600">Follow-up</span>
              </label>
            </div>
            <button type="submit" className="bg-indigo-600 text-white px-8 py-2 rounded-xl font-bold shadow-lg shadow-indigo-600/30">
              Save Log
            </button>
          </div>
        </form>
      )}

      {/* Table Section */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search logs..." 
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>
          <div className="flex gap-2">
            <button className="px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 rounded-xl flex items-center gap-2 border border-slate-200">
              <Filter size={16} /> Filter
            </button>
          </div>
        </div>
        <div className="overflow-x-auto">
          {logs.length > 0 ? (
            <table className="w-full text-left">
              <thead className="bg-slate-50 text-slate-500 text-xs uppercase font-bold tracking-wider">
                <tr>
                  <th className="px-6 py-4">Date & Time</th>
                  <th className="px-6 py-4">Task Category</th>
                  <th className="px-6 py-4">Work Summary</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {logs.slice().reverse().map((log) => (
                  <tr key={log.id} className="hover:bg-slate-50/50 group transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <p className="font-semibold text-slate-700">{log.date}</p>
                      <p className="text-xs text-slate-500">{log.timeBlock || 'No time set'}</p>
                    </td>
                    <td className="px-6 py-4 max-w-[200px]">
                      <span className="text-sm font-medium text-indigo-700 bg-indigo-50 px-2 py-1 rounded-md line-clamp-2">
                        {log.taskTitle}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm text-slate-600 line-clamp-2">{log.workDone}</p>
                      {log.remarks && <p className="text-xs text-slate-400 italic mt-1">{log.remarks}</p>}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold
                        ${log.status === TaskStatus.DONE ? 'bg-emerald-100 text-emerald-700' : 
                          log.status === TaskStatus.FOLLOW_UP ? 'bg-indigo-100 text-indigo-700' : 'bg-amber-100 text-amber-700'}
                      `}>
                        {log.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button 
                        onClick={() => deleteEntry(log.id)}
                        className="p-2 text-slate-400 hover:text-rose-600 transition-colors"
                      >
                        <Trash2 size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="p-20 text-center">
              <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-400">
                <Plus size={32} />
              </div>
              <h3 className="text-lg font-bold text-slate-900">No logs yet</h3>
              <p className="text-slate-500 max-w-xs mx-auto">Click "Add Entry" to record your first daily task.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DailyLog;
