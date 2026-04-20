import { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import Sidebar from './components/layout/Sidebar';
import Header from './components/layout/Header';
import BottomNav from './components/layout/BottomNav';
import Dashboard from './components/dashboard/Dashboard';
import ProjectList from './components/projects/ProjectList';
import KanbanBoard from './components/tasks/KanbanBoard';
import ListView from './components/tasks/ListView';
import CalendarView from './components/calendar/CalendarView';
import GlobalKanban from './components/tasks/GlobalKanban';
import './index.css';

function AppInner() {
  const { state } = useApp();
  const { view } = state;
  const [searchQuery, setSearchQuery] = useState('');

  const renderMain = () => {
    switch (view) {
      case 'dashboard':    return <Dashboard />;
      case 'projects':     return <ProjectList searchQuery={searchQuery} />;
      case 'kanban':       return <KanbanBoard />;
      case 'list':         return <ListView />;
      case 'calendar':     return <CalendarView />;
      case 'globalkanban': return <GlobalKanban />;
      default:             return <Dashboard />;
    }
  };

  return (
    <div className="app-layout">
      <Sidebar />
      <div className="main-content">
        <Header onSearch={setSearchQuery} />
        <main className="page-content">
          {renderMain()}
        </main>
      </div>
      <BottomNav />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppInner />
    </AppProvider>
  );
}
