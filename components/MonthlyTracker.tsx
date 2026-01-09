
import React, { useState } from 'react';
import { Plus, CheckCircle2, Circle, ExternalLink, Trash2 } from 'lucide-react';
import { MonthlyTask, TaskStatus } from '../types';
import { PREDEFINED_TASKS, MONTHS } from '../constants';

interface MonthlyTrackerProps {
  tasks: MonthlyTask[];
  setTasks: React.Dispatch<React.SetStateAction<MonthlyTask[]>>;
}

const MonthlyTracker: React.FC<MonthlyTrackerProps> = ({ tasks, setTasks }) => {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState<Partial<MonthlyTask>>({
    month: MONTHS[new Date().getMonth()],
    taskTitle: PREDEFINED_TASKS[0],
    status: TaskStatus.PENDING,
    completionDate: '',
    proofLink: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newTask: MonthlyTask = {
      id: Date.now().toString(),
      month: formData.month || '',
      taskTitle: formData.taskTitle || '',
      status: formData.status as TaskStatus,
      completionDate: formData.completionDate || '',
      proofLink: formData.proofLink || ''
    };
    setTasks([...tasks, newTask]);
    setShowForm(false);
  };

  const toggleStatus = (id: string) => {
    setTasks(tasks.map(t => t.id === id ? { 
      ...t, 
      status: t.status === TaskStatus.COMPLETED ? TaskStatus.PENDING : TaskStatus.COMPLETED,
      completionDate: t.status === TaskStatus.COMPLETED ? '' : new Date().toISOString().split('T')[0]
    } : t));
  };

  const currentMonth = MONTHS[new Date().getMonth()];
  const monthlyTasks = tasks.filter(t => t.month === currentMonth);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Monthly Tracker</h2>
          <p className="text-slate-500">Track recurring monthly IT responsibilities.</p>
        </div>
        <button 
          onClick={() => setShowForm(!showForm)}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-xl flex items-center gap-2 font-medium"
        >
          {showForm ? 'Cancel' : <><Plus size={20} /> New Milestone</>}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl border border-indigo-100 shadow-sm space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Month</label>
              <select 
                value={formData.month}
                onChange={e => setFormData({...formData, month: e.target.value})}
                className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none"
              >
                {MONTHS.map(m => <option key={m} value={m}>{m}</option>)}
              </select>
            </div>
            <div className="lg:col-span-2">
              <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Task Title</label>
              <select 
                value={formData.taskTitle}
                onChange={e => setFormData({...formData, taskTitle: e.target.value})}
                className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none"
              >
                {PREDEFINED_TASKS.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Proof Link (Optional)</label>
              <input 
                type="url" 
                placeholder="Google Drive / Social Media Link"
                value={formData.proofLink}
                onChange={e => setFormData({...formData, proofLink: e.target.value})}
                className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none"
              />
            </div>
          </div>
          <div className="flex justify-end">
            <button type="submit" className="bg-indigo-600 text-white px-8 py-2 rounded-xl font-bold">
              Add Task
            </button>
          </div>
        </form>
      )}

      {/* Grid Display */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {MONTHS.map(month => {
          const monthTasks = tasks.filter(t => t.month === month);
          if (monthTasks.length === 0 && month !== currentMonth) return null;
          
          return (
            <div key={month} className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
              <div className="px-6 py-4 bg-slate-50 border-b border-slate-100 flex justify-between items-center">
                <h3 className="font-bold text-slate-900">{month}</h3>
                <span className="text-xs font-bold px-2 py-0.5 bg-indigo-100 text-indigo-700 rounded-full">
                  {monthTasks.filter(t => t.status === TaskStatus.COMPLETED).length} / {monthTasks.length}
                </span>
              </div>
              <div className="p-4 space-y-3">
                {monthTasks.map(task => (
                  <div key={task.id} className="group flex items-start gap-3 p-3 rounded-xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100">
                    <button 
                      onClick={() => toggleStatus(task.id)}
                      className={`mt-0.5 ${task.status === TaskStatus.COMPLETED ? 'text-emerald-500' : 'text-slate-300'}`}
                    >
                      {task.status === TaskStatus.COMPLETED ? <CheckCircle2 size={20} /> : <Circle size={20} />}
                    </button>
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm font-medium leading-tight ${task.status === TaskStatus.COMPLETED ? 'text-slate-400 line-through' : 'text-slate-800'}`}>
                        {task.taskTitle}
                      </p>
                      {task.proofLink && (
                        <a href={task.proofLink} target="_blank" className="text-[10px] text-indigo-600 font-bold flex items-center gap-1 mt-1 hover:underline">
                          <ExternalLink size={10} /> VIEW PROOF
                        </a>
                      )}
                    </div>
                    <button 
                      onClick={() => setTasks(tasks.filter(t => t.id !== task.id))}
                      className="opacity-0 group-hover:opacity-100 p-1 text-slate-300 hover:text-rose-500 transition-all"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}
                {monthTasks.length === 0 && (
                  <p className="text-sm text-slate-400 italic p-4 text-center">No tasks assigned for this month.</p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default MonthlyTracker;
