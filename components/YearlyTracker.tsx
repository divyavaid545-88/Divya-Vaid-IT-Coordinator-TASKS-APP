
import React, { useState } from 'react';
import { Plus, Trash2, CheckCircle2, Clock, AlertTriangle } from 'lucide-react';
import { YearlyTask, TaskStatus } from '../types';
import { PREDEFINED_TASKS } from '../constants';

interface YearlyTrackerProps {
  tasks: YearlyTask[];
  setTasks: React.Dispatch<React.SetStateAction<YearlyTask[]>>;
}

const YearlyTracker: React.FC<YearlyTrackerProps> = ({ tasks, setTasks }) => {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState<Partial<YearlyTask>>({
    taskTitle: PREDEFINED_TASKS[0],
    status: TaskStatus.PENDING,
    remarks: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newTask: YearlyTask = {
      id: Date.now().toString(),
      taskTitle: formData.taskTitle || '',
      status: formData.status as TaskStatus,
      remarks: formData.remarks || ''
    };
    setTasks([...tasks, newTask]);
    setShowForm(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Yearly Monitoring</h2>
          <p className="text-slate-500">Long-term responsibilities and session goals.</p>
        </div>
        <button 
          onClick={() => setShowForm(!showForm)}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-xl flex items-center gap-2 font-medium"
        >
          {showForm ? 'Cancel' : <><Plus size={20} /> Add Annual Goal</>}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl border border-indigo-100 shadow-sm space-y-4">
          <div className="grid grid-cols-1 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Task Responsibility</label>
              <select 
                value={formData.taskTitle}
                onChange={e => setFormData({...formData, taskTitle: e.target.value})}
                className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none"
              >
                {PREDEFINED_TASKS.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Remarks / Planning Notes</label>
            <textarea 
              value={formData.remarks}
              onChange={e => setFormData({...formData, remarks: e.target.value})}
              className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none min-h-[80px]"
              placeholder="e.g., Timetable to be finalized by March end..."
            />
          </div>
          <div className="flex justify-between items-center">
             <div className="flex gap-4">
                <select 
                  value={formData.status}
                  onChange={e => setFormData({...formData, status: e.target.value as TaskStatus})}
                  className="px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none text-sm font-bold"
                >
                  <option value={TaskStatus.PENDING}>Pending</option>
                  <option value={TaskStatus.IN_PROGRESS}>In Progress</option>
                  <option value={TaskStatus.COMPLETED}>Completed</option>
                </select>
             </div>
             <button type="submit" className="bg-indigo-600 text-white px-8 py-2 rounded-xl font-bold">
               Save Responsibility
             </button>
          </div>
        </form>
      )}

      {/* Grid of Yearly Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {tasks.slice().reverse().map(task => (
          <div key={task.id} className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm flex items-start gap-4">
            <div className={`p-3 rounded-2xl ${
              task.status === TaskStatus.COMPLETED ? 'bg-emerald-100 text-emerald-600' : 
              task.status === TaskStatus.IN_PROGRESS ? 'bg-indigo-100 text-indigo-600' : 'bg-amber-100 text-amber-600'
            }`}>
              {task.status === TaskStatus.COMPLETED ? <CheckCircle2 size={24} /> : 
               task.status === TaskStatus.IN_PROGRESS ? <Clock size={24} /> : <AlertTriangle size={24} />}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-bold text-slate-900 leading-tight">{task.taskTitle}</h4>
                </div>
                <button 
                  onClick={() => setTasks(tasks.filter(t => t.id !== task.id))}
                  className="p-1 text-slate-300 hover:text-rose-500 transition-colors"
                >
                  <Trash2 size={16} />
                </button>
              </div>
              <div className="mt-4">
                <p className="text-sm text-slate-600 line-clamp-3">{task.remarks || 'No planning remarks added.'}</p>
              </div>
              <div className="mt-4 pt-4 border-t border-slate-50 flex items-center justify-between">
                <span className={`text-[10px] font-extrabold uppercase px-2 py-1 rounded-md ${
                  task.status === TaskStatus.COMPLETED ? 'bg-emerald-50 text-emerald-700' : 
                  task.status === TaskStatus.IN_PROGRESS ? 'bg-indigo-50 text-indigo-700' : 'bg-amber-50 text-amber-700'
                }`}>
                  {task.status}
                </span>
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Compliance #YR-{task.id.slice(-4)}</span>
              </div>
            </div>
          </div>
        ))}
        {tasks.length === 0 && (
          <div className="col-span-full bg-slate-100 rounded-3xl p-12 text-center text-slate-500 font-medium">
            No yearly responsibilities added yet.
          </div>
        )}
      </div>
    </div>
  );
};

export default YearlyTracker;
