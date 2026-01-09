
import React from 'react';
import { 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  TrendingUp,
  FileBarChart2,
  Calendar
} from 'lucide-react';
import { DailyLogEntry, MonthlyTask, YearlyTask, TeacherObservation, TaskStatus } from '../types';

interface DashboardProps {
  dailyLogs: DailyLogEntry[];
  monthlyTasks: MonthlyTask[];
  yearlyTasks: YearlyTask[];
  teacherObs: TeacherObservation[];
}

const Dashboard: React.FC<DashboardProps> = ({ dailyLogs, monthlyTasks, yearlyTasks, teacherObs }) => {
  const pendingDaily = dailyLogs.filter(l => l.status === TaskStatus.PENDING || l.status === TaskStatus.FOLLOW_UP).length;
  const completedMonthly = monthlyTasks.filter(m => m.status === TaskStatus.COMPLETED).length;
  const totalMonthly = monthlyTasks.length;
  const totalObs = teacherObs.length;

  const stats = [
    { label: 'Active Tasks', value: pendingDaily, icon: Clock, color: 'text-amber-600', bg: 'bg-amber-100' },
    { label: 'Monthly Completion', value: `${completedMonthly}/${totalMonthly || 0}`, icon: CheckCircle2, color: 'text-emerald-600', bg: 'bg-emerald-100' },
    { label: 'Total Observations', value: totalObs, icon: FileBarChart2, color: 'text-indigo-600', bg: 'bg-indigo-100' },
    { label: 'Yearly Progress', value: '45%', icon: TrendingUp, color: 'text-rose-600', bg: 'bg-rose-100' },
  ];

  const recentDaily = [...dailyLogs].reverse().slice(0, 5);

  return (
    <div className="space-y-8">
      <header>
        <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Work Overview</h2>
        <p className="text-slate-500 mt-1">Summary of IT Coordinator responsibilities and tracking.</p>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
            <div className={`p-3 rounded-xl ${stat.bg} ${stat.color}`}>
              <stat.icon size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500">{stat.label}</p>
              <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Activity */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Clock size={20} className="text-indigo-600" />
              Recent Daily Logs
            </h3>
          </div>
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
            {recentDaily.length > 0 ? (
              <table className="w-full text-left">
                <thead className="bg-slate-50 text-slate-500 text-xs uppercase font-semibold">
                  <tr>
                    <th className="px-6 py-4">Task</th>
                    <th className="px-6 py-4">Date</th>
                    <th className="px-6 py-4 text-center">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {recentDaily.map((log) => (
                    <tr key={log.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="px-6 py-4 font-medium text-slate-700">{log.taskTitle}</td>
                      <td className="px-6 py-4 text-sm text-slate-500">{log.date}</td>
                      <td className="px-6 py-4 text-center">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold
                          ${log.status === TaskStatus.DONE ? 'bg-emerald-100 text-emerald-700' : 
                            log.status === TaskStatus.FOLLOW_UP ? 'bg-indigo-100 text-indigo-700' : 'bg-amber-100 text-amber-700'}
                        `}>
                          {log.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div className="p-12 text-center text-slate-400">
                <p>No daily tasks recorded yet.</p>
              </div>
            )}
          </div>
        </div>

        {/* Quick Compliance Checklist */}
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <AlertCircle size={20} className="text-rose-600" />
            Compliance Check
          </h3>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 space-y-4">
            <ComplianceItem label="Weekly Media Backup" checked={false} />
            <ComplianceItem label="Syllabus Review Completed" checked={true} />
            <ComplianceItem label="Reception LED Content Updated" checked={true} />
            <ComplianceItem label="IT Warriors List Finalized" checked={false} />
            <ComplianceItem label="Social Media Audit" checked={true} />
          </div>
        </div>
      </div>
    </div>
  );
};

const ComplianceItem: React.FC<{ label: string, checked: boolean }> = ({ label, checked }) => (
  <div className="flex items-center justify-between">
    <span className={`text-sm ${checked ? 'text-slate-400 line-through' : 'text-slate-700 font-medium'}`}>{label}</span>
    {checked ? (
      <CheckCircle2 size={18} className="text-emerald-500" />
    ) : (
      <Calendar size={18} className="text-slate-300" />
    )}
  </div>
);

export default Dashboard;
