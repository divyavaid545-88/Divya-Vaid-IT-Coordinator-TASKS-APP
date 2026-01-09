
import React, { useState } from 'react';
import { 
  FileText, 
  Download, 
  Share2, 
  Copy, 
  Check, 
  Printer,
  CalendarDays,
  CalendarRange,
  LayoutDashboard
} from 'lucide-react';
import { 
  DailyLogEntry, 
  MonthlyTask, 
  YearlyTask, 
  TeacherObservation, 
  SocialMediaCoordination, 
  InfrastructureReview,
  TaskStatus 
} from '../types';

interface ReportGeneratorProps {
  dailyLogs: DailyLogEntry[];
  monthlyTasks: MonthlyTask[];
  yearlyTasks: YearlyTask[];
  teacherObs: TeacherObservation[];
  socialCoord: SocialMediaCoordination[];
  infraReviews: InfrastructureReview[];
}

const ReportGenerator: React.FC<ReportGeneratorProps> = ({ 
  dailyLogs, monthlyTasks, yearlyTasks, teacherObs, socialCoord, infraReviews 
}) => {
  const [reportType, setReportType] = useState<'DAILY' | 'MONTHLY' | 'YEARLY'>('DAILY');
  const [copied, setCopied] = useState(false);

  const generateReportText = () => {
    let text = `*IT COORDINATOR OFFICIAL WORK REPORT*\n`;
    text += `Generated on: ${new Date().toLocaleDateString()}\n`;
    text += `Coordinator: Divya Vaid\n`;
    text += `-------------------------------------------\n\n`;

    if (reportType === 'DAILY') {
      const today = new Date().toISOString().split('T')[0];
      const logs = dailyLogs.filter(l => l.date === today);
      text += `📅 *DAILY WORK LOG - ${today}*\n\n`;
      if (logs.length === 0) text += `No tasks recorded for today.\n`;
      logs.forEach((l, i) => {
        text += `${i+1}. [${l.status}] ${l.taskTitle}\n   - Work: ${l.workDone}\n   - Time: ${l.timeBlock || 'N/A'}\n\n`;
      });
    } else if (reportType === 'MONTHLY') {
      const month = new Date().toLocaleString('default', { month: 'long' });
      text += `📊 *MONTHLY COMPLIANCE TRACKER - ${month}*\n\n`;
      const tasks = monthlyTasks.filter(m => m.month === month);
      tasks.forEach((m, i) => {
        text += `${i+1}. [${m.status}] ${m.taskTitle} (Dated: ${m.completionDate || 'Pending'})\n`;
      });
    } else {
      text += `🏆 *YEARLY RESPONSIBILITY MONITORING*\n\n`;
      yearlyTasks.forEach((y, i) => {
        text += `${i+1}. [${y.status}] ${y.taskTitle}\n   - Remarks: ${y.remarks || 'N/A'}\n\n`;
      });
    }

    return text;
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generateReportText());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-8">
      <header className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Report Generator</h2>
          <p className="text-slate-500">Generate clean reports for WhatsApp, Email, or Management submission.</p>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={copyToClipboard}
            className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-xl hover:bg-slate-800 transition-colors shadow-lg shadow-slate-900/10"
          >
            {copied ? <Check size={18} /> : <Copy size={18} />}
            {copied ? 'Copied' : 'Copy Text'}
          </button>
          <button 
            onClick={handlePrint}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-xl hover:bg-slate-50 transition-colors"
          >
            <Printer size={18} />
            Print
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Controls */}
        <div className="lg:col-span-1 space-y-4">
          <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest px-2">Select Type</h3>
          <div className="space-y-2">
            <button 
              onClick={() => setReportType('DAILY')}
              className={`w-full flex items-center gap-3 px-4 py-4 rounded-2xl transition-all border ${reportType === 'DAILY' ? 'bg-indigo-600 text-white border-indigo-600 shadow-lg shadow-indigo-600/20' : 'bg-white border-slate-200 text-slate-600 hover:border-indigo-300'}`}
            >
              <CalendarDays size={20} />
              <span className="font-bold">Daily Report</span>
            </button>
            <button 
              onClick={() => setReportType('MONTHLY')}
              className={`w-full flex items-center gap-3 px-4 py-4 rounded-2xl transition-all border ${reportType === 'MONTHLY' ? 'bg-indigo-600 text-white border-indigo-600 shadow-lg shadow-indigo-600/20' : 'bg-white border-slate-200 text-slate-600 hover:border-indigo-300'}`}
            >
              <CalendarRange size={20} />
              <span className="font-bold">Monthly Report</span>
            </button>
            <button 
              onClick={() => setReportType('YEARLY')}
              className={`w-full flex items-center gap-3 px-4 py-4 rounded-2xl transition-all border ${reportType === 'YEARLY' ? 'bg-indigo-600 text-white border-indigo-600 shadow-lg shadow-indigo-600/20' : 'bg-white border-slate-200 text-slate-600 hover:border-indigo-300'}`}
            >
              <LayoutDashboard size={20} />
              <span className="font-bold">Yearly Report</span>
            </button>
          </div>

          <div className="p-4 bg-amber-50 rounded-2xl border border-amber-100 mt-8">
            <p className="text-xs font-bold text-amber-700 uppercase mb-2">Pro Tip</p>
            <p className="text-sm text-amber-800 leading-relaxed">Copy the text and paste directly into WhatsApp for quick reporting to the principal or management.</p>
          </div>
        </div>

        {/* Preview Area */}
        <div className="lg:col-span-3">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden min-h-[500px] flex flex-col">
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Report Preview</span>
              <FileText size={18} className="text-indigo-400" />
            </div>
            <div className="p-8 md:p-12 flex-1">
              <pre className="whitespace-pre-wrap font-mono text-slate-700 text-sm leading-relaxed">
                {generateReportText()}
              </pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportGenerator;
