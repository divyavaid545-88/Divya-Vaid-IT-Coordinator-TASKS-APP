
import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  CalendarDays, 
  CalendarRange, 
  CalendarCheck, 
  Users, 
  Share2, 
  Settings, 
  FileText,
  Menu,
  X,
  ChevronRight,
  Plus,
  Trash2,
  CheckCircle2,
  Clock,
  AlertCircle
} from 'lucide-react';
import { 
  AppView, 
  DailyLogEntry, 
  MonthlyTask, 
  YearlyTask, 
  TeacherObservation, 
  SocialMediaCoordination, 
  InfrastructureReview,
  TaskStatus 
} from './types';
import Dashboard from './components/Dashboard';
import DailyLog from './components/DailyLog';
import MonthlyTracker from './components/MonthlyTracker';
import YearlyTracker from './components/YearlyTracker';
import TeacherMonitoring from './components/TeacherMonitoring';
import SocialMediaTracker from './components/SocialMediaTracker';
import InfrastructureTracker from './components/InfrastructureTracker';
import ReportGenerator from './components/ReportGenerator';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<AppView>('DASHBOARD');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Persistence (LocalStorage Mock)
  const [dailyLogs, setDailyLogs] = useState<DailyLogEntry[]>(() => {
    const saved = localStorage.getItem('dailyLogs');
    return saved ? JSON.parse(saved) : [];
  });
  const [monthlyTasks, setMonthlyTasks] = useState<MonthlyTask[]>(() => {
    const saved = localStorage.getItem('monthlyTasks');
    return saved ? JSON.parse(saved) : [];
  });
  const [yearlyTasks, setYearlyTasks] = useState<YearlyTask[]>(() => {
    const saved = localStorage.getItem('yearlyTasks');
    return saved ? JSON.parse(saved) : [];
  });
  const [teacherObs, setTeacherObs] = useState<TeacherObservation[]>(() => {
    const saved = localStorage.getItem('teacherObs');
    return saved ? JSON.parse(saved) : [];
  });
  const [socialCoord, setSocialCoord] = useState<SocialMediaCoordination[]>(() => {
    const saved = localStorage.getItem('socialCoord');
    return saved ? JSON.parse(saved) : [];
  });
  const [infraReviews, setInfraReviews] = useState<InfrastructureReview[]>(() => {
    const saved = localStorage.getItem('infraReviews');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('dailyLogs', JSON.stringify(dailyLogs));
    localStorage.setItem('monthlyTasks', JSON.stringify(monthlyTasks));
    localStorage.setItem('yearlyTasks', JSON.stringify(yearlyTasks));
    localStorage.setItem('teacherObs', JSON.stringify(teacherObs));
    localStorage.setItem('socialCoord', JSON.stringify(socialCoord));
    localStorage.setItem('infraReviews', JSON.stringify(infraReviews));
  }, [dailyLogs, monthlyTasks, yearlyTasks, teacherObs, socialCoord, infraReviews]);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);
  const closeSidebar = () => setIsSidebarOpen(false);

  const navigateTo = (view: AppView) => {
    setActiveView(view);
    closeSidebar();
  };

  const navItems = [
    { id: 'DASHBOARD', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'DAILY', label: 'Daily Log', icon: CalendarDays },
    { id: 'MONTHLY', label: 'Monthly Tracking', icon: CalendarRange },
    { id: 'YEARLY', label: 'Yearly Monitoring', icon: CalendarCheck },
    { id: 'TEACHER', label: 'Teacher Monitoring', icon: Users },
    { id: 'SOCIAL', label: 'Social Media', icon: Share2 },
    { id: 'INFRA', label: 'Infrastructure', icon: Settings },
    { id: 'REPORTS', label: 'Reports', icon: FileText },
  ];

  const renderView = () => {
    switch (activeView) {
      case 'DASHBOARD':
        return <Dashboard 
          dailyLogs={dailyLogs} 
          monthlyTasks={monthlyTasks} 
          yearlyTasks={yearlyTasks}
          teacherObs={teacherObs}
        />;
      case 'DAILY':
        return <DailyLog logs={dailyLogs} setLogs={setDailyLogs} />;
      case 'MONTHLY':
        return <MonthlyTracker tasks={monthlyTasks} setTasks={setMonthlyTasks} />;
      case 'YEARLY':
        return <YearlyTracker tasks={yearlyTasks} setTasks={setYearlyTasks} />;
      case 'TEACHER':
        return <TeacherMonitoring obs={teacherObs} setObs={setTeacherObs} />;
      case 'SOCIAL':
        return <SocialMediaTracker records={socialCoord} setRecords={setSocialCoord} />;
      case 'INFRA':
        return <InfrastructureTracker reviews={infraReviews} setReviews={setInfraReviews} />;
      case 'REPORTS':
        return <ReportGenerator 
          dailyLogs={dailyLogs} 
          monthlyTasks={monthlyTasks} 
          yearlyTasks={yearlyTasks}
          teacherObs={teacherObs}
          socialCoord={socialCoord}
          infraReviews={infraReviews}
        />;
      default:
        return <Dashboard 
          dailyLogs={dailyLogs} 
          monthlyTasks={monthlyTasks} 
          yearlyTasks={yearlyTasks}
          teacherObs={teacherObs}
        />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-50">
      {/* Mobile Header */}
      <header className="md:hidden flex items-center justify-between p-4 bg-white border-b sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white">
            <LayoutDashboard size={18} />
          </div>
          <span className="font-bold text-slate-800">IT Coordinator</span>
        </div>
        <button onClick={toggleSidebar} className="p-2 text-slate-600">
          {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </header>

      {/* Sidebar Navigation */}
      <aside className={`
        fixed inset-y-0 left-0 z-40 w-64 bg-slate-900 text-slate-300 transform transition-transform duration-300 ease-in-out md:relative md:translate-x-0
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="p-6 hidden md:flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-500 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-500/20">
            <Settings size={24} />
          </div>
          <div>
            <h1 className="font-bold text-white leading-tight">Divya Vaid</h1>
            <p className="text-xs text-slate-400">School IT Coordinator</p>
          </div>
        </div>

        <nav className="mt-4 px-3 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => navigateTo(item.id as AppView)}
              className={`
                w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all
                ${activeView === item.id 
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30' 
                  : 'hover:bg-slate-800 hover:text-white'}
              `}
            >
              <item.icon size={20} />
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-auto p-4 md:p-8">
        <div className="max-w-6xl mx-auto">
          {renderView()}
        </div>
      </main>

      {/* Overlay for mobile sidebar */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-30 md:hidden" 
          onClick={closeSidebar}
        />
      )}
    </div>
  );
};

export default App;
